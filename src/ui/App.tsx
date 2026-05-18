import { useState, useEffect, useCallback } from 'react'
import { api } from '../api/client'
import type { Subject, Room, Instructor, Section, ScheduleEntry } from '../api/types'
import './App.css'

type Tab = 'subjects' | 'rooms' | 'instructors' | 'sections' | 'schedule'
type ApiStatus = 'connecting' | 'online' | 'offline'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

// ── Subjects ────────────────────────────────────────────────────────────────

function SubjectsTab() {
  const [items, setItems] = useState<Subject[]>([])
  const [form, setForm] = useState({ code: '', name: '', units: 3, hours_per_week: 3, type: 'lecture' as 'lecture' | 'lab' })
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    try { setItems(await api.subjects.list()) } catch (e) { setErr(String(e)) }
  }, [])

  useEffect(() => { load() }, [load])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('')
    try { await api.subjects.create(form); setForm({ code: '', name: '', units: 3, hours_per_week: 3, type: 'lecture' }); load() }
    catch (e) { setErr(String(e)) }
  }

  return (
    <div className="tab-pane">
      <h2>Subjects</h2>
      {err && <p className="msg-error">{err}</p>}
      <form className="add-form" onSubmit={handleAdd}>
        <input placeholder="Code (e.g. CS101)" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} required />
        <input placeholder="Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        <input type="number" placeholder="Units" value={form.units} min={1} max={6} onChange={e => setForm(f => ({ ...f, units: +e.target.value }))} required />
        <input type="number" placeholder="Hrs/wk" value={form.hours_per_week} min={1} max={10} onChange={e => setForm(f => ({ ...f, hours_per_week: +e.target.value }))} required />
        <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as 'lecture' | 'lab' }))}>
          <option value="lecture">Lecture</option>
          <option value="lab">Lab</option>
        </select>
        <button type="submit" className="btn-add">+ Add</button>
      </form>
      <table>
        <thead><tr><th>Code</th><th>Name</th><th>Units</th><th>Hrs/Wk</th><th>Type</th><th /></tr></thead>
        <tbody>
          {items.map(s => (
            <tr key={s.id}>
              <td>{s.code}</td><td>{s.name}</td><td>{s.units}</td><td>{s.hours_per_week}</td>
              <td><span className={`badge badge-${s.type}`}>{s.type}</span></td>
              <td><button className="btn-del" onClick={() => api.subjects.remove(s.id).then(load)}>×</button></td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={6} className="empty-row">No subjects yet</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// ── Rooms ───────────────────────────────────────────────────────────────────

function RoomsTab() {
  const [items, setItems] = useState<Room[]>([])
  const [form, setForm] = useState({ name: '', capacity: 40, type: 'lecture' as 'lecture' | 'lab' })
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    try { setItems(await api.rooms.list()) } catch (e) { setErr(String(e)) }
  }, [])

  useEffect(() => { load() }, [load])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('')
    try { await api.rooms.create(form); setForm({ name: '', capacity: 40, type: 'lecture' }); load() }
    catch (e) { setErr(String(e)) }
  }

  return (
    <div className="tab-pane">
      <h2>Rooms</h2>
      {err && <p className="msg-error">{err}</p>}
      <form className="add-form" onSubmit={handleAdd}>
        <input placeholder="Room name (e.g. R101)" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        <input type="number" placeholder="Capacity" value={form.capacity} min={1} onChange={e => setForm(f => ({ ...f, capacity: +e.target.value }))} required />
        <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as 'lecture' | 'lab' }))}>
          <option value="lecture">Lecture</option>
          <option value="lab">Lab</option>
        </select>
        <button type="submit" className="btn-add">+ Add</button>
      </form>
      <table>
        <thead><tr><th>Name</th><th>Capacity</th><th>Type</th><th /></tr></thead>
        <tbody>
          {items.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td><td>{r.capacity}</td>
              <td><span className={`badge badge-${r.type}`}>{r.type}</span></td>
              <td><button className="btn-del" onClick={() => api.rooms.remove(r.id).then(load)}>×</button></td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={4} className="empty-row">No rooms yet</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// ── Instructors ──────────────────────────────────────────────────────────────

function InstructorsTab() {
  const [items, setItems] = useState<Instructor[]>([])
  const [form, setForm] = useState({ name: '', email: '', department: '' })
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    try { setItems(await api.instructors.list()) } catch (e) { setErr(String(e)) }
  }, [])

  useEffect(() => { load() }, [load])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('')
    try { await api.instructors.create(form); setForm({ name: '', email: '', department: '' }); load() }
    catch (e) { setErr(String(e)) }
  }

  return (
    <div className="tab-pane">
      <h2>Instructors</h2>
      {err && <p className="msg-error">{err}</p>}
      <form className="add-form" onSubmit={handleAdd}>
        <input placeholder="Full name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        <input placeholder="Email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
        <input placeholder="Department" value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))} />
        <button type="submit" className="btn-add">+ Add</button>
      </form>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Department</th><th /></tr></thead>
        <tbody>
          {items.map(i => (
            <tr key={i.id}>
              <td>{i.name}</td><td>{i.email}</td><td>{i.department}</td>
              <td><button className="btn-del" onClick={() => api.instructors.remove(i.id).then(load)}>×</button></td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={4} className="empty-row">No instructors yet</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// ── Sections ─────────────────────────────────────────────────────────────────

function SectionsTab() {
  const [items, setItems] = useState<Section[]>([])
  const [form, setForm] = useState({ name: '', year_level: 1, program: 'BSCS', num_students: 40 })
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    try { setItems(await api.sections.list()) } catch (e) { setErr(String(e)) }
  }, [])

  useEffect(() => { load() }, [load])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('')
    try { await api.sections.create(form); setForm({ name: '', year_level: 1, program: 'BSCS', num_students: 40 }); load() }
    catch (e) { setErr(String(e)) }
  }

  return (
    <div className="tab-pane">
      <h2>Sections</h2>
      {err && <p className="msg-error">{err}</p>}
      <form className="add-form" onSubmit={handleAdd}>
        <input placeholder="Section (e.g. BSCS-1A)" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        <input type="number" placeholder="Year level" value={form.year_level} min={1} max={5} onChange={e => setForm(f => ({ ...f, year_level: +e.target.value }))} required />
        <input placeholder="Program" value={form.program} onChange={e => setForm(f => ({ ...f, program: e.target.value }))} required />
        <input type="number" placeholder="Students" value={form.num_students} min={1} onChange={e => setForm(f => ({ ...f, num_students: +e.target.value }))} required />
        <button type="submit" className="btn-add">+ Add</button>
      </form>
      <table>
        <thead><tr><th>Section</th><th>Year</th><th>Program</th><th>Students</th><th /></tr></thead>
        <tbody>
          {items.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td><td>{s.year_level}</td><td>{s.program}</td><td>{s.num_students}</td>
              <td><button className="btn-del" onClick={() => api.sections.remove(s.id).then(load)}>×</button></td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={5} className="empty-row">No sections yet</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// ── Schedule ─────────────────────────────────────────────────────────────────

function ScheduleTab() {
  const [entries, setEntries] = useState<ScheduleEntry[]>([])
  const [running, setRunning] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    try { setEntries(await api.schedules.list()) } catch (e) { setErr(String(e)) }
  }, [])

  useEffect(() => { load() }, [load])

  const runSolver = async () => {
    setRunning(true); setMsg(''); setErr('')
    try {
      const result = await api.solver.run()
      if (result.status === 'success') {
        setMsg(`Schedule generated using ${result.solver ?? 'solver'} — ${result.assignments.length} assignments.`)
        load()
      } else {
        setErr(result.message ?? 'Solver returned no solution.')
      }
    } catch (e) { setErr(String(e)) }
    finally { setRunning(false) }
  }

  const clearAll = async () => {
    try { await api.schedules.clear(); setEntries([]); setMsg(''); setErr('') }
    catch (e) { setErr(String(e)) }
  }

  const byDay = DAYS.reduce<Record<string, ScheduleEntry[]>>((acc, day) => {
    acc[day] = entries.filter(e => e.day === day).sort((a, b) => a.start_time.localeCompare(b.start_time))
    return acc
  }, {})

  return (
    <div className="tab-pane">
      <h2>Generated Schedule</h2>
      <div className="solver-bar">
        <button className="btn-primary" onClick={runSolver} disabled={running}>
          {running ? 'Running solver…' : 'Run Solver (CP-SAT)'}
        </button>
        <button className="btn-secondary" onClick={clearAll} disabled={running}>Clear</button>
      </div>
      {msg && <p className="msg-success">{msg}</p>}
      {err && <p className="msg-error">{err}</p>}

      {entries.length === 0 ? (
        <p className="empty-row" style={{ marginTop: '2rem' }}>
          No schedule yet — add subjects, rooms, instructors, and sections, then click Run Solver.
        </p>
      ) : (
        DAYS.map(day =>
          byDay[day].length > 0 && (
            <div key={day} className="day-group">
              <h3 className="day-heading">{day}</h3>
              <table>
                <thead>
                  <tr><th>Time</th><th>Section</th><th>Subject</th><th>Room</th><th>Instructor</th></tr>
                </thead>
                <tbody>
                  {byDay[day].map(e => (
                    <tr key={e.id}>
                      <td className="time-cell">{e.start_time}–{e.end_time}</td>
                      <td>{e.section_name}</td>
                      <td><span className="subj-code">{e.subject_code}</span> {e.subject_name}</td>
                      <td>{e.room_name}</td>
                      <td>{e.instructor_name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )
      )}
    </div>
  )
}

// ── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState<Tab>('subjects')
  const [apiStatus, setApiStatus] = useState<ApiStatus>('connecting')

  useEffect(() => {
    const check = () =>
      api.health()
        .then(() => setApiStatus('online'))
        .catch(() => setApiStatus('offline'))

    check()
    const id = setInterval(check, 5000)
    return () => clearInterval(id)
  }, [])

  const tabs: { key: Tab; label: string }[] = [
    { key: 'subjects',    label: 'Subjects' },
    { key: 'rooms',       label: 'Rooms' },
    { key: 'instructors', label: 'Instructors' },
    { key: 'sections',    label: 'Sections' },
    { key: 'schedule',    label: 'Schedule' },
  ]

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-title">Auto Scheduler</span>
        <span className={`api-badge api-${apiStatus}`}>
          {apiStatus === 'connecting' ? 'Connecting…' : apiStatus === 'online' ? 'API Online' : 'API Offline'}
        </span>
      </header>

      <nav className="tab-nav">
        {tabs.map(t => (
          <button
            key={t.key}
            className={`tab-btn${tab === t.key ? ' active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {tab === 'subjects'    && <SubjectsTab />}
        {tab === 'rooms'       && <RoomsTab />}
        {tab === 'instructors' && <InstructorsTab />}
        {tab === 'sections'    && <SectionsTab />}
        {tab === 'schedule'    && <ScheduleTab />}
      </main>
    </div>
  )
}
