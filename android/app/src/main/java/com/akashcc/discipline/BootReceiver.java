package com.akashcc.discipline;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;
        String action = intent.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(action) ||
            "android.intent.action.QUICKBOOT_POWERON".equals(action) ||
            "com.htc.intent.action.QUICKBOOT_POWERON".equals(action)) {

            AlarmHelper.scheduleDailyAlarms(context);
            AlarmHelper.scheduleNextHalfHourTick(context);
            DisciplineWidgetProvider.updateAllWidgets(context);

            SharedPreferences prefs = context.getSharedPreferences(AlarmHelper.PREFS_NAME, Context.MODE_PRIVATE);
            String slotsJson = prefs.getString(AlarmHelper.KEY_TIMETABLE_JSON, null);
            if (slotsJson != null && !slotsJson.isEmpty()) {
                AlarmHelper.scheduleTimeTableReminders(context, slotsJson);
            }
        }
    }
}
