package com.akashcc.discipline;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.media.ToneGenerator;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.util.Log;
import androidx.annotation.Nullable;
import androidx.core.app.NotificationCompat;
import java.util.Locale;

public class AlarmSoundService extends Service implements TextToSpeech.OnInitListener {
    private static final String TAG = "AlarmSoundService";
    public static final String CHANNEL_ID = "daily_discipline_alarm_channel_v3";
    public static final int NOTIFICATION_ID = 1001;

    public static final String ACTION_START_ALARM = "com.akashcc.discipline.ACTION_START_ALARM";
    public static final String ACTION_STOP_ALARM = "com.akashcc.discipline.ACTION_STOP_ALARM";

    public static final String EXTRA_ALARM_TYPE = "alarm_type";
    public static final String EXTRA_ALARM_TITLE = "alarm_title";
    public static final String EXTRA_ALARM_MESSAGE = "alarm_message";
    public static final String EXTRA_SOUND_TYPE = "sound_type";

    private static volatile boolean isRinging = false;
    private MediaPlayer mediaPlayer;
    private Ringtone fallbackRingtone;
    private Vibrator vibrator;
    private ToneGenerator toneGenerator;
    private TextToSpeech tts;
    private PowerManager.WakeLock wakeLock;
    private boolean ttsReady = false;
    private String ttsMessage = null;
    private Thread soundLoopThread;
    private volatile boolean shouldRunSoundLoop = false;
    private final Handler autoStopHandler = new Handler(Looper.getMainLooper());
    private final Runnable autoStopRunnable = this::stopSelfAndCleanup;

    public static boolean isAlarmActive() {
        return isRinging;
    }

    public static void startAlarm(Context context, String alarmType, String title, String message, String soundType) {
        Intent intent = new Intent(context, AlarmSoundService.class);
        intent.setAction(ACTION_START_ALARM);
        intent.putExtra(EXTRA_ALARM_TYPE, alarmType);
        intent.putExtra(EXTRA_ALARM_TITLE, title);
        intent.putExtra(EXTRA_ALARM_MESSAGE, message);
        intent.putExtra(EXTRA_SOUND_TYPE, soundType);

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(intent);
            } else {
                context.startService(intent);
            }
        } catch (Throwable t) {
            Log.e(TAG, "Could not start ForegroundService directly: " + t.getMessage());
        }
    }

    public static void stopAlarm(Context context) {
        try {
            Intent intent = new Intent(context, AlarmSoundService.class);
            intent.setAction(ACTION_STOP_ALARM);
            context.startService(intent);
        } catch (Throwable ignored) {}

        // Also directly cancel notification
        try {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) {
                nm.cancel(NOTIFICATION_ID);
            }
        } catch (Throwable ignored) {}
    }

    @Override
    public void onCreate() {
        super.onCreate();
        vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
        try {
            tts = new TextToSpeech(this, this);
        } catch (Throwable t) {
            Log.w(TAG, "TTS init error: " + t.getMessage());
        }

        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        if (pm != null) {
            wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP, "discipline:alarm_service_wakelock");
            wakeLock.acquire(6 * 60 * 1000L); // 6 minutes max safety limit
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP_ALARM.equals(intent.getAction())) {
            stopSelfAndCleanup();
            return START_NOT_STICKY;
        }

        String type = (intent != null && intent.getStringExtra(EXTRA_ALARM_TYPE) != null) 
            ? intent.getStringExtra(EXTRA_ALARM_TYPE) : "morning";
        String title = (intent != null && intent.getStringExtra(EXTRA_ALARM_TITLE) != null) 
            ? intent.getStringExtra(EXTRA_ALARM_TITLE) : "🔥 Daily Discipline Alert";
        String message = (intent != null && intent.getStringExtra(EXTRA_ALARM_MESSAGE) != null)
            ? intent.getStringExtra(EXTRA_ALARM_MESSAGE) : "Open the app to complete your daily discipline habits!";
        String soundType = (intent != null && intent.getStringExtra(EXTRA_SOUND_TYPE) != null)
            ? intent.getStringExtra(EXTRA_SOUND_TYPE) : "system_alarm";

        isRinging = true;

        // Auto-stop after 5 minutes to prevent battery drain if user is away
        autoStopHandler.removeCallbacks(autoStopRunnable);
        autoStopHandler.postDelayed(autoStopRunnable, 5 * 60 * 1000L);

        startForegroundAlarm(type, title, message, soundType);

        return START_NOT_STICKY;
    }

    private void startForegroundAlarm(String type, String title, String message, String soundType) {
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        createNotificationChannel(nm);

        // Open App Intent
        Intent openAppIntent = new Intent(this, MainActivity.class);
        openAppIntent.setAction(ACTION_STOP_ALARM);
        openAppIntent.putExtra("open_tab", ("night".equals(type) || "snooze_night".equals(type)) ? "tracker" : "tasks");
        openAppIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent openPendingIntent = PendingIntent.getActivity(
            this,
            2001,
            openAppIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        Intent fullPopupIntent = new Intent(this, AlarmPopupActivity.class);
        fullPopupIntent.putExtra(AlarmReceiver.EXTRA_TYPE, type);
        fullPopupIntent.putExtra("alarm_title", title);
        fullPopupIntent.putExtra("alarm_message", message);
        fullPopupIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent fullPendingIntent = PendingIntent.getActivity(
            this,
            2003,
            fullPopupIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        // Stop Action button on notification
        Intent dismissIntent = new Intent(this, AlarmReceiver.class);
        dismissIntent.setAction("com.akashcc.discipline.ACTION_DISMISS_ALARM");
        PendingIntent dismissPendingIntent = PendingIntent.getBroadcast(
            this,
            2002,
            dismissIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setContentTitle(title)
            .setContentText(message)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(message + "\n\n👉 Tap here to Open App & Pause Alarm."))
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setAutoCancel(true)
            .setContentIntent(openPendingIntent)
            .setFullScreenIntent(fullPendingIntent, true)
            .addAction(android.R.drawable.ic_menu_close_clear_cancel, "Pause Alarm", dismissPendingIntent)
            .addAction(android.R.drawable.ic_menu_view, "Open App", openPendingIntent);

        Notification notification = builder.build();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else {
                startForeground(NOTIFICATION_ID, notification);
            }
        } catch (Throwable t) {
            Log.e(TAG, "startForeground error: " + t.getMessage());
            nm.notify(NOTIFICATION_ID, notification);
        }

        // Start repeating sound and vibration
        startContinuousAudioAndVibration(soundType, message);
    }

    public static void createNotificationChannel(NotificationManager nm) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "Daily Discipline Alarms & Reminders",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("High priority sound & vibration alarm channel");
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 800, 400, 800, 400, 800});
            channel.setBypassDnd(true);
            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);

            AudioAttributes audioAttributes = new AudioAttributes.Builder()
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .setUsage(AudioAttributes.USAGE_ALARM)
                .build();
            Uri alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (alarmUri == null) {
                alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            }
            if (alarmUri != null) {
                channel.setSound(alarmUri, audioAttributes);
            }

            nm.createNotificationChannel(channel);
        }
    }

    private void startContinuousAudioAndVibration(String soundType, String spokenText) {
        // Continuous Vibration Pattern
        if (vibrator != null) {
            long[] pattern = new long[]{0, 800, 400, 800, 400, 800, 1000};
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    vibrator.vibrate(VibrationEffect.createWaveform(pattern, 0)); // 0 = repeat
                } else {
                    vibrator.vibrate(pattern, 0);
                }
            } catch (Throwable ignored) {}
        }

        ttsMessage = spokenText;
        shouldRunSoundLoop = true;

        soundLoopThread = new Thread(() -> {
            try {
                if ("voice_alert".equals(soundType)) {
                    // Voice Alert mode: Speaks motivating reminder periodically
                    while (shouldRunSoundLoop) {
                        speakVoiceReminder();
                        Thread.sleep(4000);
                        playBeepTone();
                        Thread.sleep(2000);
                    }
                } else if ("digital_beep".equals(soundType) || "siren".equals(soundType) || "zen_bell".equals(soundType)) {
                    // Tone Generator patterns
                    while (shouldRunSoundLoop) {
                        playTonePattern(soundType);
                        Thread.sleep(1200);
                    }
                } else {
                    // Loud System Alarm Ringtone via MediaPlayer (Continuous Looping)
                    playSystemAlarmLoop();
                }
            } catch (Exception e) {
                Log.w(TAG, "Audio loop ended: " + e.getMessage());
            }
        });
        soundLoopThread.start();
    }

    private void playSystemAlarmLoop() {
        try {
            Uri alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (alarmUri == null) {
                alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            }

            if (alarmUri != null) {
                mediaPlayer = new MediaPlayer();
                AudioAttributes aa = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build();
                mediaPlayer.setAudioAttributes(aa);
                mediaPlayer.setDataSource(getApplicationContext(), alarmUri);
                mediaPlayer.setLooping(true);
                mediaPlayer.setVolume(1.0f, 1.0f);
                mediaPlayer.prepare();
                mediaPlayer.start();
                return;
            }
        } catch (Throwable t) {
            Log.w(TAG, "MediaPlayer failed, falling back to Ringtone/Tone: " + t.getMessage());
        }

        // Fallback to Ringtone
        try {
            Uri alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (alarmUri == null) alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            if (alarmUri != null) {
                fallbackRingtone = RingtoneManager.getRingtone(getApplicationContext(), alarmUri);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    fallbackRingtone.setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build());
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    fallbackRingtone.setLooping(true);
                }
                fallbackRingtone.play();
            }
        } catch (Throwable ignored) {}
    }

    private void playTonePattern(String soundType) {
        try {
            if (toneGenerator == null) {
                toneGenerator = new ToneGenerator(AudioManager.STREAM_ALARM, 100);
            }
            if ("siren".equals(soundType)) {
                toneGenerator.startTone(ToneGenerator.TONE_CDMA_EMERGENCY_RINGBACK, 700);
            } else if ("zen_bell".equals(soundType)) {
                toneGenerator.startTone(ToneGenerator.TONE_PROP_PROMPT, 600);
            } else {
                toneGenerator.startTone(ToneGenerator.TONE_PROP_BEEP2, 500);
            }
        } catch (Throwable ignored) {}
    }

    private void playBeepTone() {
        try {
            if (toneGenerator == null) {
                toneGenerator = new ToneGenerator(AudioManager.STREAM_ALARM, 100);
            }
            toneGenerator.startTone(ToneGenerator.TONE_PROP_ACK, 300);
        } catch (Throwable ignored) {}
    }

    private void speakVoiceReminder() {
        if (tts != null && ttsReady && ttsMessage != null) {
            String spoken = "Attention! Daily discipline reminder. Open your tracker and complete today's habits!";
            tts.speak(spoken, TextToSpeech.QUEUE_FLUSH, null, "alarm_tts");
        }
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS && tts != null) {
            tts.setLanguage(Locale.US);
            tts.setPitch(1.0f);
            tts.setSpeechRate(0.95f);
            ttsReady = true;
        }
    }

    private void stopSelfAndCleanup() {
        isRinging = false;
        shouldRunSoundLoop = false;
        autoStopHandler.removeCallbacks(autoStopRunnable);

        if (mediaPlayer != null) {
            try {
                if (mediaPlayer.isPlaying()) mediaPlayer.stop();
                mediaPlayer.release();
            } catch (Throwable ignored) {}
            mediaPlayer = null;
        }

        if (fallbackRingtone != null) {
            try {
                if (fallbackRingtone.isPlaying()) fallbackRingtone.stop();
            } catch (Throwable ignored) {}
            fallbackRingtone = null;
        }

        if (vibrator != null) {
            try { vibrator.cancel(); } catch (Throwable ignored) {}
        }

        if (toneGenerator != null) {
            try { toneGenerator.release(); } catch (Throwable ignored) {}
            toneGenerator = null;
        }

        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Throwable ignored) {}
            tts = null;
        }

        if (wakeLock != null && wakeLock.isHeld()) {
            try { wakeLock.release(); } catch (Throwable ignored) {}
            wakeLock = null;
        }

        try {
            stopForeground(true);
        } catch (Throwable ignored) {}

        stopSelf();
    }

    @Override
    public void onDestroy() {
        stopSelfAndCleanup();
        super.onDestroy();
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
