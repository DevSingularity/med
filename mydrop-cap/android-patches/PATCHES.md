# Android Native Patches
# ========================
# These are the manual edits you apply AFTER `npx cap add android`
# Run: bash android-patches/apply.sh
# Or apply manually following the instructions below.

## File: android/app/src/main/AndroidManifest.xml
## Add inside <manifest> tag (after existing permissions):

PATCH_1_PERMISSIONS:
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_DATA_SYNC" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE"
        android:maxSdkVersion="28" />
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    <uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />

PATCH_2_SERVICE (inside <application> tag):
    <service
        android:name=".TransferForegroundService"
        android:foregroundServiceType="dataSync"
        android:exported="false" />

## File: android/app/src/main/java/com/mydrop/app/TransferForegroundService.java
## CREATE this new file:

PATCH_3_SERVICE_CLASS:
package com.mydrop.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.content.Intent;
import android.os.Build;
import android.os.IBinder;
import androidx.core.app.NotificationCompat;

public class TransferForegroundService extends Service {
    private static final String CHANNEL_ID = "mydrop_transfer";
    private static final int NOTIF_ID = 1001;

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        createNotificationChannel();
        Notification notification = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("MyDrop")
            .setContentText("File transfer in progress…")
            .setSmallIcon(android.R.drawable.ic_menu_upload)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setOngoing(true)
            .build();
        startForeground(NOTIF_ID, notification);
        return START_STICKY;
    }

    @Override public IBinder onBind(Intent intent) { return null; }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel chan = new NotificationChannel(
                CHANNEL_ID, "MyDrop Transfers",
                NotificationManager.IMPORTANCE_LOW
            );
            chan.setDescription("Keeps file transfers alive in background");
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) nm.createNotificationChannel(chan);
        }
    }
}

## File: android/app/src/main/java/com/mydrop/app/MainActivity.java
## REPLACE the entire file with:

PATCH_4_MAIN_ACTIVITY:
package com.mydrop.app;

import android.content.Intent;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    // Called from JS via Capacitor bridge to start foreground service
    public void startTransferService() {
        Intent intent = new Intent(this, TransferForegroundService.class);
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
            startForegroundService(intent);
        } else {
            startService(intent);
        }
    }

    public void stopTransferService() {
        stopService(new Intent(this, TransferForegroundService.class));
    }
}
