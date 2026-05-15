export const PYTHON_API_HOST = process.env.PYTHON_API_HOST ?? '127.0.0.1';
export const PYTHON_API_PORT = Number(process.env.PYTHON_API_PORT ?? '8765');
export const PYTHON_API_BASE_URL = `http://${PYTHON_API_HOST}:${PYTHON_API_PORT}`;
