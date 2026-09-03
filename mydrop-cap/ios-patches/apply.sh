#!/usr/bin/env bash
# MyDrop iOS Patch Script
# Run from project root: bash ios-patches/apply.sh
# Requires: npx cap add ios   (run FIRST)

set -e
IOS_APP="ios/App/App"
INFO_PLIST="$IOS_APP/Info.plist"

echo "🍎 Applying MyDrop iOS patches..."

if [ ! -d "ios" ]; then
  echo "❌ ios/ not found. Run: npx cap add ios"
  exit 1
fi

# ── 1. Info.plist: Background modes + permissions ─────────────────────────
echo "  → Patching Info.plist"
python3 - <<PYEOF
import plistlib, os

plist_path = "$INFO_PLIST"
with open(plist_path, "rb") as f:
    plist = plistlib.load(f)

# Background modes — keeps app alive for fetch + audio (audio tricks iOS into keeping JS alive)
bg_modes = plist.get("UIBackgroundModes", [])
needed = ["fetch", "processing", "audio"]
for m in needed:
    if m not in bg_modes:
        bg_modes.append(m)
plist["UIBackgroundModes"] = bg_modes

# File sharing — lets user access received files in Files app
plist["UIFileSharingEnabled"] = True
plist["LSSupportsOpeningDocumentsInPlace"] = True

# Camera usage (for QR scanning)
if "NSCameraUsageDescription" not in plist:
    plist["NSCameraUsageDescription"] = "MyDrop uses the camera to scan room QR codes"

# Photo library (to pick files on older iOS)
if "NSPhotoLibraryUsageDescription" not in plist:
    plist["NSPhotoLibraryUsageDescription"] = "MyDrop needs access to pick files to send"

# Local notifications
if "NSUserNotificationUsageDescription" not in plist:
    plist["NSUserNotificationUsageDescription"] = "MyDrop notifies you when a file arrives"

with open(plist_path, "wb") as f:
    plistlib.dump(plist, f)

print("  ✓ Info.plist patched")
PYEOF

# ── 2. AppDelegate.swift — keep WiFi alive, background task ──────────────
echo "  → Patching AppDelegate.swift"
APPDELEGATE="$IOS_APP/AppDelegate.swift"

cat > "$APPDELEGATE" << 'SWIFT'
import UIKit
import Capacitor
import BackgroundTasks
import AVFoundation

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    // Background task identifier
    private let backgroundTaskID = "com.mydrop.app.transfer"
    private var bgTask: UIBackgroundTaskIdentifier = .invalid

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {

        // Register background processing task
        BGTaskScheduler.shared.register(
            forTaskWithIdentifier: backgroundTaskID,
            using: nil
        ) { task in
            self.handleBackgroundTask(task as! BGProcessingTask)
        }

        // Activate audio session with ambient mix — tricks iOS into
        // keeping the WebView JS engine running when screen goes off.
        // This is the same technique used by navigation apps.
        do {
            try AVAudioSession.sharedInstance().setCategory(
                .playback,
                mode: .default,
                options: [.mixWithOthers, .duckOthers]
            )
            try AVAudioSession.sharedInstance().setActive(true)
        } catch {
            print("[MyDrop] AVAudioSession error:", error)
        }

        return true
    }

    // ── App goes to background ───────────────────────────────────────────
    func applicationDidEnterBackground(_ application: UIApplication) {
        // Start a background task — gives us ~30s of execution time
        bgTask = application.beginBackgroundTask(withName: "MyDropTransfer") {
            // Expiry handler — clean up
            application.endBackgroundTask(self.bgTask)
            self.bgTask = .invalid
        }

        // Schedule BGProcessingTask for longer running transfers
        scheduleBackgroundTransfer()
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        if bgTask != .invalid {
            UIApplication.shared.endBackgroundTask(bgTask)
            bgTask = .invalid
        }
    }

    // ── Background processing task (iOS 13+) ────────────────────────────
    private func scheduleBackgroundTransfer() {
        let request = BGProcessingTaskRequest(identifier: backgroundTaskID)
        request.requiresNetworkConnectivity = true
        request.requiresExternalPower = false
        request.earliestBeginDate = Date(timeIntervalSinceNow: 1)
        do {
            try BGTaskScheduler.shared.submit(request)
        } catch {
            print("[MyDrop] BGTask schedule error:", error)
        }
    }

    private func handleBackgroundTask(_ task: BGProcessingTask) {
        task.expirationHandler = {
            task.setTaskCompleted(success: false)
        }
        // Keep alive — actual transfer is handled by WebRTC in WKWebView
        // WKWebView continues running network tasks even when app is backgrounded
        DispatchQueue.global().asyncAfter(deadline: .now() + 25) {
            task.setTaskCompleted(success: true)
        }
    }

    // ── Capacitor URL handling ───────────────────────────────────────────
    func application(
        _ app: UIApplication,
        open url: URL,
        options: [UIApplication.OpenURLOptionsKey: Any] = [:]
    ) -> Bool {
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(
        _ application: UIApplication,
        continue userActivity: NSUserActivity,
        restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void
    ) -> Bool {
        return ApplicationDelegateProxy.shared.application(
            application, continue: userActivity, restorationHandler: restorationHandler
        )
    }
}
SWIFT
echo "  ✓ AppDelegate.swift patched"

# ── 3. Podfile — add BackgroundTasks framework ────────────────────────────
echo "  → Checking Podfile"
PODFILE="ios/App/Podfile"
if grep -q "BackgroundTasks" "$PODFILE" 2>/dev/null; then
  echo "  ✓ Podfile already has BackgroundTasks"
else
  # Append framework linkage
  echo "" >> "$PODFILE"
  echo "# MyDrop — link BackgroundTasks" >> "$PODFILE"
  echo "post_install do |installer|" >> "$PODFILE"
  echo "  installer.pods_project.targets.each do |target|" >> "$PODFILE"
  echo "    target.build_configurations.each do |config|" >> "$PODFILE"
  echo "      config.build_settings['SWIFT_VERSION'] = '5.0'" >> "$PODFILE"
  echo "    end" >> "$PODFILE"
  echo "  end" >> "$PODFILE"
  echo "end" >> "$PODFILE"
  echo "  ✓ Podfile updated"
fi

echo ""
echo "✅ iOS patches applied!"
echo ""
echo "Next steps:"
echo "  1. cd ios/App && pod install"
echo "  2. npm run open:ios"
echo "  3. In Xcode: set your Team (Signing & Capabilities)"
echo "  4. Add 'Background Modes' capability:"
echo "     ✓ Background fetch"
echo "     ✓ Background processing"
echo "     ✓ Audio, AirPlay, and Picture in Picture"
echo "  5. Run on device (⌘R)"
echo ""
echo "⚠️  iOS limitation: transfers >30MB will still pause if you fully"
echo "   switch apps. Keep MyDrop visible for large files on iOS."
