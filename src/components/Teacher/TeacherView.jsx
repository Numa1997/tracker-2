import { useState, useEffect, useCallback } from 'react'
import useStore from '../../store/useStore'
import { fetchAllReports, fetchStudentNames } from '../../lib/supabase'
import ReportTable from '../Shared/ReportTable'

export default function TeacherView() {
  const allReports = useStore(s => s.allReports)
  const setAllReports = useStore(s => s.setAllReports)
  const studentNames = useStore(s => s.studentNames)
  const setStudentNames = useStore(s => s.setStudentNames)
  const logout = useStore(s => s.logout)

  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [reports, names] = await Promise.all([
        fetchAllReports(),
        fetchStudentNames(),
      ])
      setAllReports(reports)
      setStudentNames(names)
    } catch (err) {
      console.error('Failed to load:', err)
    } finally {
      setLoading(false)
    }
  }, [setAllReports, setStudentNames])

  useEffect(() => { load() }, [load])

  // Auto-refresh every 10 seconds
  useEffect(() => {
    const id = setInterval(load, 10000)
    return () => clearInterval(id)
  }, [load])

  const filtered = filter === 'all'
    ? allReports
    : allReports.filter(r => r.student_name === filter)

  const summary = studentNames.map(name => {
    const studentReports = allReports.filter(r => r.student_name === name)
    const totalGood = studentReports.reduce((s, r) => s + (r.good || 0), 0)
    const totalBad = studentReports.reduce((s, r) => s + (r.bad || 0), 0)
    return { name, hours: studentReports.length, totalGood, totalBad }
  })

  return (
    <>
      <style>{`
        .teacher-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-sm) 0;
        }
        .teacher-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--color-text);
        }
        .teacher-controls {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }
        .filter-select {
          padding: 6px 12px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          color: var(--color-text);
          font-family: var(--font-sans);
          font-size: 0.85rem;
          min-height: 34px;
        }
        .summary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 10px;
        }
        .summary-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: 12px;
          text-align: center;
        }
        .summary-card__name {
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--color-text);
          margin-bottom: 6px;
        }
        .summary-card__stat {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          display: flex;
          justify-content: center;
          gap: 12px;
        }
        .summary-card__hours {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          margin-top: 4px;
        }
        .refresh-btn {
          font-size: 0.8rem;
          padding: 6px 14px;
          min-height: 34px;
        }
        .logout-btn {
          font-size: 0.8rem;
          padding: 6px 14px;
          min-height: 34px;
          color: var(--color-bad);
          border-color: var(--color-bad);
        }
        .logout-btn:hover { background: var(--color-bad-soft); }
        .loading-msg {
          text-align: center;
          color: var(--color-text-muted);
          padding: var(--space-lg);
        }
      `}</style>

      <div className="page">
        <div className="teacher-header">
          <h1 className="teacher-title">Teacher Dashboard</h1>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn refresh-btn" onClick={load}>Refresh</button>
            <button className="btn logout-btn" onClick={logout}>Logout</button>
          </div>
        </div>

        {loading && !allReports.length ? (
          <div className="loading-msg">Loading reports...</div>
        ) : (
          <>
            {summary.length > 0 && (
              <div className="card">
                <label className="label" style={{ marginBottom: '10px', display: 'block' }}>
                  Student Summary ({studentNames.length} students)
                </label>
                <div className="summary-grid">
                  {summary.map(s => (
                    <div
                      key={s.name}
                      className="summary-card"
                      style={{ cursor: 'pointer' }}
                      onClick={() => setFilter(f => f === s.name ? 'all' : s.name)}
                    >
                      <div className="summary-card__name">{s.name}</div>
                      <div className="summary-card__stat">
                        <span style={{ color: 'var(--color-good)' }}>+{s.totalGood}</span>
                        <span style={{ color: 'var(--color-bad)' }}>-{s.totalBad}</span>
                      </div>
                      <div className="summary-card__hours">{s.hours}/8 hours</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="teacher-controls">
              <label className="label" style={{ margin: 0 }}>Filter:</label>
              <select
                className="filter-select"
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >
                <option value="all">All Students</option>
                {studentNames.map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <ReportTable
              reports={filtered}
              title={filter === 'all' ? 'All Reports' : `${filter}'s Reports`}
              showStudent={filter === 'all'}
            />
          </>
        )}
      </div>
    </>
  )
}
