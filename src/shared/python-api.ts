/** Flask route paths — keep in sync with python/api/routes.py */
export const PYTHON_ROUTES = {
  HEALTH: '/health',
  SCHEDULES: '/api/schedules',
  SCHEDULER_RUN: '/api/scheduler/run',
} as const;

export const IPC_PYTHON_REQUEST = 'python:request';

export interface PythonRequest {
  method: 'GET' | 'POST';
  path: string;
  body?: unknown;
}

export interface Schedule {
  id: number;
  name: string;
  status: string;
  created_at: string;
}

export interface HealthResponse {
  status: string;
  service: string;
}

export interface SchedulesListResponse {
  schedules: Schedule[];
}

export interface ScheduleCreateResponse {
  schedule: Schedule;
}

export interface SchedulerAssignment {
  scheduleId: number;
  start: number;
  end: number;
}

export interface SchedulerRunResult {
  status: string;
  message: string;
  solver?: string;
  solverStatus?: string;
  input: Record<string, unknown>;
  assignments: SchedulerAssignment[];
}

export interface ElectronAPI {
  getPythonHealth: () => Promise<HealthResponse>;
  listSchedules: () => Promise<SchedulesListResponse>;
  createSchedule: (name: string) => Promise<ScheduleCreateResponse>;
  runScheduler: (payload: Record<string, unknown>) => Promise<SchedulerRunResult>;
}
