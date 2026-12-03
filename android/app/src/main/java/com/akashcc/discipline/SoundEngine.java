package com.akashcc.discipline;

import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.Calendar;
import java.util.TimeZone;

/**
 * Ultra-lightweight pure-PCM harmonic sound engine (0 KB audio assets bloat).
 * Generates non-irritating watch chimes, distinct timetable message tones,
 * and safely plays user-imported custom local audio files capped to <= 2.8s.
 */
public class SoundEngine {
    private static final String TAG = "SoundEngine";
    private static final int SAMPLE_RATE = 22050;

    public static final String CUSTOM_CHIME_FILE = "custom_watch_chime.dat";
    public static final String CUSTOM_TIMETABLE_FILE = "custom_timetable_tone.dat";

    public static File getCustomAudioFile(Context context, String kind) {
        String name = "timetable".equals(kind) ? CUSTOM_TIMETABLE_FILE : CUSTOM_CHIME_FILE;
        return new File(context.getFilesDir(), name);
    }

    public static boolean hasCustomAudioFile(Context context, String kind) {
        File f = getCustomAudioFile(context, kind);
        return f.exists() && f.length() > 128;
    }

    public static boolean copyUriToInternalAudio(Context context, Uri uri, String kind) {
        if (uri == null) return false;
        File outFile = getCustomAudioFile(context, kind);
        try (InputStream is = context.getContentResolver().openInputStream(uri);
             FileOutputStream fos = new FileOutputStream(outFile)) {
            if (is == null) return false;
            byte[] buf = new byte[8192];
            int len;
            long total = 0;
            // Cap imported audio copy at 8 MB to guarantee minimal storage usage
            while ((len = is.read(buf)) > 0) {
                total += len;
                if (total > 8 * 1024 * 1024L) {
                    throw new IllegalStateException("Audio file exceeds 8MB limit");
                }
                fos.write(buf, 0, len);
            }
            fos.flush();
            return true;
        } catch (Throwable t) {
            Log.e(TAG, "Failed copying custom audio: " + t.getMessage());
            if (outFile.exists()) outFile.delete();
            return false;
        }
    }

    /**
     * Plays 30-minute Watch Chime (7 AM to 10 PM).
     * Non-irritating soft chimes: 5 built-in harmonic presets or imported custom audio.
     */
    public static void playWatchChime(Context context, String preset, boolean hourCountMode) {
        new Thread(() -> {
            try {
                if ("custom".equals(preset) && hasCustomAudioFile(context, "chime")) {
                    playCustomFileCapped(getCustomAudioFile(context, "chime"), 2800L, AudioAttributes.USAGE_NOTIFICATION_EVENT);
                    return;
                }

                Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
                int minute = cal.get(Calendar.MINUTE);
                int hour24 = cal.get(Calendar.HOUR_OF_DAY);
                int hour12 = hour24 % 12;
                if (hour12 == 0) hour12 = 12;

                boolean isOnTheHour = (minute < 15 || minute >= 45);
                if (hourCountMode && isOnTheHour) {
                    // Play hour-count gentle watch chimes (e.g., 9 AM = 9 tiny soft 65ms watch pips)
                    int count = Math.min(Math.max(hour12, 1), 12);
                    for (int i = 0; i < count; i++) {
                        playChimeSingleNote(preset, true);
                        Thread.sleep(150);
                    }
                } else if (hourCountMode) {
                    // Half-hour mark (:30) -> 1 gentle half-hour tap
                    playChimeSingleNote(preset, false);
                } else {
                    // Clean double-chime for :00, single soft chime for :30
                    if (isOnTheHour) {
                        playChimeSingleNote(preset, true);
                        Thread.sleep(140);
                        playChimeSingleNote(preset, true);
                    } else {
                        playChimeSingleNote(preset, false);
                    }
                }
            } catch (Throwable t) {
                Log.w(TAG, "playWatchChime error: " + t.getMessage());
            }
        }).start();
    }

    private static void playChimeSingleNote(String preset, boolean isHourMark) {
        if ("zen_chime".equals(preset)) {
            playSoftTone(isHourMark ? 528.0 : 440.0, isHourMark ? 450 : 280, 0.45, true);
        } else if ("wood_tap".equals(preset)) {
            playSoftTone(isHourMark ? 784.0 : 587.3, 110, 0.55, false);
        } else if ("water_drop".equals(preset)) {
            playWaterDropTone(isHourMark ? 680.0 : 540.0, isHourMark ? 1280.0 : 960.0, 140, 0.5);
        } else if ("mellow_bell".equals(preset)) {
            playChordTone(659.25, 830.61, isHourMark ? 380 : 220, 0.42);
        } else {
            // watch_classic (Soft non-irritating Casio-style dual harmonic watch tone)
            playSoftTone(isHourMark ? 2093.0 : 1567.98, 95, 0.35, true);
        }
    }

    /**
     * Plays distinct Time Table 4-Slot Message Tone (different from mobile default SMS tone).
     */
    public static void playTimetableMessageTone(Context context, String preset) {
        new Thread(() -> {
            try {
                if ("custom".equals(preset) && hasCustomAudioFile(context, "timetable")) {
                    playCustomFileCapped(getCustomAudioFile(context, "timetable"), 2800L, AudioAttributes.USAGE_NOTIFICATION_EVENT);
                    return;
                }

                if ("tt_marimba".equals(preset)) {
                    playSoftTone(523.25, 160, 0.50, true);
                    Thread.sleep(120);
                    playSoftTone(783.99, 260, 0.52, true);
                } else if ("tt_pulse".equals(preset)) {
                    playSoftTone(880.0, 120, 0.45, false);
                    Thread.sleep(90);
                    playSoftTone(1174.66, 220, 0.45, false);
                } else if ("tt_kalimba".equals(preset)) {
                    playSoftTone(440.0, 200, 0.48, true);
                    Thread.sleep(110);
                    playSoftTone(554.37, 200, 0.48, true);
                    Thread.sleep(110);
                    playSoftTone(659.25, 320, 0.50, true);
                } else if ("tt_windchime".equals(preset)) {
                    double[] notes = {659.25, 783.99, 987.77, 1318.51};
                    for (double freq : notes) {
                        playSoftTone(freq, 130, 0.38, true);
                        Thread.sleep(85);
                    }
                } else {
                    // tt_crystal (Default distinct 3-note uplifting notification chord)
                    playSoftTone(587.33, 140, 0.45, true);
                    Thread.sleep(105);
                    playSoftTone(880.00, 140, 0.45, true);
                    Thread.sleep(105);
                    playSoftTone(1174.66, 300, 0.48, true);
                }
            } catch (Throwable t) {
                Log.w(TAG, "playTimetableMessageTone error: " + t.getMessage());
            }
        }).start();
    }

    private static void playCustomFileCapped(File file, long maxMs, int usage) {
        try {
            MediaPlayer mp = new MediaPlayer();
            mp.setAudioAttributes(new AudioAttributes.Builder()
                .setUsage(usage)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build());
            mp.setDataSource(file.getAbsolutePath());
            mp.setVolume(0.85f, 0.85f);
            mp.prepare();
            mp.start();

            new Handler(Looper.getMainLooper()).postDelayed(() -> {
                try {
                    if (mp.isPlaying()) mp.stop();
                    mp.release();
                } catch (Throwable ignored) {}
            }, Math.min(maxMs, 3000L));
        } catch (Throwable t) {
            Log.e(TAG, "Custom audio playback failed: " + t.getMessage());
            playSoftTone(880.0, 250, 0.45, true);
        }
    }

    private static void playSoftTone(double freqHz, int durationMs, double amplitude, boolean withHarmonic) {
        int numSamples = Math.max(100, (durationMs * SAMPLE_RATE) / 1000);
        short[] pcm = new short[numSamples];
        int attackSamples = Math.min(numSamples / 6, (12 * SAMPLE_RATE) / 1000);

        for (int i = 0; i < numSamples; i++) {
            double t = (double) i / SAMPLE_RATE;
            double env = Math.exp(-3.8 * i / numSamples);
            if (i < attackSamples) {
                env *= (double) i / attackSamples;
            }
            double wave = Math.sin(2.0 * Math.PI * freqHz * t);
            if (withHarmonic) {
                wave = 0.78 * wave + 0.22 * Math.sin(2.0 * Math.PI * (freqHz * 2.0) * t);
            }
            pcm[i] = (short) (wave * env * amplitude * Short.MAX_VALUE);
        }
        writePcmTrack(pcm);
    }

    private static void playWaterDropTone(double startHz, double endHz, int durationMs, double amplitude) {
        int numSamples = Math.max(100, (durationMs * SAMPLE_RATE) / 1000);
        short[] pcm = new short[numSamples];
        double phase = 0;
        for (int i = 0; i < numSamples; i++) {
            double frac = (double) i / numSamples;
            double freq = startHz + (endHz - startHz) * frac * frac;
            phase += 2.0 * Math.PI * freq / SAMPLE_RATE;
            double env = Math.sin(Math.PI * frac);
            pcm[i] = (short) (Math.sin(phase) * env * amplitude * Short.MAX_VALUE);
        }
        writePcmTrack(pcm);
    }

    private static void playChordTone(double freq1, double freq2, int durationMs, double amplitude) {
        int numSamples = Math.max(100, (durationMs * SAMPLE_RATE) / 1000);
        short[] pcm = new short[numSamples];
        int attackSamples = Math.min(numSamples / 6, (12 * SAMPLE_RATE) / 1000);
        for (int i = 0; i < numSamples; i++) {
            double t = (double) i / SAMPLE_RATE;
            double env = Math.exp(-3.5 * i / numSamples);
            if (i < attackSamples) env *= (double) i / attackSamples;
            double wave = 0.55 * Math.sin(2.0 * Math.PI * freq1 * t) + 0.45 * Math.sin(2.0 * Math.PI * freq2 * t);
            pcm[i] = (short) (wave * env * amplitude * Short.MAX_VALUE);
        }
        writePcmTrack(pcm);
    }

    private static void writePcmTrack(short[] pcm) {
        AudioTrack track = null;
        try {
            int bufferBytes = pcm.length * 2;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();
                AudioFormat format = new AudioFormat.Builder()
                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                    .setSampleRate(SAMPLE_RATE)
                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                    .build();
                track = new AudioTrack(attrs, format, bufferBytes, AudioTrack.MODE_STATIC, AudioManager.AUDIO_SESSION_ID_GENERATE);
            } else {
                track = new AudioTrack(AudioManager.STREAM_NOTIFICATION, SAMPLE_RATE, AudioFormat.CHANNEL_OUT_MONO,
                    AudioFormat.ENCODING_PCM_16BIT, bufferBytes, AudioTrack.MODE_STATIC);
            }
            track.write(pcm, 0, pcm.length);
            track.play();
            Thread.sleep((pcm.length * 1000L) / SAMPLE_RATE + 40L);
        } catch (Throwable t) {
            Log.w(TAG, "writePcmTrack warning: " + t.getMessage());
        } finally {
            if (track != null) {
                try { track.stop(); } catch (Throwable ignored) {}
                try { track.release(); } catch (Throwable ignored) {}
            }
        }
    }
}
