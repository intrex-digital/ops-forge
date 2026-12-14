import { isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import { app, BrowserWindow, session } from 'electron';

const RENDERER_DIRECTORY = join(__dirname, '../renderer');

function getDevelopmentRendererUrl(): string | null {
  if (app.isPackaged) {
    return null;
  }

  const candidate = process.env.ELECTRON_RENDERER_URL;
  if (!candidate) {
    return null;
  }

  try {
    const url = new URL(candidate);
    const isLoopback =
      url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]';
    if (url.protocol !== 'http:' || !isLoopback) {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
}

const DEVELOPMENT_RENDERER_URL = getDevelopmentRendererUrl();
const DEVELOPMENT_RENDERER_ORIGIN = DEVELOPMENT_RENDERER_URL
  ? new URL(DEVELOPMENT_RENDERER_URL).origin
  : null;

function isTrustedRendererUrl(candidate: string): boolean {
  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    return false;
  }

  if (DEVELOPMENT_RENDERER_ORIGIN) {
    return url.origin === DEVELOPMENT_RENDERER_ORIGIN;
  }

  if (url.protocol !== 'file:') {
    return false;
  }

  try {
    const fileUrl = new URL(url.href);
    fileUrl.search = '';
    fileUrl.hash = '';
    const relativePath = relative(RENDERER_DIRECTORY, fileURLToPath(fileUrl));
    return relativePath === '' || (!relativePath.startsWith('..') && !isAbsolute(relativePath));
  } catch {
    return false;
  }
}

function installNavigationLock(): void {
  app.on('web-contents-created', (_event, contents) => {
    contents.on('will-navigate', (event, url) => {
      if (!isTrustedRendererUrl(url)) {
        event.preventDefault();
      }
    });
    contents.on('will-redirect', (event, url) => {
      if (!isTrustedRendererUrl(url)) {
        event.preventDefault();
      }
    });
    contents.on('will-attach-webview', (event) => {
      event.preventDefault();
    });
    contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  });
}

function installPermissionDenial(): void {
  session.defaultSession.setPermissionCheckHandler(() => false);
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false);
  });
}

function createWindow(): void {
  const window = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: 'OpsForge',
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false,
      devTools: !app.isPackaged,
    },
  });

  window.once('ready-to-show', () => {
    window.show();
  });

  if (DEVELOPMENT_RENDERER_URL) {
    void window.loadURL(DEVELOPMENT_RENDERER_URL);
  } else {
    void window.loadFile(join(RENDERER_DIRECTORY, 'index.html'));
  }
}

app.enableSandbox();
installNavigationLock();

void app.whenReady().then(() => {
  installPermissionDenial();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
