package com.akashcc.discipline;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.widget.RemoteViews;

public class DisciplineWidgetProvider extends AppWidgetProvider {

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    public static void updateAllWidgets(Context context) {
        try {
            AppWidgetManager mgr = AppWidgetManager.getInstance(context);
            ComponentName cn = new ComponentName(context, DisciplineWidgetProvider.class);
            int[] ids = mgr.getAppWidgetIds(cn);
            if (ids != null && ids.length > 0) {
                for (int id : ids) {
                    updateAppWidget(context, mgr, id);
                }
            }
        } catch (Throwable ignored) {}
    }

    private static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        SharedPreferences prefs = context.getSharedPreferences(AlarmHelper.PREFS_NAME, Context.MODE_PRIVATE);
        String target = prefs.getString("widget_target", "Tap to set Today Target + 5 Tasks");
        if (target == null || target.trim().isEmpty()) {
            target = "Tap to set Today Target + 5 Tasks";
        }
        int streak = prefs.getInt("widget_streak", 0);
        int enteredCount = prefs.getInt("widget_entered_6", 0);
        int pendingHabits = prefs.getInt("widget_pending_habits", 7);
        int xp = prefs.getInt("widget_xp", 0);

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_discipline);
        views.setTextViewText(R.id.widget_streak, "🔥 " + streak + "d Streak");
        views.setTextViewText(R.id.widget_target_text, target);
        views.setTextViewText(
            R.id.widget_progress,
            "Tasks: " + enteredCount + "/6 · " + (pendingHabits == 0 ? "All Habits Done ✅" : pendingHabits + " Habits Left")
        );
        views.setTextViewText(R.id.widget_xp, xp + " XP");

        Intent intent = new Intent(context, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(
            context,
            5001,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0)
        );
        views.setOnClickPendingIntent(R.id.widget_root, pi);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }
}
