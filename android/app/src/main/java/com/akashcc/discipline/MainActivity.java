package com.akashcc.discipline;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.OpenableColumns;
import android.provider.Settings;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Calendar;
import java.util.TimeZone;

public class MainActivity extends AppCompatActivity {
    private WebView webView;
    private static final int NOTIF_REQ_CODE = 1001;
    private static final int PICK_CHIME_AUDIO = 4001;
    private static final int PICK_TT_AUDIO = 4002;
    private static final int EXPORT_BACKUP_DOC = 4003;
    private static final int IMPORT_BACKUP_DOC = 4004;

    private String pendingOpenTab = null;
    private String pendingExportJson = null;
    private boolean pageLoaded = false;
    private boolean suppressPauseAlarmOnce = false;

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Window window = getWindow();
        window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS);
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        int darkColor = Color.parseColor("#0A0B12");
        window.setStatusBarColor(darkColor);
        window.setNavigationBarColor(darkColor);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIF_REQ_CODE);
            }
        }

        handleIncomingIntent(getIntent());

        AlarmHelper.recordAppOpened(this);
        AlarmHelper.scheduleDailyAlarms(this);

        webView = new WebView(this);
        webView.setBackgroundColor(darkColor);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setLoadsImagesAutomatically(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.addJavascriptInterface(new AndroidBridge(this), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return false;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                pageLoaded = true;
                deliverPendingTabToJs();
            }
        });

        webView.setWebChromeClient(new WebChromeClient());
        webView.loadUrl("file:///android_asset/www/index.html");
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIncomingIntent(intent);
        deliverPendingTabToJs();
    }

    private void handleIncomingIntent(Intent intent) {
        if (intent == null) return;
        AlarmSoundService.stopAlarm(this);
        String tab = intent.getStringExtra("open_tab");
        if (tab != null && !tab.isEmpty()) {
            pendingOpenTab = tab;
        }
    }

    private void deliverPendingTabToJs() {
        if (!pageLoaded || webView == null) return;
        if (pendingOpenTab != null) {
            final String tab = pendingOpenTab.replaceAll("[^a-zA-Z0-9_-]", "");
            pendingOpenTab = null;
            webView.post(() -> webView.evaluateJavascript(
                "if (typeof window.onLaunchedFromAlarm === 'function') { window.onLaunchedFromAlarm('" + tab + "'); }",
                null
            ));
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        suppressPauseAlarmOnce = false;
        // Rule 1: Opening app temporarily pauses/stops active alarm sound
        AlarmSoundService.stopAlarm(this);
        AlarmHelper.recordAppOpened(this);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (suppressPauseAlarmOnce) {
            return;
        }

        // Rule 1: If user exits BEFORE typing all 5 Tasks + 1 Today Target (6 items), alarm restarts!
        if (AlarmHelper.shouldResumeMorningAlarmOnExit(this)) {
            AlarmHelper.triggerMorningExitResume(this, 1800L);
            return;
        }

        checkAndScheduleNightExitSnooze();
    }

    private void checkAndScheduleNightExitSnooze() {
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Kolkata"));
        int hour = cal.get(Calendar.HOUR_OF_DAY);
        if (hour >= 21) {
            if (AlarmHelper.isDisciplineAlertsEnabled(this)) {
                if (AlarmHelper.shouldTriggerNightAlarm(this)) {
                    AlarmHelper.scheduleSnoozeAlarm(this, 10 * 60 * 1000L);
                }
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, @Nullable Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        suppressPauseAlarmOnce = false;
        if (resultCode != Activity.RESULT_OK || data == null || data.getData() == null) {
            return;
        }
        Uri uri = data.getData();

        if (requestCode == PICK_CHIME_AUDIO || requestCode == PICK_TT_AUDIO) {
            final String kind = (requestCode == PICK_CHIME_AUDIO) ? "chime" : "timetable";
            final String displayName = getFileDisplayName(uri);
            new Thread(() -> {
                boolean ok = SoundEngine.copyUriToInternalAudio(this, uri, kind);
                runOnUiThread(() -> {
                    if (ok) {
                        Toast.makeText(this, "✅ Audio imported: " + displayName, Toast.LENGTH_SHORT).show();
                        if (webView != null) {
                            String safeName = displayName.replace("'", "\\'");
                            webView.evaluateJavascript(
                                "if (typeof window.onCustomAudioImported === 'function') { window.onCustomAudioImported('" + kind + "', '" + safeName + "'); }",
                                null
                            );
                        }
                    } else {
                        Toast.makeText(this, "⚠️ Could not import audio (max 8MB).", Toast.LENGTH_LONG).show();
                    }
                });
            }).start();

        } else if (requestCode == EXPORT_BACKUP_DOC && pendingExportJson != null) {
            final String jsonToWrite = pendingExportJson;
            pendingExportJson = null;
            new Thread(() -> {
                boolean ok = false;
                try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                    if (os != null) {
                        os.write(jsonToWrite.getBytes(StandardCharsets.UTF_8));
                        os.flush();
                        ok = true;
                    }
                } catch (Throwable ignored) {}
                final boolean success = ok;
                runOnUiThread(() -> Toast.makeText(this,
                    success ? "💾 Backup exported successfully!" : "⚠️ Export failed",
                    Toast.LENGTH_SHORT).show());
            }).start();

        } else if (requestCode == IMPORT_BACKUP_DOC) {
            new Thread(() -> {
                StringBuilder sb = new StringBuilder();
                try (InputStream is = getContentResolver().openInputStream(uri);
                     BufferedReader br = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))) {
                    String line;
                    while ((line = br.readLine()) != null) {
                        sb.append(line).append('\n');
                    }
                } catch (Throwable ignored) {}
                final String content = sb.toString().trim();
                runOnUiThread(() -> {
                    if (!content.isEmpty() && webView != null) {
                        String b64 = android.util.Base64.encodeToString(content.getBytes(StandardCharsets.UTF_8), android.util.Base64.NO_WRAP);
                        webView.evaluateJavascript(
                            "if (typeof window.onBackupJsonImported === 'function') { window.onBackupJsonImported('" + b64 + "'); }",
                            null
                        );
                    } else {
                        Toast.makeText(this, "⚠️ Invalid backup file", Toast.LENGTH_SHORT).show();
                    }
                });
            }).start();
        }
    }

    private String getFileDisplayName(Uri uri) {
        String result = "Custom Audio";
        try (Cursor cursor = getContentResolver().query(uri, null, null, null, null)) {
            if (cursor != null && cursor.moveToFirst()) {
                int idx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (idx >= 0) result = cursor.getString(idx);
            }
        } catch (Throwable ignored) {}
        return result;
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                "(function() {" +
                "  const chat = document.getElementById('ai-chat-drawer');" +
                "  if (chat && chat.classList.contains('open')) { toggleAiChatbot(false); return 'closed_chat'; }" +
                "  const sb = document.getElementById('sidebar');" +
                "  if (sb && sb.classList.contains('open')) { toggleSidebar(); return 'closed_sidebar'; }" +
                "  const modals = ['report-modal', 'share-modal', 'note-modal', 'calendar-modal', 'slot-modal', 'habit-picker-modal', 'core5-habits-modal', 'sos-modal'];" +
                "  for (const m of modals) {" +
                "    const el = document.getElementById(m);" +
                "    if (el && (el.classList.contains('show') || el.classList.contains('active'))) {" +
                "      el.classList.remove('show'); el.classList.remove('active'); return 'closed_modal';" +
                "    }" +
                "  }" +
                "  return 'none';" +
                "})()",
                value -> {
                    if (value == null || "\"none\"".equals(value) || "null".equals(value)) {
                        if (webView.canGoBack()) {
                            webView.goBack();
                        } else {
                            super.onBackPressed();
                        }
                    }
                }
            );
        } else {
            super.onBackPressed();
        }
    }

    public class AndroidBridge {
        private final Context context;

        public AndroidBridge(Context context) {
            this.context = context;
        }

        @JavascriptInterface
        public boolean isNativeApp() {
            return true;
        }

        @JavascriptInterface
        public void vibrate(int durationMs) {
            Vibrator v = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
            if (v != null) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    v.vibrate(VibrationEffect.createOneShot(Math.min(durationMs, 500), VibrationEffect.DEFAULT_AMPLITUDE));
                } else {
                    v.vibrate(Math.min(durationMs, 500));
                }
            }
        }

        @JavascriptInterface
        public void toast(String message) {
            runOnUiThread(() -> Toast.makeText(context, message, Toast.LENGTH_SHORT).show());
        }

        @JavascriptInterface
        public void recordAppOpened() {
            AlarmHelper.recordAppOpened(context);
        }

        @JavascriptInterface
        public void stopActiveAlarm() {
            AlarmSoundService.stopAlarm(context);
        }

        @JavascriptInterface
        public void updateMorningTasksEntered(boolean all6Entered, String targetText) {
            AlarmHelper.updateMorningTasksEntered(context, all6Entered, targetText);
        }

        @JavascriptInterface
        public void updateWidgetSnapshot(String targetText, int streak, int enteredCount6, int pendingHabits, int xp) {
            AlarmHelper.updateWidgetSnapshot(context, targetText, streak, enteredCount6, pendingHabits, xp);
        }

        @JavascriptInterface
        public void updateHabitsCompletionStatus(boolean allCompleted, int unfilledCount) {
            AlarmHelper.updateHabitsCompletionStatus(context, allCompleted, unfilledCount);
        }

        @JavascriptInterface
        public void testRingAlarm(String soundType) {
            AlarmHelper.triggerTestAlarm(context, soundType);
            toast("⏰ Test Popup Alarm triggered!");
        }

        @JavascriptInterface
        public void configureAlarms(int morningHour, int morningMin, boolean morningEnabled, int nightHour, int nightMin, boolean nightEnabled, String soundType) {
            AlarmHelper.saveAndScheduleAlarms(context, morningHour, morningMin, morningEnabled, nightHour, nightMin, nightEnabled, soundType);
        }

        @JavascriptInterface
        public void scheduleTimeTableReminders(String slotsJson) {
            AlarmHelper.scheduleTimeTableReminders(context, slotsJson);
        }

        @JavascriptInterface
        public void setSoundAndAlertToggles(boolean masterSound, boolean disciplineAlerts, boolean routineAlerts) {
            AlarmHelper.setSoundAndAlertToggles(context, masterSound, disciplineAlerts, routineAlerts);
        }

        @JavascriptInterface
        public String getSoundAndAlertToggles() {
            return AlarmHelper.getSoundAndAlertTogglesJson(context);
        }

        @JavascriptInterface
        public void configureHalfHourSystem(boolean chimeEnabled, String chimeSound, boolean hourCountMode, boolean ttMsgEnabled, String ttMsgSound) {
            AlarmHelper.configureHalfHourSystem(context, chimeEnabled, chimeSound, hourCountMode, ttMsgEnabled, ttMsgSound);
        }

        @JavascriptInterface
        public void previewChimeSound(String preset, boolean hourCountMode) {
            SoundEngine.playWatchChime(context, preset, hourCountMode);
        }

        @JavascriptInterface
        public void previewTimetableTone(String preset) {
            SoundEngine.playTimetableMessageTone(context, preset);
        }

        @JavascriptInterface
        public void testWatchChimeNow() {
            Intent intent = new Intent(context, AlarmReceiver.class);
            intent.setAction("com.akashcc.discipline.ACTION_ALARM");
            intent.putExtra(AlarmReceiver.EXTRA_TYPE, AlarmReceiver.TYPE_TEST_CHIME);
            sendBroadcast(intent);
        }

        @JavascriptInterface
        public void testTimetableWindowNow() {
            Intent intent = new Intent(context, AlarmReceiver.class);
            intent.setAction("com.akashcc.discipline.ACTION_ALARM");
            intent.putExtra(AlarmReceiver.EXTRA_TYPE, AlarmReceiver.TYPE_TEST_4SLOT);
            sendBroadcast(intent);
        }

        @JavascriptInterface
        public boolean hasCustomAudio(String kind) {
            return SoundEngine.hasCustomAudioFile(context, kind);
        }

        @JavascriptInterface
        public void pickCustomAudio(String kind) {
            runOnUiThread(() -> {
                suppressPauseAlarmOnce = true;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("audio/*");
                int req = "timetable".equals(kind) ? PICK_TT_AUDIO : PICK_CHIME_AUDIO;
                startActivityForResult(intent, req);
            });
        }

        @JavascriptInterface
        public boolean saveAutoBackup(String jsonStr) {
            return AlarmHelper.writeAutoBackup(context, jsonStr);
        }

        @JavascriptInterface
        public String readAutoBackup() {
            return AlarmHelper.readAutoBackup(context);
        }

        @JavascriptInterface
        public void exportBackupToDownloads(String jsonStr) {
            runOnUiThread(() -> {
                suppressPauseAlarmOnce = true;
                pendingExportJson = jsonStr;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("application/json");
                intent.putExtra(Intent.EXTRA_TITLE, "DailyDiscipline_Backup_" + AlarmHelper.getTodayIsoDate() + ".json");
                startActivityForResult(intent, EXPORT_BACKUP_DOC);
            });
        }

        @JavascriptInterface
        public void importBackupFromDevice() {
            runOnUiThread(() -> {
                suppressPauseAlarmOnce = true;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                startActivityForResult(intent, IMPORT_BACKUP_DOC);
            });
        }

        @JavascriptInterface
        public boolean checkFullScreenPermission() {
            if (Build.VERSION.SDK_INT >= 34) {
                NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
                return nm == null || nm.canUseFullScreenIntent();
            }
            return true;
        }

        @JavascriptInterface
        public void openFullScreenPermissionSettings() {
            if (Build.VERSION.SDK_INT >= 34) {
                runOnUiThread(() -> {
                    try {
                        suppressPauseAlarmOnce = true;
                        Intent intent = new Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT);
                        intent.setData(Uri.parse("package:" + getPackageName()));
                        startActivity(intent);
                    } catch (Throwable t) {
                        toast("Open Settings > Apps > Daily Discipline > Allow Full Screen Notifications");
                    }
                });
            }
        }
    }
}
