package com.akashcc.discipline;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Environment;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONObject;

public class AlarmHelper {
    public static final String PREFS_NAME = "discipline_alarms_prefs";
    public static final String KEY_MORNING_HOUR = "morning_hour";
    public static final String KEY_MORNING_MIN = "morning_min";
    public static final String KEY_MORNING_ENABLED = "morning_enabled";
    public static final String KEY_NIGHT_HOUR = "night_hour";
    public static final String KEY_NIGHT_MIN = "night_min";
    public static final String KEY_NIGHT_ENABLED = "night_enabled";
    public static final String KEY_ALARM_SOUND_TYPE = "alarm_sound_type";

    // ── 3 MASTER TOGGLES ────────────────────────────
    public static final String KEY_MASTER_SOUND_ENABLED = "master_sound_enabled";
    public static final String KEY_DISCIPLINE_ALERTS_ENABLED = "discipline_alerts_enabled";
    public static final String KEY_ROUTINE_ALERTS_ENABLED = "routine_alerts_enabled";

    // ── WATCH CHIME (7 AM - 10 PM Every 30m) & TIMETABLE 4-SLOT MSG ──
    public static final String KEY_CHIME_ENABLED = "watch_chime_enabled";
    public static final String KEY_CHIME_SOUND = "watch_chime_sound";
    public static final String KEY_CHIME_HOUR_COUNT = "watch_chime_hour_count";
    public static final String KEY_TT_MSG_ENABLED = "tt_msg_30m_enabled";
    public static final String KEY_TT_MSG_SOUND = "tt_msg_sound";

    // ── NOTIFICATION RATE LIMIT (MINIMUM 10 MINUTES INTERVAL) ──
    public static final String KEY_LAST_NOTIFICATION_TIMESTAMP = "last_notification_timestamp";
    public static final long MIN_NOTIFICATION_INTERVAL_MS = 10 * 60 * 1000L; // 10 minutes

    // ── POINT 1: 6-ITEM (5 TASKS + 1 TODAY TARGET) MORNING LOCK ──
    public static final String KEY_LAST_OPENED_DATE = "last_opened_date";
    public static final String KEY_MORNING_TASKS_COMPLETED_DATE = "morning_tasks_6_completed_date";
    public static final String KEY_MORNING_ALARM_ACTIVE_DATE = "morning_alarm_active_date";
    public static final String KEY_HABITS_COMPLETED_DATE = "habits_completed_date";
    public static final String KEY_TIMETABLE_JSON = "timetable_slots_json";

    public static final int REQ_CODE_MORNING = 101;
    public static final int REQ_CODE_NIGHT = 102;
    public static final int REQ_CODE_SNOOZE = 103;
    public static final int REQ_CODE_TEST = 104;
    public static final int REQ_CODE_WINDDOWN = 105;
    public static final int REQ_CODE_MORNING_RESUME = 106;
    public static final int REQ_CODE_TIMETABLE_BASE = 2000;
    public static final int REQ_CODE_HALF_HOUR = 3001;

    public static boolean canSendNotification(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        long lastTime = prefs.getLong(KEY_LAST_NOTIFICATION_TIMESTAMP, 0L);
        long now = System.currentTimeMillis();
        return (now - lastTime) >= MIN_NOTIFICATION_INTERVAL_MS;
    }

    public static void recordNotificationSent(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().putLong(KEY_LAST_NOTIFICATION_TIMESTAMP, System.currentTimeMillis()).apply();
    }

    public static boolean isMasterSoundEnabled(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getBoolean(KEY_MASTER_SOUND_ENABLED, true);
    }

    public static boolean isDisciplineAlertsEnabled(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getBoolean(KEY_DISCIPLINE_ALERTS_ENABLED, true);
    }

    public static boolean isRoutineAlertsEnabled(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getBoolean(KEY_ROUTINE_ALERTS_ENABLED, true);
    }

    public static boolean isChimeEnabled(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getBoolean(KEY_CHIME_ENABLED, true);
    }

    public static String getChimeSound(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getString(KEY_CHIME_SOUND, "watch_classic");
    }

    public static boolean isChimeHourCount(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getBoolean(KEY_CHIME_HOUR_COUNT, true);
    }

    public static boolean isTimetableMsgEnabled(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getBoolean(KEY_TT_MSG_ENABLED, true);
    }

    public static String getTimetableMsgSound(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getString(KEY_TT_MSG_SOUND, "tt_crystal");
    }

    public static void configureHalfHourSystem(Context context, boolean chimeEnabled, String chimeSound, boolean hourCountMode, boolean ttMsgEnabled, String ttMsgSound) {
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).edit()
            .putBoolean(KEY_CHIME_ENABLED, chimeEnabled)
            .putString(KEY_CHIME_SOUND, chimeSound != null ? chimeSound : "watch_classic")
            .putBoolean(KEY_CHIME_HOUR_COUNT, hourCountMode)
            .putBoolean(KEY_TT_MSG_ENABLED, ttMsgEnabled)
            .putString(KEY_TT_MSG_SOUND, ttMsgSound != null ? ttMsgSound : "tt_crystal")
            .apply();
        scheduleNextHalfHourTick(context);
    }

    public static void setSoundAndAlertToggles(Context context, boolean masterSound, boolean disciplineAlerts, boolean routineAlerts) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
            .putBoolean(KEY_MASTER_SOUND_ENABLED, masterSound)
            .putBoolean(KEY_DISCIPLINE_ALERTS_ENABLED, disciplineAlerts)
            .putBoolean(KEY_ROUTINE_ALERTS_ENABLED, routineAlerts)
            .apply();

        scheduleDailyAlarms(context);
        scheduleNextHalfHourTick(context);
        String slotsJson = prefs.getString(KEY_TIMETABLE_JSON, null);
        if (slotsJson != null && !slotsJson.isEmpty()) {
            scheduleTimeTableReminders(context, slotsJson);
        }
    }

    public static String getSoundAndAlertTogglesJson(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        boolean master = prefs.getBoolean(KEY_MASTER_SOUND_ENABLED, true);
        boolean disc = prefs.getBoolean(KEY_DISCIPLINE_ALERTS_ENABLED, true);
        boolean rout = prefs.getBoolean(KEY_ROUTINE_ALERTS_ENABLED, true);
        return "{\"master\":" + master + ",\"discipline\":" + disc + ",\"routine\":" + rout + "}";
    }

    public static String getTodayIsoDate() {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
        sdf.setTimeZone(TimeZone.getTimeZone("Asia/Kolkata"));
        return sdf.format(new Date());
    }

    public static void recordAppOpened(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String today = getTodayIsoDate();
        prefs.edit().putString(KEY_LAST_OPENED_DATE, today).apply();
        // Cancel any pending exit resume while user is inside app
        cancelMorningResumeAlarm(context);
    }

    public static void updateMorningTasksEntered(Context context, boolean all6Entered, String targetText) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String today = getTodayIsoDate();
        SharedPreferences.Editor editor = prefs.edit();
        if (all6Entered) {
            editor.putString(KEY_MORNING_TASKS_COMPLETED_DATE, today);
            cancelMorningResumeAlarm(context);
            AlarmSoundService.stopAlarm(context);
        } else {
            if (today.equals(prefs.getString(KEY_MORNING_TASKS_COMPLETED_DATE, ""))) {
                editor.remove(KEY_MORNING_TASKS_COMPLETED_DATE);
            }
        }
        if (targetText != null) {
            editor.putString("widget_target", targetText.trim());
        }
        editor.apply();
        DisciplineWidgetProvider.updateAllWidgets(context);
    }

    public static void markMorningAlarmTriggeredToday(Context context) {
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_MORNING_ALARM_ACTIVE_DATE, getTodayIsoDate())
            .apply();
    }

    public static boolean isAfterMorningAlarmTimeToday(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        int mHour = prefs.getInt(KEY_MORNING_HOUR, 9);
        int mMin = prefs.getInt(KEY_MORNING_MIN, 0);
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
        int nowH = cal.get(Calendar.HOUR_OF_DAY);
        int nowM = cal.get(Calendar.MINUTE);
        return nowH > mHour || (nowH == mHour && nowM >= mMin);
    }

    public static boolean shouldTriggerMorningAlarm(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String today = getTodayIsoDate();
        String completed6Date = prefs.getString(KEY_MORNING_TASKS_COMPLETED_DATE, "");
        // Permanently OFF for today ONLY if all 6 (5 Tasks + Today Target) are entered!
        return !today.equals(completed6Date);
    }

    public static boolean shouldResumeMorningAlarmOnExit(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        if (!prefs.getBoolean(KEY_MORNING_ENABLED, true)) return false;
        if (!isDisciplineAlertsEnabled(context)) return false;

        String today = getTodayIsoDate();
        boolean completedToday = today.equals(prefs.getString(KEY_MORNING_TASKS_COMPLETED_DATE, ""));
        if (completedToday) return false;

        boolean activeToday = today.equals(prefs.getString(KEY_MORNING_ALARM_ACTIVE_DATE, ""));
        return activeToday || isAfterMorningAlarmTimeToday(context);
    }

    public static void triggerMorningExitResume(Context context, long delayMs) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setAction("com.akashcc.discipline.ACTION_ALARM");
        intent.putExtra(AlarmReceiver.EXTRA_TYPE, AlarmReceiver.TYPE_MORNING_RESUME);

        PendingIntent pi = PendingIntent.getBroadcast(
            context,
            REQ_CODE_MORNING_RESUME,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
        scheduleTriggerMs(am, System.currentTimeMillis() + delayMs, pi);
    }

    public static void cancelMorningResumeAlarm(Context context) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am != null) cancelAlarm(context, am, REQ_CODE_MORNING_RESUME);
    }

    public static void updateHabitsCompletionStatus(Context context, boolean allCompleted, int unfilledCount) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String today = getTodayIsoDate();

        SharedPreferences.Editor editor = prefs.edit();
        if (allCompleted) {
            editor.putString(KEY_HABITS_COMPLETED_DATE, today);
            cancelSnoozeAlarm(context);
        } else {
            if (today.equals(prefs.getString(KEY_HABITS_COMPLETED_DATE, ""))) {
                editor.remove(KEY_HABITS_COMPLETED_DATE);
            }
        }
        editor.putInt("widget_pending_habits", unfilledCount);
        editor.apply();
        DisciplineWidgetProvider.updateAllWidgets(context);
    }

    public static void updateWidgetSnapshot(Context context, String targetText, int streak, int enteredCount6, int pendingHabits, int xp) {
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).edit()
            .putString("widget_target", targetText != null ? targetText : "")
            .putInt("widget_streak", streak)
            .putInt("widget_entered_6", enteredCount6)
            .putInt("widget_pending_habits", pendingHabits)
            .putInt("widget_xp", xp)
            .apply();
        DisciplineWidgetProvider.updateAllWidgets(context);
    }

    public static boolean shouldTriggerNightAlarm(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String today = getTodayIsoDate();
        String completedDate = prefs.getString(KEY_HABITS_COMPLETED_DATE, "");
        return !today.equals(completedDate);
    }

    public static void saveAndScheduleAlarms(Context context, int mHour, int mMin, boolean mEnabled, int nHour, int nMin, boolean nEnabled, String soundType) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
            .putInt(KEY_MORNING_HOUR, mHour)
            .putInt(KEY_MORNING_MIN, mMin)
            .putBoolean(KEY_MORNING_ENABLED, mEnabled)
            .putInt(KEY_NIGHT_HOUR, nHour)
            .putInt(KEY_NIGHT_MIN, nMin)
            .putBoolean(KEY_NIGHT_ENABLED, nEnabled)
            .putString(KEY_ALARM_SOUND_TYPE, soundType)
            .apply();

        scheduleDailyAlarms(context);
    }

    public static String getAlarmSoundType(Context context) {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getString(KEY_ALARM_SOUND_TYPE, "system_alarm");
    }

    public static void scheduleDailyAlarms(Context context) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        if (!isDisciplineAlertsEnabled(context)) {
            cancelAlarm(context, am, REQ_CODE_MORNING);
            cancelAlarm(context, am, REQ_CODE_NIGHT);
            cancelAlarm(context, am, REQ_CODE_SNOOZE);
            cancelAlarm(context, am, REQ_CODE_WINDDOWN);
            cancelAlarm(context, am, REQ_CODE_MORNING_RESUME);
        } else {
            SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            int mHour = prefs.getInt(KEY_MORNING_HOUR, 9);
            int mMin = prefs.getInt(KEY_MORNING_MIN, 0);
            boolean mEnabled = prefs.getBoolean(KEY_MORNING_ENABLED, true);

            int nHour = prefs.getInt(KEY_NIGHT_HOUR, 21);
            int nMin = prefs.getInt(KEY_NIGHT_MIN, 0);
            boolean nEnabled = prefs.getBoolean(KEY_NIGHT_ENABLED, true);

            if (mEnabled) {
                scheduleExact(context, am, mHour, mMin, REQ_CODE_MORNING, AlarmReceiver.TYPE_MORNING);
            } else {
                cancelAlarm(context, am, REQ_CODE_MORNING);
            }

            if (nEnabled) {
                scheduleExact(context, am, nHour, nMin, REQ_CODE_NIGHT, AlarmReceiver.TYPE_NIGHT);
            } else {
                cancelAlarm(context, am, REQ_CODE_NIGHT);
            }

            // Feature #9: 9:45 PM Sleep Wind-Down Shield (15m before 10 PM Sleep)
            scheduleExact(context, am, 21, 45, REQ_CODE_WINDDOWN, AlarmReceiver.TYPE_WINDDOWN);
        }

        // Also keep 30-min Watch Chime & Timetable 4-slot ticker alive
        scheduleNextHalfHourTick(context);
    }

    /**
     * Point 4 & Point 5b:
     * Schedules the next 30-min exact tick (:00 or :30) strictly within 07:00 AM - 10:00 PM IST.
     * Single chained PendingIntent = near-zero battery and never triggers between 10:01 PM and 06:59 AM!
     */
    public static void scheduleNextHalfHourTick(Context context) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        boolean needChime = isChimeEnabled(context);
        boolean needTtMsg = isTimetableMsgEnabled(context) && isRoutineAlertsEnabled(context);
        if (!needChime && !needTtMsg) {
            cancelAlarm(context, am, REQ_CODE_HALF_HOUR);
            return;
        }

        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);

        int h = cal.get(Calendar.HOUR_OF_DAY);
        int m = cal.get(Calendar.MINUTE);

        if (h < 7) {
            cal.set(Calendar.HOUR_OF_DAY, 7);
            cal.set(Calendar.MINUTE, 0);
        } else if (h >= 22) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
            cal.set(Calendar.HOUR_OF_DAY, 7);
            cal.set(Calendar.MINUTE, 0);
        } else {
            if (m < 30) {
                cal.set(Calendar.MINUTE, 30);
            } else {
                cal.add(Calendar.HOUR_OF_DAY, 1);
                cal.set(Calendar.MINUTE, 0);
                if (cal.get(Calendar.HOUR_OF_DAY) > 22) {
                    cal.set(Calendar.HOUR_OF_DAY, 7);
                    cal.set(Calendar.MINUTE, 0);
                }
            }
        }

        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setAction("com.akashcc.discipline.ACTION_ALARM");
        intent.putExtra(AlarmReceiver.EXTRA_TYPE, AlarmReceiver.TYPE_HALF_HOUR_TICK);

        PendingIntent pi = PendingIntent.getBroadcast(
            context,
            REQ_CODE_HALF_HOUR,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
        scheduleTriggerMs(am, cal.getTimeInMillis(), pi);
    }

    /**
     * Point 5b: Computes the 4-activity 30-min rolling window centered on current IST time:
     * [Past 30m, Current 30m (NOW), Next+1 30m, Next+2 30m].
     */
    public static String[] buildFourSlotWindowLines(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String slotsJson = prefs.getString(KEY_TIMETABLE_JSON, "[]");

        List<SlotItem> slots = new ArrayList<>();
        try {
            JSONArray arr = new JSONArray(slotsJson);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                int s = parseMinutes(o.optString("startTime", "00:00"));
                int e = parseMinutes(o.optString("endTime", "00:00"));
                if (e <= s) e = s + 30;
                String title = o.optString("title", "Focus Task").trim();
                if (!title.isEmpty()) {
                    slots.add(new SlotItem(s, e, title));
                }
            }
            Collections.sort(slots, Comparator.comparingInt(a -> a.startMin));
        } catch (Throwable ignored) {}

        Calendar now = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
        int nowTotal = now.get(Calendar.HOUR_OF_DAY) * 60 + ((now.get(Calendar.MINUTE) >= 30) ? 30 : 0);

        int[] offsets = {-30, 0, 30, 60};
        String[] lines = new String[4];
        for (int idx = 0; idx < 4; idx++) {
            int bStart = (nowTotal + offsets[idx] + 1440) % 1440;
            int bEnd = (bStart + 30) % 1440;
            String activity = findActivityForBlock(slots, bStart);
            String prefix = (idx == 1) ? "▶ " : "";
            String suffix = (idx == 1) ? " (NOW)" : "";
            lines[idx] = prefix + fmtTime(bStart) + "–" + fmtTime(bEnd) + "  " + activity + suffix;
        }
        return lines;
    }

    private static String findActivityForBlock(List<SlotItem> slots, int blockStartMin) {
        int blockMid = blockStartMin + 15;
        for (SlotItem s : slots) {
            if (blockMid >= s.startMin && blockMid < s.endMin) {
                return s.title;
            }
        }
        return "Open Focus / Break";
    }

    private static int parseMinutes(String hhmm) {
        try {
            String[] p = hhmm.trim().split(":");
            return Integer.parseInt(p[0]) * 60 + Integer.parseInt(p[1]);
        } catch (Throwable t) {
            return 0;
        }
    }

    private static String fmtTime(int mins) {
        int h = (mins / 60) % 24;
        int m = mins % 60;
        return String.format(Locale.US, "%02d:%02d", h, m);
    }

    private static class SlotItem {
        int startMin, endMin;
        String title;
        SlotItem(int s, int e, String t) { startMin = s; endMin = e; title = t; }
    }

    public static void scheduleSnoozeAlarm(Context context, long delayMs) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null || !isDisciplineAlertsEnabled(context)) return;

        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setAction("com.akashcc.discipline.ACTION_ALARM");
        intent.putExtra(AlarmReceiver.EXTRA_TYPE, AlarmReceiver.TYPE_SNOOZE_NIGHT);

        PendingIntent pi = PendingIntent.getBroadcast(
            context,
            REQ_CODE_SNOOZE,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
        scheduleTriggerMs(am, System.currentTimeMillis() + delayMs, pi);
    }

    public static void cancelSnoozeAlarm(Context context) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am != null) cancelAlarm(context, am, REQ_CODE_SNOOZE);
    }

    public static void scheduleTimeTableReminders(Context context, String slotsJson) {
        if (slotsJson == null || slotsJson.isEmpty()) return;

        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().putString(KEY_TIMETABLE_JSON, slotsJson).apply();

        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        for (int i = 0; i < 50; i++) {
            cancelAlarm(context, am, REQ_CODE_TIMETABLE_BASE + i);
        }

        if (!isRoutineAlertsEnabled(context)) {
            scheduleNextHalfHourTick(context);
            return;
        }

        try {
            JSONArray arr = new JSONArray(slotsJson);
            Calendar nowCal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
            long nowMs = nowCal.getTimeInMillis();

            for (int i = 0; i < Math.min(arr.length(), 40); i++) {
                JSONObject slot = arr.getJSONObject(i);
                boolean reminderEnabled = slot.optBoolean("reminder", true);
                if (!reminderEnabled) continue;

                String startTime = slot.optString("startTime", "09:00");
                int leadMinutes = slot.optInt("leadMinutes", 5);
                String title = slot.optString("title", "Daily Routine");
                String habitTag = slot.optString("habitTag", "");

                String[] parts = startTime.split(":");
                int sHour = Integer.parseInt(parts[0]);
                int sMin = Integer.parseInt(parts[1]);

                Calendar slotCal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
                slotCal.set(Calendar.HOUR_OF_DAY, sHour);
                slotCal.set(Calendar.MINUTE, sMin);
                slotCal.set(Calendar.SECOND, 0);
                slotCal.set(Calendar.MILLISECOND, 0);
                slotCal.add(Calendar.MINUTE, -leadMinutes);

                if (slotCal.getTimeInMillis() <= nowMs) {
                    slotCal.add(Calendar.DAY_OF_YEAR, 1);
                }

                Intent intent = new Intent(context, AlarmReceiver.class);
                intent.setAction("com.akashcc.discipline.ACTION_ALARM");
                intent.putExtra(AlarmReceiver.EXTRA_TYPE, AlarmReceiver.TYPE_TIMETABLE);
                intent.putExtra(AlarmReceiver.EXTRA_TIMETABLE_TITLE, title);
                intent.putExtra(AlarmReceiver.EXTRA_TIMETABLE_TAG, habitTag);
                intent.putExtra(AlarmReceiver.EXTRA_TIMETABLE_TIME, startTime);

                PendingIntent pi = PendingIntent.getBroadcast(
                    context,
                    REQ_CODE_TIMETABLE_BASE + i,
                    intent,
                    PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
                );
                scheduleTriggerMs(am, slotCal.getTimeInMillis(), pi);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        scheduleNextHalfHourTick(context);
    }

    private static void scheduleExact(Context context, AlarmManager am, int hour, int minute, int reqCode, String type) {
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
        long now = System.currentTimeMillis();

        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, minute);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);

        if (cal.getTimeInMillis() <= now) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }

        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setAction("com.akashcc.discipline.ACTION_ALARM");
        intent.putExtra(AlarmReceiver.EXTRA_TYPE, type);

        PendingIntent pi = PendingIntent.getBroadcast(
            context,
            reqCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
        scheduleTriggerMs(am, cal.getTimeInMillis(), pi);
    }

    private static void scheduleTriggerMs(AlarmManager am, long triggerAtMs, PendingIntent pi) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            }
        } catch (SecurityException se) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            }
        }
    }

    private static void cancelAlarm(Context context, AlarmManager am, int reqCode) {
        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setAction("com.akashcc.discipline.ACTION_ALARM");
        PendingIntent pi = PendingIntent.getBroadcast(
            context,
            reqCode,
            intent,
            PendingIntent.FLAG_NO_CREATE | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
        if (pi != null) {
            am.cancel(pi);
            pi.cancel();
        }
    }

    public static void triggerTestAlarm(Context context, String soundType) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setAction("com.akashcc.discipline.ACTION_ALARM");
        intent.putExtra(AlarmReceiver.EXTRA_TYPE, AlarmReceiver.TYPE_TEST);
        intent.putExtra(AlarmReceiver.EXTRA_CUSTOM_SOUND, soundType);

        PendingIntent pi = PendingIntent.getBroadcast(
            context,
            REQ_CODE_TEST,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
        scheduleTriggerMs(am, System.currentTimeMillis() + 1200, pi);
    }

    // ── FEATURE #10: AUTO-BACKUP VAULT (APP SCOPED DOCUMENTS + SAFE READ) ──
    public static boolean writeAutoBackup(Context context, String jsonStr) {
        if (jsonStr == null || jsonStr.isEmpty()) return false;
        try {
            File dir = context.getExternalFilesDir(Environment.DIRECTORY_DOCUMENTS);
            if (dir == null) dir = context.getFilesDir();
            if (!dir.exists()) dir.mkdirs();
            File f = new File(dir, "DailyDiscipline_AutoBackup.json");
            try (FileOutputStream fos = new FileOutputStream(f)) {
                fos.write(jsonStr.getBytes(StandardCharsets.UTF_8));
                fos.flush();
            }
            return true;
        } catch (Throwable t) {
            return false;
        }
    }

    public static String readAutoBackup(Context context) {
        try {
            File dir = context.getExternalFilesDir(Environment.DIRECTORY_DOCUMENTS);
            if (dir == null) dir = context.getFilesDir();
            File f = new File(dir, "DailyDiscipline_AutoBackup.json");
            if (!f.exists()) return "";
            byte[] data = new byte[(int) f.length()];
            try (FileInputStream fis = new FileInputStream(f)) {
                int r = fis.read(data);
                if (r > 0) return new String(data, 0, r, StandardCharsets.UTF_8);
            }
        } catch (Throwable ignored) {}
        return "";
    }
}
