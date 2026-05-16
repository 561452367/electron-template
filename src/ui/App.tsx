import { useCallback, useEffect, useState } from 'react';
import type { Schedule, SchedulerRunResult } from '../shared/python-api';
import './App.css';

function App() {
  const [connected, setConnected] = useState(false);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [newName, setNewName] = useState('');
  const [schedulerResult, setSchedulerResult] = useState<SchedulerRunResult | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setError(null);
    try {
      const health = await window.electronAPI.getPythonHealth();
      setConnected(health.status === 'ok');

      const { schedules: rows } = await window.electronAPI.listSchedules();
      setSchedules(rows);
    } catch (err) {
      setConnected(false);
      setError(err instanceof Error ? err.message : 'Cannot reach Flask API');
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;

    setLoading(true);
    setError(null);
    try {
      await window.electronAPI.createSchedule(newName.trim());
      setNewName('');
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleRunScheduler() {
    setLoading(true);
    setError(null);
    try {
      const result = await window.electronAPI.runScheduler({
        scheduleIds: schedules.map((s) => s.id),
      });
      setSchedulerResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Scheduler run failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header>
        <h1>Electron ↔ Flask</h1>
        <p className="subtitle">React → Electron → Flask (Python) → SQLite</p>
      </header>

      <section className="card">
        <h2>Flask API</h2>
        <p>
          <span className={`badge badge-${connected ? 'ok' : 'warn'}`}>
            {connected ? 'connected' : 'disconnected'}
          </span>
        </p>
        <button type="button" onClick={() => void refresh()} disabled={loading}>
          Test connection
        </button>
      </section>

      <section className="card">
        <h2>Schedules</h2>
        <form className="row" onSubmit={(e) => void handleCreate(e)}>
          <input
            type="text"
            placeholder="Schedule name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading || !newName.trim()}>
            Add
          </button>
        </form>

        {schedules.length === 0 ? (
          <p className="muted">No rows yet — add one to verify SQLite via Flask.</p>
        ) : (
          <ul className="schedule-list">
            {schedules.map((s) => (
              <li key={s.id}>
                <strong>{s.name}</strong>
                <span>{s.status}</span>
                <time>{new Date(s.created_at).toLocaleString()}</time>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          className="primary"
          onClick={() => void handleRunScheduler()}
          disabled={loading}
        >
          Run CP-SAT scheduler
        </button>
      </section>

      {schedulerResult && (
        <section className="card">
          <h2>Scheduler JSON</h2>
          <pre>{JSON.stringify(schedulerResult, null, 2)}</pre>
        </section>
      )}

      {error && <p className="error">{error}</p>}
    </main>
  );
}

export default App;
