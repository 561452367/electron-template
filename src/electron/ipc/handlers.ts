import { ipcMain } from 'electron';
import {
  IPC_PYTHON_REQUEST,
  type PythonRequest,
} from '../../shared/python-api.js';
import { pythonRequest } from '../python/client.js';

function isPythonRequest(value: unknown): value is PythonRequest {
  if (!value || typeof value !== 'object') return false;
  const req = value as PythonRequest;
  return (
    (req.method === 'GET' || req.method === 'POST') &&
    typeof req.path === 'string' &&
    req.path.startsWith('/')
  );
}

export function registerIpcHandlers(): void {
  ipcMain.handle(IPC_PYTHON_REQUEST, (_event, payload: unknown) => {
    if (!isPythonRequest(payload)) {
      throw new Error('Invalid Python API request');
    }
    return pythonRequest(payload);
  });
}
