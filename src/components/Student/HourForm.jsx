import { useState } from 'react'
import useStore from '../../store/useStore'
import { submitReport, fetchReportsForStudent } from '../../lib/supabase'

const HOURS = [1, 2, 3, 4, 5, 6, 7, 8]

export default function HourForm() {
  const studentName = useStore(s => s.studentName)
  const reports = useStore(s => s.reports)
  const setReports = useStore(s => s.setReports)
  const busy = useStore(s => s.busy)
  const setBusy = useStore(s => s.setBusy)

  const [hour, setHour] = useState('')
  const [good, setGood] = useState('')
  const [bad, setBad] = useState('')
  const [explanation, setExplanation] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submittedHours = new Set(reports.map(r => r.hour))

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!hour) { setError('Select an hour'); return }
    if (good === '' || isNaN(Number(good))) { setError('Enter a valid number for Good'); return }
    if (bad === '' || isNaN(Number(bad))) { setError('Enter a valid number for Bad'); return }
    if (!explanation.trim()) { setError('Write an explanation'); return }

    setBusy(true)
    try {
      await submitReport(studentName, Number(hour), Number(good), Number(bad), explanation.trim())
      const updated = await fetchReportsForStudent(studentName)
      setReports(updated)
      setHour('')
      setGood('')
      setBad('')
      setExplanation('')
      setSuccess(`Hour ${hour} submitted!`)
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.message || 'Failed to submit')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <style>{`
        .hour-form { display: flex; flex-direction: column; gap: 14px; }
        .hour-form__title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--color-text);
          margin: 0;
        }
        .hour-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        .hour-btn {
          min-height: 44px;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
          background: var(--color-surface);
          color: var(--color-text);
          font-family: var(--font-mono);
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition);
        }
        .hour-btn:hover { border-color: var(--color-accent); background: var(--color-accent-soft); }
        .hour-btn.selected { background: var(--color-accent); color: white; border-color: var(--color-accent); }
        .hour-btn.done {
          background: var(--color-good-soft);
          border-color: var(--color-good);
          color: var(--color-good);
        }
        .hour-btn.done::after { content: ' ✓'; }
        .field-row { display: flex; gap: 12px; }
        .field-row > div { flex: 1; }
        .success-msg {
          color: var(--color-good);
          font-size: 0.85rem;
          padding: var(--space-sm) var(--space-md);
          background: var(--color-good-soft);
          border-radius: var(--radius-sm);
          text-align: center;
        }
      `}</style>

      <form className="card hour-form" onSubmit={handleSubmit}>
        <h2 className="hour-form__title">Submit Report</h2>

        <div>
          <label className="label">Select Hour</label>
          <div className="hour-grid">
            {HOURS.map(h => {
              const done = submittedHours.has(h)
              const selected = Number(hour) === h
              return (
                <button
                  key={h}
                  type="button"
                  className={`hour-btn${selected ? ' selected' : ''}${done && !selected ? ' done' : ''}`}
                  onClick={() => { setHour(h); setError('') }}
                >
                  {h}
                </button>
              )
            })}
          </div>
        </div>

        <div className="field-row">
          <div>
            <label className="label">Good</label>
            <input
              className="input"
              type="number"
              value={good}
              onChange={e => setGood(e.target.value)}
              placeholder="0"
            />
          </div>
          <div>
            <label className="label">Bad</label>
            <input
              className="input"
              type="number"
              value={bad}
              onChange={e => setBad(e.target.value)}
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label className="label">Explanation</label>
          <textarea
            className="input"
            value={explanation}
            onChange={e => setExplanation(e.target.value)}
            placeholder="Describe what happened this hour..."
          />
        </div>

        {error && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}

        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'Submitting...' : 'Submit Hour Report'}
        </button>
      </form>
    </>
  )
}
