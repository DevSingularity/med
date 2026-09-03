# MyDrop v2 — Capacitor Native App

> P2P file transfer that actually survives backgrounding.  
> Android ↔ iPhone ↔ Windows ↔ Linux ↔ Mac. No cloud. No accounts.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                 YOUR SIGNALING SERVER                    │
│           (WebSocket — just for pairing)                 │
└───────────────────────┬─────────────────────────────────┘
                        │ 1. Exchange SDP/ICE
        ┌───────────────┴────────────────┐
        │                                │
  ┌─────▼──────┐                  ┌──────▼─────┐
  │  Android   │◄────────────────►│   iPhone   │
  │ Capacitor  │  2. WebRTC P2P   │ Capacitor  │
  │   Native   │  DataChannel     │   Native   │
  └────────────┘  (direct, enc.)  └────────────┘
        │                                │
  Foreground                     BGProcessingTask
  Service                      + AVAudioSession trick
  (keeps alive)                  (keeps alive)
```

---

## Project Structure

```
mydrop-cap/
├── src/
│   └── index.html          ← Full app (edit this)
├── www/                    ← Capacitor webDir (auto-built from src/)
│   ├── index.html          ← Built output
│   ├── manifest.json       ← PWA manifest
│   └── sw.js               ← Service worker
├── signaling-server/
│   ├── index.js            ← WebSocket signaling server
│   ├── package.json
│   └── Dockerfile
├── android-patches/
│   ├── apply.sh            ← Run after: npx cap add android
│   └── PATCHES.md          ← Manual reference
├── ios-patches/
│   └── apply.sh            ← Run after: npx cap add ios
├── scripts/
│   └── build.js            ← Copies src → www, patches SERVER_URL
├── capacitor.config.ts
├── package.json
├── docker-compose.yml
├── nginx.conf
└── .env.example
```

---

## Step 0 — Prerequisites

```bash
# Node 18+
node -v

# Java 17+ (for Android)
java -version

# Android Studio (for Android builds)
# https://developer.android.com/studio

# Xcode 15+ (for iOS — Mac only)
# https://developer.apple.com/xcode/

# Capacitor CLI
npm install -g @capacitor/cli
```

---

## Step 1 — Deploy the Signaling Server

The native app can't use `localhost` — it needs a real server URL.

### Option A: Quick VPS deploy (recommended)

```bash
cd signaling-server
npm install
# Start with PM2 for persistence:
npm install -g pm2
pm2 start index.js --name mydrop-signaling
pm2 save
```

### Option B: Docker

```bash
docker-compose up -d signaling
```

### Option C: Railway / Render / Fly.io (free tier)

Push the `signaling-server/` folder to any of these platforms.
They'll auto-detect Node.js and expose a public WSS URL.

**After deploying, get your WSS URL** — e.g. `wss://mydrop-signal.fly.dev`

---

## Step 2 — Configure SERVER_URL

```bash
cp .env.example .env
# Edit .env:
SERVER_URL=wss://your-server.com:3001
```

---

## Step 3 — Build the Web Layer

```bash
npm install
npm run build
# This copies src/index.html → www/index.html
# and patches SERVER_URL from .env
```

---

## Step 4A — Android Build

```bash
# Install Capacitor Android
npm run add:android
# → generates android/ folder

# Apply native patches (foreground service, permissions)
bash android-patches/apply.sh

# Sync web assets into native project
npm run sync:android

# Open Android Studio
npm run open:android
```

In Android Studio:
1. Wait for Gradle sync to finish
2. Connect a physical device (or start emulator)
3. Press **▶ Run**

**APK Location after build:**
`android/app/build/outputs/apk/debug/app-debug.apk`

---

## Step 4B — iOS Build (Mac only)

```bash
# Install Capacitor iOS
npm run add:ios
# → generates ios/ folder

# Apply native patches (background modes, AppDelegate)
bash ios-patches/apply.sh

# Install CocoaPods dependencies
cd ios/App && pod install && cd ../..

# Sync web assets
npm run sync:ios

# Open Xcode
npm run open:ios
```

In Xcode:
1. Select your **Team** in Signing & Capabilities
2. Add capability: **Background Modes**
   - ✓ Background fetch
   - ✓ Background processing
   - ✓ Audio, AirPlay, and Picture in Picture
3. Connect iPhone and press **▶ Run**

---

## Step 5 — Serving the Web App

For browser users (non-native), serve the `www/` folder:

```bash
# Using Docker (includes nginx)
docker-compose up -d webapp

# Using any static server
npx serve www
```

---

## Platform-Specific Background Behavior

### Android
- **Foreground Service** runs when a transfer starts → system cannot kill the process
- Persistent notification shows "Transfer in progress"
- WebRTC DataChannel survives screen-off completely
- No size limits

### iOS
- **AVAudioSession** trick: activating silent audio session keeps WKWebView alive
- **BGProcessingTask** extends background execution beyond 30s
- Screen-off transfers: works for ~10 minutes reliably, then iOS may suspend
- **Best practice for iOS:** keep screen on for files > 200MB
- Use the PWA (Add to Home Screen) for the best iOS experience

### Web/PWA
- **Wake Lock API** prevents screen-off during transfers
- Service Worker keeps shell cached offline
- No foreground service — browser may throttle on mobile if tab is backgrounded

---

## Adding a TURN Server (Fixes ~30% of mobile failures)

Without TURN, transfers fail when both devices are behind mobile carrier NAT (very common on 4G/5G).

### Free: OpenRelay TURN
Sign up at https://www.metered.ca/tools/openrelay/

Then update `ICE_SERVERS` in `src/index.html`:
```javascript
const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  {
    urls: 'turn:openrelay.metered.ca:80',
    username: 'your_username',
    credential: 'your_credential'
  },
  {
    urls: 'turn:openrelay.metered.ca:443',
    username: 'your_username',
    credential: 'your_credential'
  }
];
```

Then rebuild: `npm run build && npm run sync:android`

### Self-hosted: coturn
```bash
apt install coturn

# /etc/turnserver.conf:
# listening-port=3478
# fingerprint
# lt-cred-mech
# user=myuser:mypassword
# realm=yourdomain.com
```

---

## Update Flow (After Editing src/index.html)

```bash
npm run build           # src → www
npm run sync:android    # www → android/
# Then rebuild in Android Studio (or use: npx cap run android)

npm run sync:ios        # www → ios/
# Then rebuild in Xcode (or use: npx cap run ios)
```

Live reload during dev:
```bash
npx cap run android --livereload --external
```

---

## File Transfer Limits

| Platform | Practical Limit | Notes |
|----------|----------------|-------|
| Android (native) | Unlimited | Foreground service keeps alive |
| iOS (native) | ~500MB reliable | Keep screen on for larger files |
| Web/PWA | ~2GB | Blob URL limit; install PWA for best results |
| Desktop browser | Unlimited | No restrictions |

---

## Cross-Platform Matrix

| From ↓ / To → | Android | iPhone | Windows | Linux | Mac |
|---------------|---------|--------|---------|-------|-----|
| Android       | ✅       | ✅      | ✅       | ✅     | ✅   |
| iPhone        | ✅       | ✅      | ✅       | ✅     | ✅   |
| Windows       | ✅       | ✅      | ✅       | ✅     | ✅   |
| Linux         | ✅       | ✅      | ✅       | ✅     | ✅   |
| Mac           | ✅       | ✅      | ✅       | ✅     | ✅   |

**Requirement:** Both devices must be able to reach the signaling server.  
The actual file data goes peer-to-peer — never through the server.

---

## Troubleshooting

**`CLEARTEXT communication not permitted`** (Android)  
→ You're using `ws://` instead of `wss://`. Deploy server with TLS or use the nginx proxy.

**Transfer stalls at N%**  
→ Add a TURN server. Both devices are behind NAT that doesn't support hairpinning.

**iOS suspends mid-transfer**  
→ Expected for very large files. Keep screen on. The AVAudioSession trick extends time significantly but Apple ultimately controls this.

**`Room not found`**  
→ Make sure both devices are connecting to the same signaling server URL.

**Android Studio Gradle sync fails**  
→ `File → Invalidate Caches → Restart`. If still failing: `cd android && ./gradlew clean`.

**Xcode signing error**  
→ Xcode → Project → Signing & Capabilities → set your Apple Developer Team.

---

## Security Notes

- All WebRTC DataChannel traffic is **DTLS-encrypted** by default (mandatory in WebRTC spec)
- Room codes are one-time use — close the room after transfer
- The signaling server only sees SDP/ICE handshake metadata, **never the file data**
- For production: add room code expiry (already implemented in signaling server — 2h TTL)
- Recommended: add auth to signaling server for private deployments

---

## Capacitor Plugin Reference

| Plugin | Purpose |
|--------|---------|
| `@capacitor-community/keep-awake` | Prevent screen sleep during transfer |
| `@capawesome/capacitor-file-picker` | Native file picker (Photos, Files, etc.) |
| `@capacitor/filesystem` | Write received files to device storage |
| `@capacitor/share` | Native share sheet for received files |
| `@capacitor/local-notifications` | "File received" push notification |
| `@capacitor/haptics` | Haptic feedback on key actions |
| `@capacitor/app` | Hardware back button (Android) |
| `@capacitor/status-bar` | Dark status bar styling |
