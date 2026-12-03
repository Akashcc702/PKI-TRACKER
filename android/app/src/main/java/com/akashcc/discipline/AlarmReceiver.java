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
import java.util.Calendar;
import java.util.TimeZone;

public class AlarmReceiver extends BroadcastReceiver {
    private static final String TAG = "AlarmReceiver";
    public static final String TIMETABLE_CHANNEL_ID = "daily_discipline_timetable_channel_v2";
    public static final String TIMETABLE_4SLOT_CHANNEL_ID = "daily_discipline_tt_4slot_silent_v1";
    public static final String WINDDOWN_CHANNEL_ID = "daily_discipline_winddown_channel_v1";

    public static final String EXTRA_TYPE = "alarm_type";
    public static final String EXTRA_CUSTOM_SOUND = "custom_sound";
    public static final String EXTRA_TIMETABLE_TITLE = "timetable_title";
    public static final String EXTRA_TIMETABLE_TAG = "timetable_tag";
    public static final String EXTRA_TIMETABLE_TIME = "timetable_time";

    public static final String TYPE_MORNING = "morning";
    public static final String TYPE_MORNING_RESUME = "morning_resume";
    public static final String TYPE_NIGHT = "night";
    public static final String TYPE_SNOOZE_NIGHT = "snooze_night";
    public static final String TYPE_TIMETABLE = "timetable";
    public static final String TYPE_HALF_HOUR_TICK = "half_hour_tick";
    public static final String TYPE_WINDDOWN = "winddown";
    public static final String TYPE_TEST = "test";
    public static final String TYPE_TEST_CHIME = "test_chime";
    public static final String TYPE_TEST_4SLOT = "test_4slot";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;

        if ("com.akashcc.discipline.ACTION_DISMISS_ALARM".equals(intent.getAction())) {
            AlarmSoundService.stopAlarm(context);
            return;
        }

        PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
        PowerManager.WakeLock wakeLock = null;
        if (pm != null) {
            try {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP, "discipline:receiver_wakelock");
                wakeLock.acquire(3 * 60 * 1000L);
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

        // ── 1. MORNING 9 AM ALARM & EXIT-RESUME (5 TASKS + 1 TODAY TARGET = 6 RULE) ──
        if (TYPE_MORNING.equals(type) || TYPE_MORNING_RESUME.equals(type)) {
            if (!AlarmHelper.isDisciplineAlertsEnabled(context)) {
                AlarmHelper.scheduleDailyAlarms(context);
                return;
            }
            if (!AlarmHelper.shouldTriggerMorningAlarm(context)) {
                AlarmHelper.scheduleDailyAlarms(context);
                return;
            }

            AlarmHelper.markMorningAlarmTriggeredToday(context);
            boolean playSound = AlarmHelper.isMasterSoundEnabled(context);

            String title = TYPE_MORNING_RESUME.equals(type)
                ? "🚨 Finish 5+1 Tasks Before Exiting!"
                : "🌅 9 AM Discipline Check (5 Tasks + Target)";
            String msg = TYPE_MORNING_RESUME.equals(type)
                ? "ನೀವು ಇಂದಿನ 5 Tasks + Today Target (6) ಎಂಟರ್ ಮಾಡದೆ ಹೊರಬಂದಿದ್ದೀರಿ! ಒಳಗೆ ಹೋಗಿ ತುಂಬುವವರೆಗೂ ಅಲರಂ ನಿಲ್ಲುವುದಿಲ್ಲ."
                : "ಇಂದಿನ 5 Tasks + 1 Today Target (6 ಬಾಕ್ಸ್) ಎಂಟರ್ ಮಾಡಿ ಆ್ಯಪ್ ಓಪನ್ ಇಟ್ಟು ಅಲರಂ ನಿಲ್ಲಿಸಿ.";

            dispatchDirectAlarm(context, TYPE_MORNING, title, msg, customSound, playSound, "tasks");
            AlarmHelper.scheduleDailyAlarms(context);

        // ── 2. NIGHT 9 PM & SNOOZE REMINDERS (10-MINUTE COOLDOWN ENFORCED) ──
        } else if (TYPE_NIGHT.equals(type) || TYPE_SNOOZE_NIGHT.equals(type)) {
            if (!AlarmHelper.isDisciplineAlertsEnabled(context)) return;
            if (!AlarmHelper.canSendNotification(context)) {
                Log.d(TAG, "Notification rate-limited: 10 minutes cooldown active.");
                return;
            }

            boolean playSound = AlarmHelper.isMasterSoundEnabled(context);
            if (TYPE_NIGHT.equals(type)) {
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
                    playSound,
                    "tracker"
                );
                AlarmHelper.scheduleDailyAlarms(context);
            } else {
                if (AlarmHelper.shouldTriggerNightAlarm(context)) {
                    AlarmHelper.recordNotificationSent(context);
                    dispatchDirectAlarm(
                        context,
                        TYPE_NIGHT,
                        "⏰ Reminder: Fill Today's Habits!",
                        "ನೀವು ಹ್ಯಾಬಿಟ್ ಭರ್ತಿ ಮಾಡದೆ ಆ್ಯಪ್ ಮುಚ್ಚಿದ್ದೀರಿ! ಕೇವಲ 1 ನಿಮಿಷದಲ್ಲಿ ಭರ್ತಿ ಮಾಡಿ.",
                        customSound,
                        playSound,
                        "tracker"
                    );
                }
            }

        // ── 3. INDIVIDUAL TIME TABLE SLOT ALERT (1-3s BRIEF ALERT) ──
        } else if (TYPE_TIMETABLE.equals(type)) {
            if (!AlarmHelper.isRoutineAlertsEnabled(context)) return;
            String title = intent.getStringExtra(EXTRA_TIMETABLE_TITLE);
            String tag = intent.getStringExtra(EXTRA_TIMETABLE_TAG);
            String time = intent.getStringExtra(EXTRA_TIMETABLE_TIME);

            showTimeTableNotification(context, title, tag, time);
            playBriefRoutineAlert(context, 2000L);

        // ── 4. UNIFIED 30-MIN TICK (WATCH CHIME 7AM-10PM + 4-ACTIVITY TIME TABLE MSG) ──
        } else if (TYPE_HALF_HOUR_TICK.equals(type)) {
            AlarmHelper.scheduleNextHalfHourTick(context);
            if (!isWithin7amTo10pmIST()) {
                return;
            }
            boolean masterOn = AlarmHelper.isMasterSoundEnabled(context);
            boolean playChimeNow = masterOn && AlarmHelper.isChimeEnabled(context);
            if (playChimeNow) {
                SoundEngine.playWatchChime(context, AlarmHelper.getChimeSound(context), AlarmHelper.isChimeHourCount(context));
            }

            boolean showTtMsg = AlarmHelper.isTimetableMsgEnabled(context) && AlarmHelper.isRoutineAlertsEnabled(context);
            if (showTtMsg) {
                showFourSlotWindowNotification(context);
                long delayTone = playChimeNow ? 1900L : 50L;
                new Handler(Looper.getMainLooper()).postDelayed(() ->
                    SoundEngine.playTimetableMessageTone(context, AlarmHelper.getTimetableMsgSound(context)),
                    delayTone
                );
            }

        // ── 5. SLEEP WIND-DOWN 9:45 PM (#9) ──
        } else if (TYPE_WINDDOWN.equals(type)) {
            if (AlarmHelper.isDisciplineAlertsEnabled(context)) {
                showWindDownNotification(context);
            }
            AlarmHelper.scheduleDailyAlarms(context);

        // ── 6. TEST ACTIONS ──
        } else if (TYPE_TEST.equals(type)) {
            boolean playSound = AlarmHelper.isMasterSoundEnabled(context);
            dispatchDirectAlarm(
                context,
                TYPE_TEST,
                "🔔 Test Notification & Popup Alert",
                "✅ Sound, Popup Notification & Tasks Lock ready!",
                customSound,
                playSound,
                "tasks"
            );
        } else if (TYPE_TEST_CHIME.equals(type)) {
            SoundEngine.playWatchChime(context, AlarmHelper.getChimeSound(context), AlarmHelper.isChimeHourCount(context));
        } else if (TYPE_TEST_4SLOT.equals(type)) {
            showFourSlotWindowNotification(context);
            SoundEngine.playTimetableMessageTone(context, AlarmHelper.getTimetableMsgSound(context));
        }
    }

    private boolean isWithin7amTo10pmIST() {
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
        int mins = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE);
        return mins >= (7 * 60) && mins <= (22 * 60 + 5);
    }

    private void dispatchDirectAlarm(Context context, String alarmType, String title, String message, String soundType, boolean playSound, String openTab) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            AlarmSoundService.createNotificationChannel(nm);

            Intent openAppIntent = new Intent(context, MainActivity.class);
            openAppIntent.setAction(AlarmSoundService.ACTION_STOP_ALARM);
            openAppIntent.putExtra("open_tab", openTab);
            openAppIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent openPendingIntent = PendingIntent.getActivity(
                context,
                2001,
                openAppIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
            );

            Intent fullPopupIntent = new Intent(context, AlarmPopupActivity.class);
            fullPopupIntent.putExtra(EXTRA_TYPE, alarmType);
            fullPopupIntent.putExtra("alarm_title", title);
            fullPopupIntent.putExtra("alarm_message", message);
            fullPopupIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent fullPendingIntent = PendingIntent.getActivity(
                context,
                2003,
                fullPopupIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
            );

            NotificationCompat.Builder builder = new NotificationCompat.Builder(context, AlarmSoundService.CHANNEL_ID)
                .setSmallIcon(android.R.drawable.ic_dialog_alert)
                .setContentTitle(title)
                .setContentText(message)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(message + "\n\n👉 Tap to Open App & Pause Alarm."))
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOngoing(playSound)
                .setAutoCancel(true)
                .setContentIntent(openPendingIntent)
                .setFullScreenIntent(fullPendingIntent, true)
                .addAction(android.R.drawable.ic_menu_view, "Open App & Enter", openPendingIntent);

            nm.notify(AlarmSoundService.NOTIFICATION_ID, builder.build());
        }

        if (playSound) {
            try {
                AlarmSoundService.startAlarm(context, alarmType, title, message, soundType);
            } catch (Throwable t) {
                Log.e(TAG, "Error starting AlarmSoundService: " + t.getMessage());
                playFallbackRingtone(context);
            }
        }
    }

    private void showFourSlotWindowNotification(Context context) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                TIMETABLE_4SLOT_CHANNEL_ID,
                "30-Min Time Table Window",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("Displays Past, Current & Next 2 routine activities every 30 minutes");
            // Keep Android channel silent because SoundEngine plays the user's custom distinct tone!
            channel.setSound(null, null);
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 220, 120, 220});
            nm.createNotificationChannel(channel);
        }

        String[] lines = AlarmHelper.buildFourSlotWindowLines(context);

        Intent openAppIntent = new Intent(context, MainActivity.class);
        openAppIntent.putExtra("open_tab", "timetable");
        openAppIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(
            context,
            3010,
            openAppIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        NotificationCompat.InboxStyle style = new NotificationCompat.InboxStyle()
            .setBigContentTitle("⏱️ Time Table · 4-Slot Routine Window");
        for (String line : lines) {
            style.addLine(line);
        }

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, TIMETABLE_4SLOT_CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_menu_recent_history)
            .setContentTitle("⏱️ " + lines[1])
            .setContentText("Next: " + lines[2])
            .setStyle(style)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setOnlyAlertOnce(false)
            .setAutoCancel(true)
            .setContentIntent(pi);

        nm.notify(3010, builder.build());
    }

    private void showWindDownNotification(Context context) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                WINDDOWN_CHANNEL_ID,
                "10 PM Sleep Wind-Down Shield",
                NotificationManager.IMPORTANCE_DEFAULT
            );
            channel.setDescription("9:45 PM gentle wind-down alert for 10PM-05AM sleep habit");
            nm.createNotificationChannel(channel);
        }

        Intent openAppIntent = new Intent(context, MainActivity.class);
        openAppIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(
            context,
            3099,
            openAppIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, WINDDOWN_CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("😴 9:45 PM Sleep Wind-Down Mode")
            .setContentText("15 mins to 10:00 PM Sleep! Drink remaining water & put phone away.")
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setAutoCancel(true)
            .setContentIntent(pi);

        nm.notify(3099, builder.build());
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

        try {
            final ToneGenerator tg = new ToneGenerator(AudioManager.STREAM_ALARM, 100);
            tg.startTone(ToneGenerator.TONE_PROP_PROMPT, (int) durationMs);
            new Handler(Looper.getMainLooper()).postDelayed(() -> {
                try { tg.release(); } catch (Throwable ignored) {}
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
            nm.createNotificationChannel(channel);
        }

        Intent openAppIntent = new Intent(context, MainActivity.class);
        openAppIntent.putExtra("open_tab", "timetable");
        openAppIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            context,
            (int) (System.currentTimeMillis() % 100000),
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

        nm.notify((int) (System.currentTimeMillis() % 100000), builder.build());
    }
}
