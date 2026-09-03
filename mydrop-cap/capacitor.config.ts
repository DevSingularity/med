import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mydrop.app',
  appName: 'MyDrop',
  webDir: 'www',
  // Bundled server — talks to the web layer via custom scheme
  server: {
    androidScheme: 'https',
    // For local LAN use, point to your signaling server:
    // hostname: '192.168.x.x',
    // iosScheme: 'mydrop',
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_notify',
      iconColor: '#6c63ff',
      sound: 'beep.wav',
    },
    KeepAwake: {},
  },
  android: {
    // Allow cleartext for LAN signaling during dev
    allowMixedContent: true,
    // Foreground service keeps WebRTC alive when app backgrounds
    backgroundColor: '#0a0a0f',
  },
  ios: {
    contentInset: 'always',
    backgroundColor: '#0a0a0f',
    // Required for background WebSocket keepalive
    backgroundModes: ['audio', 'fetch'],
  },
};

export default config;
