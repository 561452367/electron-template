import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { registerIpcHandlers } from './ipc/handlers.js';
import { ensurePythonServer, stopPythonServer } from './python/process.js';
import { isDev } from './util.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function createMainWindow(): Promise<void> {
  const mainWindow = new BrowserWindow({
    width: 960,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev()) {
    await mainWindow.loadURL('http://localhost:5173');
  } else {
    await mainWindow.loadFile(path.join(app.getAppPath(), '/dist-react/index.html'));
  }
}

app.whenReady().then(async () => {
  registerIpcHandlers();

  try {
    await ensurePythonServer();
    console.log('Python API is ready');
  } catch (error) {
    console.error('Failed to start Python API:', error);
  }

  await createMainWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  stopPythonServer();
});
