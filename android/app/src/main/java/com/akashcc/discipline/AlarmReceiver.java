package com.akashcc.discipline;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.media.ToneGenerator;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.util.Log;
import androidx.core.app.NotificationCompat;

public class AlarmReceiver extends BroadcastReceiver {
    private static final String TAG = "AlarmReceiver";
    public static final String TIMETABLE_CHANNEL_ID = "daily_discipline_timetable_channel_v2";

    public static final String EXTRA_TYPE = "alarm_type";
    public static final String EXTRA_CUSTOM_SOUND = "custom_sound";
    public static final String EXTRA_TIMETABLE_TITLE = "timetable_title";
    public static final String EXTRA_TIMETABLE_TAG = "timetable_tag";
    public static final String EXTRA_TIMETABLE_TIME = "timetable_time";

    public static final String TYPE_MORNING = "morning";
    public static final String TYPE_NIGHT = "night";
    public static final String TYPE_SNOOZE_NIGHT = "snooze_night";
    public static final String TYPE_TIMETABLE = "timetable";
    public static final String TYPE_TEST = "test";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;

        // Dismiss action from notification button
        if ("com.akashcc.discipline.ACTION_DISMISS_ALARM".equals(intent.getAction())) {
            AlarmSoundService.stopAlarm(context);
            return;
        }

        // Acquire temporary wake lock to ensure notification & sound are processed
        PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
        PowerManager.WakeLock wakeLock = null;
        if (pm != null) {
            try {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP, "discipline:receiver_wakelock");
                wakeLock.acquire(3 * 60 * 1000L); // 3 minutes safety
            } catch (Throwable ignored) {}
        }

        try {
            processAlarmIntent(context, intent);
        } finally {
            if (wakeLock != null && wakeLock.isHeld()) {
                try { wakeLock.release(); } catch (Throwable ignored) {}
            }
        }
    }

    private void processAlarmIntent(Context context, Intent intent) {
        String type = intent.getStringExtra(EXTRA_TYPE);
        if (type == null) type = TYPE_MORNING;

        String customSound = intent.getStringExtra(EXTRA_CUSTOM_SOUND);
        if (customSound == null || customSound.isEmpty()) {
            customSound = AlarmHelper.getAlarmSoundType(context);
        }

        // ── 1. MORNING / NIGHT / SNOOZE DISCIPLINE NOTIFICATION MESSAGES ──
        if (TYPE_MORNING.equals(type) || TYPE_NIGHT.equals(type) || TYPE_SNOOZE_NIGHT.equals(type)) {
            // Check Rule 2: Notification Toggle (User: "2. menu option not alaram togle, notification toggle")
            if (!AlarmHelper.isDisciplineAlertsEnabled(context)) {
                Log.d(TAG, "Discipline notifications disabled by user toggle -> skipping.");
                return;
            }

            // User Rule: "1 messege - ಇನ್ನೊಂದು message ಗೆ minimum time 10 ನಿಮಿಷ (1 message ಬಂದ ಮೇಲೆ next minimum 10 minuts ಆದಮೇಲೆ ಏನೊಣದು message ಇದ್ದರೆ ಬರಬೇಕು)"
            if (!AlarmHelper.canSendNotification(context)) {
                Log.d(TAG, "Notification rate-limited: 10 minutes interval has not elapsed yet.");
                return;
            }

            // User Rule: "alaram and notification sound off ಇದ್ದರೂ if ಇದು on ಇದ್ದರೆ work ಆಗೋತರ ಮಾಡು"
            // If Master Sound is ON -> plays sound & alarm. If Master Sound is OFF -> delivers message silently on screen!
            boolean playSound = AlarmHelper.isMasterSoundEnabled(context);

            if (TYPE_MORNING.equals(type)) {
                // Check if user already opened app before 9:00 AM today!
                if (!AlarmHelper.shouldTriggerMorningAlarm(context)) {
                    AlarmHelper.scheduleDailyAlarms(context);
                    return;
                }

                AlarmHelper.recordNotificationSent(context);
                dispatchDirectAlarm(
                    context,
                    TYPE_MORNING,
                    "🌅 Morning Discipline Check",
                    "ನೀವು ಇಂದಿನ ದಿನದ ಶಿಸ್ತನ್ನು ಪ್ರಾರಂಭಿಸಲು ಆ್ಯಪ್ ಓಪನ್ ಮಾಡಿಲ್ಲ! ಓಪನ್ ಮಾಡಿ ನಿಮ್ಮ ಸ್ಟ್ರೀಕ್ ಉಳಿಸಿ.",
                    customSound,
                    playSound
                );
                AlarmHelper.scheduleDailyAlarms(context);

            } else if (TYPE_NIGHT.equals(type)) {
                // Check if all habits for today are completed!
                if (!AlarmHelper.shouldTriggerNightAlarm(context)) {
                    AlarmHelper.scheduleDailyAlarms(context);
                    return;
                }

                AlarmHelper.recordNotificationSent(context);
                dispatchDirectAlarm(
                    context,
                    TYPE_NIGHT,
                    "🌙 Night Habit Check-In",
                    "ಇಂದಿನ ನಿಮ್ಮ ಹ್ಯಾಬಿಟ್‌ಗಳು ಇನ್ನೂ ಪೂರ್ತಿ ಆಗಿಲ್ಲ! ನಿಮ್ಮ Streak ಉಳಿಸಲು ಈಗಲೇ ಭರ್ತಿ ಮಾಡಿ.",
                    customSound,
                    playSound
                );
                AlarmHelper.scheduleDailyAlarms(context);

            } else if (TYPE_SNOOZE_NIGHT.equals(type)) {
                // 10-minute cool-down reminder message if habits are still unfilled!
                if (AlarmHelper.shouldTriggerNightAlarm(context)) {
                    AlarmHelper.recordNotificationSent(context);
                    dispatchDirectAlarm(
                        context,
                        TYPE_NIGHT,
                        "⏰ Reminder: Fill Today's Habits!",
                        "ನೀವು ಹ್ಯಾಬಿಟ್ ಭರ್ತಿ ಮಾಡದೆ ಆ್ಯಪ್ ಮುಚ್ಚಿದ್ದೀರಿ! ಕೇವಲ 1 ನಿಮಿಷದಲ್ಲಿ ಭರ್ತಿ ಮಾಡಿ.",
                        customSound,
                        playSound
                    );
                }
            }

        // ── 2. ROUTINE / TIME TABLE NOTIFICATION & BRIEF ALARM ──
        } else if (TYPE_TIMETABLE.equals(type)) {
            // Check Rule 3: Routine Notification & Alarm Toggle
            // Rule: "ಇದು alaram and notification sound toogle off ಇದ್ದರೂ work ಮಾಡಬೇಕು if ಇದರ button on ಇದ್ದರೆ"
            // (Works EVEN IF Master Sound is OFF, provided Routine toggle is ON!)
            if (!AlarmHelper.isRoutineAlertsEnabled(context)) {
                Log.d(TAG, "Routine alerts disabled by user toggle -> skipping.");
                return;
            }

            String title = intent.getStringExtra(EXTRA_TIMETABLE_TITLE);
            String tag = intent.getStringExtra(EXTRA_TIMETABLE_TAG);
            String time = intent.getStringExtra(EXTRA_TIMETABLE_TIME);

            // Show high priority routine notification
            showTimeTableNotification(context, title, tag, time);

            // Play brief 1-3 seconds alarm alert tone (Rule: "routine alaram time range 1-3 seconds only")
            playBriefRoutineAlert(context, 2000L); // 2 seconds

        // ── 3. TEST ALARM ──
        } else if (TYPE_TEST.equals(type)) {
            boolean playSound = AlarmHelper.isMasterSoundEnabled(context);
            dispatchDirectAlarm(
                context,
                TYPE_TEST,
                "🔔 Test Notification & Alert",
                "✅ Sound and Notification are working properly!",
                customSound,
                playSound
            );
        }
    }

    private void dispatchDirectAlarm(Context context, String alarmType, String title, String message, String soundType, boolean playSound) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            AlarmSoundService.createNotificationChannel(nm);

            Intent openAppIntent = new Intent(context, MainActivity.class);
            openAppIntent.setAction(AlarmSoundService.ACTION_STOP_ALARM);
            openAppIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent openPendingIntent = PendingIntent.getActivity(
                context,
                2001,
                openAppIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
            );

            Intent dismissIntent = new Intent(context, AlarmReceiver.class);
            dismissIntent.setAction("com.akashcc.discipline.ACTION_DISMISS_ALARM");
            PendingIntent dismissPendingIntent = PendingIntent.getBroadcast(
                context,
                2002,
                dismissIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
            );

            NotificationCompat.Builder builder = new NotificationCompat.Builder(context, AlarmSoundService.CHANNEL_ID)
                .setSmallIcon(android.R.drawable.ic_dialog_alert)
                .setContentTitle(title)
                .setContentText(message)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(message + (playSound ? "\n\n👉 Tap here to Open App & Turn Alarm OFF." : "\n\n👉 Tap to Open App.")))
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOngoing(playSound)
                .setAutoCancel(true)
                .setContentIntent(openPendingIntent)
                .setFullScreenIntent(openPendingIntent, playSound);

            if (playSound) {
                builder.addAction(android.R.drawable.ic_menu_close_clear_cancel, "Stop Alarm", dismissPendingIntent);
            }
            builder.addAction(android.R.drawable.ic_menu_view, "Open App", openPendingIntent);

            nm.notify(AlarmSoundService.NOTIFICATION_ID, builder.build());
        }

        // Only start loud ringing alarm service if playSound is true!
        if (playSound) {
            try {
                AlarmSoundService.startAlarm(context, alarmType, title, message, soundType);
            } catch (Throwable t) {
                Log.e(TAG, "Error starting AlarmSoundService, falling back to local ringtone: " + t.getMessage());
                playFallbackRingtone(context);
            }
        }
    }

    private void playFallbackRingtone(Context context) {
        try {
            Uri uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (uri == null) uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            if (uri != null) {
                Ringtone r = RingtoneManager.getRingtone(context.getApplicationContext(), uri);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    r.setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build());
                }
                r.play();
            }
        } catch (Throwable ignored) {}
    }

    private void playBriefRoutineAlert(Context context, long durationMs) {
        // Brief vibration (1-3 seconds)
        try {
            Vibrator v = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
            if (v != null) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    v.vibrate(VibrationEffect.createOneShot(durationMs, VibrationEffect.DEFAULT_AMPLITUDE));
                } else {
                    v.vibrate(durationMs);
                }
            }
        } catch (Throwable ignored) {}

        // Brief sound (1-3 seconds) on STREAM_ALARM
        try {
            final ToneGenerator tg = new ToneGenerator(AudioManager.STREAM_ALARM, 100);
            tg.startTone(ToneGenerator.TONE_PROP_PROMPT, (int) durationMs);
            new Handler(Looper.getMainLooper()).postDelayed(() -> {
                try {
                    tg.release();
                } catch (Throwable ignored) {}
            }, durationMs + 200L);
        } catch (Throwable t) {
            playFallbackRingtone(context);
        }
    }

    private void showTimeTableNotification(Context context, String title, String tag, String time) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                TIMETABLE_CHANNEL_ID,
                "Time Table Reminders",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("Reminders for scheduled daily routine slots");
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 500, 250, 500});

            AudioAttributes audioAttributes = new AudioAttributes.Builder()
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .build();
            Uri notifUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            if (notifUri != null) {
                channel.setSound(notifUri, audioAttributes);
            }

            nm.createNotificationChannel(channel);
        }

        Intent openAppIntent = new Intent(context, MainActivity.class);
        openAppIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            context,
            (int) System.currentTimeMillis(),
            openAppIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        String displayTag = (tag != null && !tag.isEmpty()) ? " [" + tag + "]" : "";
        String msg = "ಸಮಯ " + time + " ಆಗಿದೆ: " + title + displayTag;

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, TIMETABLE_CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_popup_reminder)
            .setContentTitle("📅 Routine Alert: " + title)
            .setContentText(msg)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(msg))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setContentIntent(pendingIntent);

        nm.notify((int) System.currentTimeMillis(), builder.build());
    }
}
