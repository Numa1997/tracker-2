import { useEffect } from 'react'
import useStore from '../../store/useStore'
import { fetchReportsForStudent } from '../../lib/supabase'
import HourForm from './HourForm'
import ReportTable from '../Shared/ReportTable'

export default function StudentView() {
  const studentName = useStore(s => s.studentName)
  const reports = useStore(s => s.reports)
  const setReports = useStore(s => s.setReports)
  const logout = useStore(s => s.logout)

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const data = await fetchReportsForStudent(studentName)
        if (active) setReports(data)
      } catch (err) {
        console.error('Failed to load reports:', err)
      }
    }
    load()
    return () => { active = false }
  }, [studentName, setReports])

  return (
    <>
      <style>{`
        .student-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-sm) 0;
        }
        .student-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--color-text);
        }
        .student-name span {
          color: var(--color-accent);
        }
        .logout-btn {
          font-size: 0.8rem;
          padding: 6px 14px;
          min-height: 34px;
          color: var(--color-bad);
          border-color: var(--color-bad);
        }
        .logout-btn:hover { background: var(--color-bad-soft); }
        .progress-bar {
          display: flex;
          gap: 4px;
          padding: var(--space-sm) 0;
        }
        .progress-pip {
          flex: 1;
          height: 6px;
          border-radius: 3px;
          background: var(--color-border);
          transition: background var(--transition);
        }
        .progress-pip.done { background: var(--color-good); }
      `}</style>

      <div className="page">
        <div className="student-header">
          <div className="student-name">Hello, <span>{studentName}</span></div>
          <button className="btn logout-btn" onClick={logout}>Logout</button>
        </div>

        <div className="progress-bar">
          {[1,2,3,4,5,6,7,8].map(h => (
            <div
              key={h}
              className={`progress-pip${reports.some(r => r.hour === h) ? ' done' : ''}`}
              title={`Hour ${h}`}
            />
          ))}
        </div>

        <HourForm />
        <ReportTable reports={reports} title={`${studentName}'s Reports`} />
      </div>
    </>
  )
}
