/**
 * MyDrop Signaling Server v2
 * WebSocket-based WebRTC signaling with:
 *   - Room TTL (auto-cleanup after 2h of inactivity)
 *   - Heartbeat tracking
 *   - Multi-peer mesh support
 */
const { WebSocketServer, WebSocket } = require('ws');
const { v4: uuidv4 } = require('uuid');
const http   = require('http');
const https  = require('https');
const fs     = require('fs');
const path   = require('path');

// ── TLS (optional) ──────────────────────────────────────────────────────────
// If you have cert + key, set these env vars and the server runs over WSS:
//   TLS_CERT=/etc/letsencrypt/live/yourdomain/fullchain.pem
//   TLS_KEY=/etc/letsencrypt/live/yourdomain/privkey.pem
let server;
const certPath = process.env.TLS_CERT;
const keyPath  = process.env.TLS_KEY;

if (certPath && keyPath && fs.existsSync(certPath) && fs.existsSync(keyPath)) {
  server = https.createServer({
    cert: fs.readFileSync(certPath),
    key:  fs.readFileSync(keyPath),
  });
  console.log('[signaling] TLS enabled — WSS mode');
} else {
  server = http.createServer();
  console.log('[signaling] No TLS cert found — WS mode (use nginx for WSS in prod)');
}

const wss = new WebSocketServer({ server });

// ── STORAGE ─────────────────────────────────────────────────────────────────
// rooms: Map<roomCode, { peers: Map<peerId, ws>, createdAt, lastActivity }>
const rooms      = new Map();
// ws → { peerId, roomCode, lastPing }
const wsMeta     = new Map();

const ROOM_TTL_MS   = 2 * 60 * 60 * 1000; // 2 hours
const PING_INTERVAL = 30 * 1000;           // 30s
const PING_TIMEOUT  = 10 * 1000;           // 10s dead-window after ping

// ── HELPERS ─────────────────────────────────────────────────────────────────
function genCode() {
  const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += CHARS[Math.floor(Math.random() * CHARS.length)];
  return code;
}

function send(ws, obj) {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj));
}

function broadcast(roomCode, obj, excludePeerId = null) {
  const room = rooms.get(roomCode);
  if (!room) return;
  for (const [pid, pws] of room.peers) {
    if (pid !== excludePeerId) send(pws, obj);
  }
}

function sendToPeer(roomCode, targetPeerId, obj) {
  const room = rooms.get(roomCode);
  if (!room) return;
  const pws = room.peers.get(targetPeerId);
  if (pws) send(pws, obj);
}

function touchRoom(roomCode) {
  const room = rooms.get(roomCode);
  if (room) room.lastActivity = Date.now();
}

function removePeer(ws) {
  const meta = wsMeta.get(ws);
  if (!meta) return;
  const { peerId, roomCode } = meta;
  const room = rooms.get(roomCode);
  if (room) {
    room.peers.delete(peerId);
    broadcast(roomCode, { type: 'peer-left', peerId });
    if (room.peers.size === 0) {
      rooms.delete(roomCode);
      console.log(`[signaling] Room ${roomCode} deleted (empty)`);
    }
  }
  wsMeta.delete(ws);
}

// ── ROOM TTL CLEANUP ────────────────────────────────────────────────────────
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) {
    if (now - room.lastActivity > ROOM_TTL_MS) {
      broadcast(code, { type: 'error', message: 'Room expired' });
      for (const [, ws] of room.peers) try { ws.close(); } catch {}
      rooms.delete(code);
      console.log(`[signaling] Room ${code} expired (TTL)`);
    }
  }
}, 5 * 60 * 1000); // Check every 5 min

// ── PING / PONG ─────────────────────────────────────────────────────────────
setInterval(() => {
  for (const [ws, meta] of wsMeta) {
    if (ws.readyState !== WebSocket.OPEN) { removePeer(ws); continue; }
    const now = Date.now();
    if (meta.lastPing && now - meta.lastPing > PING_INTERVAL + PING_TIMEOUT) {
      // Peer missed pong — terminate
      console.log(`[signaling] Peer ${meta.peerId.slice(0,8)} timed out`);
      ws.terminate();
      removePeer(ws);
    } else {
      meta.lastPing = now;
      try { ws.ping(); } catch {}
    }
  }
}, PING_INTERVAL);

// ── WS HANDLER ──────────────────────────────────────────────────────────────
wss.on('connection', (ws, req) => {
  const peerId = uuidv4();
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  console.log(`[signaling] Connected: ${peerId.slice(0,8)} from ${ip}`);

  ws.on('pong', () => {
    const meta = wsMeta.get(ws);
    if (meta) meta.lastPing = null; // reset
  });

  send(ws, { type: 'assigned-id', peerId });

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }

    switch (msg.type) {

      case 'create-room': {
        let code = genCode();
        while (rooms.has(code)) code = genCode();
        rooms.set(code, {
          peers: new Map([[peerId, ws]]),
          createdAt: Date.now(),
          lastActivity: Date.now(),
        });
        wsMeta.set(ws, { peerId, roomCode: code, lastPing: null });
        send(ws, { type: 'room-created', roomCode: code, peerId });
        console.log(`[signaling] Room ${code} created by ${peerId.slice(0,8)}`);
        break;
      }

      case 'join-room': {
        const code = (msg.roomCode || '').toUpperCase().trim();
        if (!rooms.has(code)) {
          send(ws, { type: 'error', message: 'Room not found. Check the code and try again.' });
          return;
        }
        const room = rooms.get(code);
        const existingPeers = [...room.peers.keys()];
        room.peers.set(peerId, ws);
        wsMeta.set(ws, { peerId, roomCode: code, lastPing: null });
        touchRoom(code);
        send(ws, { type: 'room-joined', roomCode: code, peerId, peers: existingPeers });
        broadcast(code, { type: 'peer-joined', peerId }, peerId);
        console.log(`[signaling] ${peerId.slice(0,8)} joined ${code} (${room.peers.size} peers)`);
        break;
      }

      case 'offer':
      case 'answer':
      case 'ice-candidate': {
        const meta = wsMeta.get(ws);
        if (!meta) return;
        touchRoom(meta.roomCode);
        sendToPeer(meta.roomCode, msg.targetPeerId, { ...msg, fromPeerId: meta.peerId });
        break;
      }

      case 'heartbeat': {
        send(ws, { type: 'heartbeat-ack' });
        const meta = wsMeta.get(ws);
        if (meta) touchRoom(meta.roomCode);
        break;
      }
    }
  });

  ws.on('close', () => {
    const meta = wsMeta.get(ws);
    if (meta) console.log(`[signaling] ${meta.peerId.slice(0,8)} disconnected from ${meta.roomCode}`);
    removePeer(ws);
  });

  ws.on('error', (err) => {
    console.error('[signaling] WS error:', err.message);
    removePeer(ws);
  });
});

// ── HTTP HEALTH ─────────────────────────────────────────────────────────────
server.on('request', (req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      rooms: rooms.size,
      peers: [...rooms.values()].reduce((s, r) => s + r.peers.size, 0),
      uptime: process.uptime(),
    }));
  }
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`[signaling] MyDrop signaling server listening on :${PORT}`);
});
