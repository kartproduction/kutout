// Kutout for Windows: opens the app in its own window. Photos are processed on your computer.
const { app, BrowserWindow, Menu, shell, protocol } = require('electron');
const path = require('path');
const fs = require('fs');

// The AI model cannot be read from file:// pages, so the app files are served from app://kutout/
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }
]);

const ROOT = path.join(__dirname, 'www');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.wasm': 'application/wasm',
  '.png': 'image/png', '.jpg': 'image/jpeg'
};

async function serve(request) {
  let name = decodeURIComponent(new URL(request.url).pathname);
  if (name === '/') name = '/index.html';
  const file = path.join(ROOT, name);
  if (!file.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 });
  try {
    const data = await fs.promises.readFile(file);
    return new Response(data, { headers: { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' } });
  } catch (e) {
    return new Response('Not found', { status: 404 });
  }
}

// links to other sites open in the normal browser, never inside the app
function openOutside(url) { if (url.startsWith('https://')) shell.openExternal(url); }

function createWindow() {
  const win = new BrowserWindow({
    width: 1100, height: 820, minWidth: 380, minHeight: 600,
    backgroundColor: '#F7F6F2', title: 'Kutout', autoHideMenuBar: true,
    icon: path.join(ROOT, 'icon-512.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  win.loadURL('app://kutout/index.html');
  win.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://')) { e.preventDefault(); openOutside(url); } });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.whenReady().then(() => { protocol.handle('app', serve); createWindow(); });
  app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.on('window-all-closed', () => app.quit());
}
