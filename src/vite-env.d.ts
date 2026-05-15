/// <reference types="vite/client" />

import type { ElectronAPI } from './shared/python-api';

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export {};
