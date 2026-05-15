import { ChildProcess, spawn } from 'node:child_process';
import path from 'node:path';
import { app } from 'electron';
import { isDev } from '../util.js';
import { waitForPythonReady } from './client.js';
import { PYTHON_API_PORT } from './config.js';

let pythonProcess: ChildProcess | null = null;

const externalOnly = () => process.env.SKIP_PYTHON_SPAWN === '1';

function getPythonDir(): string {
  return isDev()
    ? path.join(app.getAppPath(), 'python')
    : path.join(process.resourcesPath, 'python');
}

function getPythonCommand(): string {
  return process.platform === 'win32' ? 'python' : 'python3';
}

export function startPythonServer(): void {
  if (pythonProcess) return;

  pythonProcess = spawn(getPythonCommand(), ['app.py'], {
    cwd: getPythonDir(),
    env: {
      ...process.env,
      PYTHONUNBUFFERED: '1',
      PYTHON_API_PORT: String(PYTHON_API_PORT),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  pythonProcess.stdout?.on('data', (chunk: Buffer) => {
    console.log(`[python] ${chunk.toString().trim()}`);
  });

  pythonProcess.stderr?.on('data', (chunk: Buffer) => {
    console.error(`[python] ${chunk.toString().trim()}`);
  });

  pythonProcess.on('exit', (code) => {
    console.log(`[python] exited (${code ?? '?'})`);
    pythonProcess = null;
  });
}

/** Connect to dev:flask or start embedded Flask (production / dev:electron). */
export async function ensurePythonServer(): Promise<void> {
  const waitMs = externalOnly() ? 60_000 : 2_000;

  try {
    await waitForPythonReady(waitMs);
    console.log('[python] connected');
    return;
  } catch {
    if (externalOnly()) {
      throw new Error('Start Flask first: npm run dev:flask');
    }
  }

  console.log('[python] starting…');
  startPythonServer();
  await waitForPythonReady();
}

export function stopPythonServer(): void {
  if (!pythonProcess?.pid) return;

  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(pythonProcess.pid), '/f', '/t']);
  } else {
    pythonProcess.kill('SIGTERM');
  }
  pythonProcess = null;
}
