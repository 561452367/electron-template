import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pythonDir = path.join(__dirname, '..', 'python');
const command = process.platform === 'win32' ? 'python' : 'python3';

const child = spawn(command, ['app.py'], {
  cwd: pythonDir,
  env: {
    ...process.env,
    PYTHONUNBUFFERED: '1',
    PYTHON_API_PORT: process.env.PYTHON_API_PORT ?? '8765',
  },
  stdio: 'inherit',
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
