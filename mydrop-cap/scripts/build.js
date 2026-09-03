#!/usr/bin/env node
/**
 * MyDrop build script
 * Since the app is vanilla HTML/JS, this just copies src → www
 * and patches the SERVER_URL if a .env file is present
 */
const fs   = require('fs');
const path = require('path');

const srcFile  = path.join(__dirname, '..', 'src', 'index.html');
const destDir  = path.join(__dirname, '..', 'www');
const destFile = path.join(destDir, 'index.html');

// Read optional .env
const envPath = path.join(__dirname, '..', '.env');
let serverUrl = null;
if (fs.existsSync(envPath)) {
  const envLines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of envLines) {
    const m = line.match(/^SERVER_URL\s*=\s*(.+)$/);
    if (m) { serverUrl = m[1].trim().replace(/['"]/g, ''); break; }
  }
}

let html = fs.readFileSync(srcFile, 'utf8');

// Patch SERVER_URL if provided
if (serverUrl) {
  html = html.replace(
    "'wss://YOUR_SERVER_DOMAIN:3001'",
    `'${serverUrl}'`
  );
  console.log(`[build] SERVER_URL patched → ${serverUrl}`);
}

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
fs.writeFileSync(destFile, html);
console.log(`[build] www/index.html written (${(html.length / 1024).toFixed(1)} KB)`);
console.log('[build] Done. Run: npx cap sync android  OR  npx cap sync ios');
