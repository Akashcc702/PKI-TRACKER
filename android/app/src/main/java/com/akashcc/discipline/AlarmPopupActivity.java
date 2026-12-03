package com.akashcc.discipline;

import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;

/**
 * Full-screen & Lock-screen Alarm Popup Activity.
 * Triggered via FullScreenIntent so the 9 AM / 9 PM alarm visibly pops up
 * even over the lock screen, and tapping opens MainActivity & pauses sound.
 */
public class AlarmPopupActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
            KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
            if (km != null) {
                try { km.requestDismissKeyguard(this, null); } catch (Throwable ignored) {}
            }
        } else {
            getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED |
                WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON |
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
            );
        }

        String alarmType = getIntent().getStringExtra(AlarmReceiver.EXTRA_TYPE);
        if (alarmType == null) alarmType = AlarmReceiver.TYPE_MORNING;
        String title = getIntent().getStringExtra("alarm_title");
        String message = getIntent().getStringExtra("alarm_message");

        if (title == null) {
            title = AlarmReceiver.TYPE_NIGHT.equals(alarmType) || AlarmReceiver.TYPE_SNOOZE_NIGHT.equals(alarmType)
                ? "🌙 Night Habit Check-In"
                : "🌅 9 AM Discipline Alarm";
        }
        if (message == null) {
            message = AlarmReceiver.TYPE_NIGHT.equals(alarmType) || AlarmReceiver.TYPE_SNOOZE_NIGHT.equals(alarmType)
                ? "ಇಂದಿನ ಹ್ಯಾಬಿಟ್‌ಗಳು ಪೂರ್ತಿಯಾಗಿಲ್ಲ! ಆ್ಯಪ್ ಓಪನ್ ಮಾಡಿ ಪೂರ್ತಿಗೊಳಿಸಿ."
                : "ಇಂದಿನ 5 Tasks + Today Target (6) ಎಂಟರ್ ಮಾಡುವವರೆಗೆ ಈ ಅಲರಂ ನಿಲ್ಲುವುದಿಲ್ಲ!";
        }

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.parseColor("#0A0B12"));
        int pad = dp(24);
        root.setPadding(pad, pad, pad, pad);

        TextView badge = new TextView(this);
        badge.setText("⏰");
        badge.setTextSize(TypedValue.COMPLEX_UNIT_SP, 56);
        badge.setGravity(Gravity.CENTER);
        root.addView(badge);

        TextView tvTitle = new TextView(this);
        tvTitle.setText(title);
        tvTitle.setTextColor(Color.WHITE);
        tvTitle.setTextSize(TypedValue.COMPLEX_UNIT_SP, 22);
        tvTitle.setGravity(Gravity.CENTER);
        tvTitle.setPadding(0, dp(16), 0, dp(12));
        root.addView(tvTitle);

        TextView tvMsg = new TextView(this);
        tvMsg.setText(message);
        tvMsg.setTextColor(Color.parseColor("#D1D5DB"));
        tvMsg.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        tvMsg.setGravity(Gravity.CENTER);
        tvMsg.setPadding(dp(8), 0, dp(8), dp(28));
        root.addView(tvMsg);

        Button btnOpen = new Button(this);
        btnOpen.setText("🚀 Open App & Pause Alarm");
        btnOpen.setTextColor(Color.WHITE);
        btnOpen.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        btnOpen.setAllCaps(false);
        GradientDrawable btnBg = new GradientDrawable();
        btnBg.setColor(Color.parseColor("#6E56FF"));
        btnBg.setCornerRadius(dp(14));
        btnOpen.setBackground(btnBg);
        btnOpen.setPadding(dp(24), dp(14), dp(24), dp(14));

        final String targetTab = AlarmReceiver.TYPE_NIGHT.equals(alarmType) || AlarmReceiver.TYPE_SNOOZE_NIGHT.equals(alarmType)
            ? "tracker"
            : "tasks";

        btnOpen.setOnClickListener(v -> {
            AlarmSoundService.stopAlarm(this);
            Intent main = new Intent(this, MainActivity.class);
            main.setAction(AlarmSoundService.ACTION_STOP_ALARM);
            main.putExtra("open_tab", targetTab);
            main.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            startActivity(main);
            finish();
        });

        root.addView(btnOpen);
        setContentView(root);
    }

    private int dp(int val) {
        return (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, val, getResources().getDisplayMetrics());
    }
}
