import { useRef, useCallback } from 'react'
import html2canvas from 'html2canvas'

export default function ReportTable({ reports, title, showStudent = false }) {
  const tableRef = useRef(null)

  const handleDownload = useCallback(async () => {
    if (!tableRef.current) return
    try {
      const canvas = await html2canvas(tableRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
      })
      const link = document.createElement('a')
      link.download = `${title.replace(/\s+/g, '_')}_report.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (err) {
      console.error('Download failed:', err)
    }
  }, [title])

  if (!reports.length) {
    return (
      <div className="card" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
        No reports submitted yet.
      </div>
    )
  }

  return (
    <>
      <style>{`
        .report-section { display: flex; flex-direction: column; gap: 12px; }
        .report-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .report-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--color-text);
          margin: 0;
        }
        .report-table-wrap {
          overflow-x: auto;
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
        }
        .report-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
        }
        .report-table th {
          background: var(--color-accent);
          color: white;
          padding: 10px 12px;
          text-align: left;
          font-weight: 600;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }
        .report-table td {
          padding: 8px 12px;
          border-bottom: 1px solid var(--color-border);
          vertical-align: top;
        }
        .report-table tr:last-child td { border-bottom: none; }
        .report-table tr:nth-child(even) td { background: rgba(0,0,0,0.02); }
        .cell-good { color: var(--color-good); font-weight: 600; font-family: var(--font-mono); }
        .cell-bad { color: var(--color-bad); font-weight: 600; font-family: var(--font-mono); }
        .cell-hour { font-family: var(--font-mono); font-weight: 700; text-align: center; }
        .cell-explanation {
          max-width: 200px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          line-height: 1.4;
        }
        .cell-student { font-weight: 600; }
        .dl-btn {
          font-size: 0.8rem;
          padding: 6px 14px;
          min-height: 34px;
        }
      `}</style>

      <div className="card report-section">
        <div className="report-header">
          <h2 className="report-title">{title}</h2>
          <button className="btn dl-btn" onClick={handleDownload}>
            Download PNG
          </button>
        </div>

        <div className="report-table-wrap" ref={tableRef}>
          <table className="report-table">
            <thead>
              <tr>
                {showStudent && <th>Student</th>}
                <th>Hour</th>
                <th>Good</th>
                <th>Bad</th>
                <th>Explanation</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  {showStudent && <td className="cell-student">{r.student_name}</td>}
                  <td className="cell-hour">{r.hour}</td>
                  <td className="cell-good">{r.good}</td>
                  <td className="cell-bad">{r.bad}</td>
                  <td className="cell-explanation">{r.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
