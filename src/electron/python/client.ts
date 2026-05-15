import { PYTHON_API_BASE_URL } from './config.js';
import type { PythonRequest } from '../../shared/python-api.js';

export async function pythonRequest<T>({
  method,
  path,
  body,
}: PythonRequest): Promise<T> {
  const response = await fetch(`${PYTHON_API_BASE_URL}${path}`, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = (await response.json()) as T & { error?: string };

  if (!response.ok) {
    throw new Error(data.error ?? `Python API error (${response.status})`);
  }

  return data;
}

export async function waitForPythonReady(
  timeoutMs = 30_000,
  intervalMs = 300,
): Promise<void> {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    try {
      await pythonRequest({ method: 'GET', path: '/health' });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
  }

  throw new Error('Python API did not become ready in time');
}
