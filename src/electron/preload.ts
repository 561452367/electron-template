import { contextBridge, ipcRenderer } from 'electron';
import {
  IPC_PYTHON_REQUEST,
  PYTHON_ROUTES,
  type ElectronAPI,
  type PythonRequest,
} from '../shared/python-api.js';

function callPython<T>(req: PythonRequest): Promise<T> {
  return ipcRenderer.invoke(IPC_PYTHON_REQUEST, req);
}

const electronAPI: ElectronAPI = {
  getPythonHealth: () => callPython({ method: 'GET', path: PYTHON_ROUTES.HEALTH }),

  listSchedules: () => callPython({ method: 'GET', path: PYTHON_ROUTES.SCHEDULES }),

  createSchedule: (name: string) =>
    callPython({
      method: 'POST',
      path: PYTHON_ROUTES.SCHEDULES,
      body: { name },
    }),

  runScheduler: (payload: Record<string, unknown>) =>
    callPython({
      method: 'POST',
      path: PYTHON_ROUTES.SCHEDULER_RUN,
      body: payload,
    }),
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);
