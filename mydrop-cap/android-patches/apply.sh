#!/usr/bin/env bash
# MyDrop Android Patch Script
# Run from project root: bash android-patches/apply.sh
# Requires: npx cap add android   (run FIRST)

set -e
ANDROID_APP="android/app/src/main"
JAVA_PKG="$ANDROID_APP/java/com/mydrop/app"
MANIFEST="$ANDROID_APP/AndroidManifest.xml"

echo "🤖 Applying MyDrop Android patches..."

# ── Check android dir exists ──────────────────────────────────────────────
if [ ! -d "android" ]; then
  echo "❌ android/ not found. Run: npx cap add android"
  exit 1
fi

# ── 1. Permissions + Service in AndroidManifest.xml ──────────────────────
echo "  → Patching AndroidManifest.xml"
# Insert permissions before </manifest>
PERMISSIONS='    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />\n    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_DATA_SYNC" />\n    <uses-permission android:name="android.permission.WAKE_LOCK" />\n    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />\n    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />\n    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />\n    <uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />\n    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />'

# Service declaration to insert before </application>
SERVICE='        <service android:name=".TransferForegroundService" android:foregroundServiceType="dataSync" android:exported="false" />'

# Use Python for reliable XML patching (available on all dev machines)
python3 - <<PYEOF
import re

with open("$MANIFEST", "r") as f:
    content = f.read()

perms = '''    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_DATA_SYNC" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    <uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />'''

service = '''        <service
            android:name=".TransferForegroundService"
            android:foregroundServiceType="dataSync"
            android:exported="false" />'''

# Add permissions before </manifest> if not already there
if 'FOREGROUND_SERVICE' not in content:
    content = content.replace('</manifest>', perms + '\n</manifest>')

# Add service before </application> if not already there
if 'TransferForegroundService' not in content:
    content = content.replace('</application>', service + '\n    </application>')

with open("$MANIFEST", "w") as f:
    f.write(content)

print("  ✓ AndroidManifest.xml patched")
PYEOF

# ── 2. TransferForegroundService.java ────────────────────────────────────
echo "  → Writing TransferForegroundService.java"
cat > "$JAVA_PKG/TransferForegroundService.java" << 'JAVA'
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

    @Override
    public IBinder onBind(Intent intent) { return null; }

    @Override
    public void onDestroy() {
        super.onDestroy();
        stopForeground(true);
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel chan = new NotificationChannel(
                CHANNEL_ID,
                "MyDrop Transfers",
                NotificationManager.IMPORTANCE_LOW
            );
            chan.setDescription("Keeps file transfers alive in background");
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) nm.createNotificationChannel(chan);
        }
    }
}
JAVA
echo "  ✓ TransferForegroundService.java written"

# ── 3. Patch MainActivity.java ────────────────────────────────────────────
echo "  → Patching MainActivity.java"
cat > "$JAVA_PKG/MainActivity.java" << 'JAVA'
package com.mydrop.app;

import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    /** Called via JS: window.Android.startTransferService() */
    public void startTransferService() {
        Intent intent = new Intent(this, TransferForegroundService.class);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            startForegroundService(intent);
        } else {
            startService(intent);
        }
    }

    public void stopTransferService() {
        stopService(new Intent(this, TransferForegroundService.class));
    }
}
JAVA
echo "  ✓ MainActivity.java patched"

# ── 4. network_security_config.xml (allows LAN cleartext for dev) ─────────
echo "  → Writing network_security_config.xml"
mkdir -p "$ANDROID_APP/res/xml"
cat > "$ANDROID_APP/res/xml/network_security_config.xml" << 'XML'
<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <!-- Allow cleartext for local LAN during development -->
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="true">192.168.0.0</domain>
        <domain includeSubdomains="true">10.0.0.0</domain>
        <domain includeSubdomains="true">localhost</domain>
    </domain-config>
    <!-- All other traffic must use HTTPS/WSS -->
    <base-config cleartextTrafficPermitted="false" />
</network-security-config>
XML
echo "  ✓ network_security_config.xml written"

# Reference it from AndroidManifest.xml
python3 - <<PYEOF
with open("$MANIFEST", "r") as f:
    content = f.read()

if 'networkSecurityConfig' not in content:
    content = content.replace(
        'android:supportsRtl="true"',
        'android:supportsRtl="true"\n        android:networkSecurityConfig="@xml/network_security_config"'
    )
    with open("$MANIFEST", "w") as f:
        f.write(content)
    print("  ✓ networkSecurityConfig referenced in manifest")
else:
    print("  ✓ networkSecurityConfig already set")
PYEOF

echo ""
echo "✅ Android patches applied successfully!"
echo ""
echo "Next steps:"
echo "  1. Open Android Studio:  npm run open:android"
echo "  2. Connect device or start emulator"
echo "  3. Click ▶ Run"
