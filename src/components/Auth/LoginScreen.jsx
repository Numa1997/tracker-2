import { useState } from 'react'
import useStore from '../../store/useStore'
import { TEACHER_PASS } from '../../lib/supabase'

export default function LoginScreen() {
  const setScreen = useStore(s => s.setScreen)
  const setRole = useStore(s => s.setRole)
  const setStudentName = useStore(s => s.setStudentName)

  const [mode, setMode] = useState('pick') // 'pick' | 'student' | 'teacher'
  const [name, setName] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')

  function handleStudentLogin(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) { setError('Enter your name'); return }
    if (trimmed.length < 2) { setError('Name must be at least 2 characters'); return }
    setStudentName(trimmed)
    setRole('student')
    setScreen('student')
  }

  function handleTeacherLogin(e) {
    e.preventDefault()
    if (pass !== TEACHER_PASS) { setError('Wrong password'); return }
    setRole('teacher')
    setScreen('teacher')
  }

  return (
    <>
      <style>{`
        .login-page {
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg);
          padding: var(--space-lg);
        }
        .login-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 40px 32px;
          width: 340px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          box-shadow: var(--shadow-md);
        }
        .login-title {
          font-size: 1.4rem;
          font-weight: 700;
          text-align: center;
          color: var(--color-text);
        }
        .login-subtitle {
          font-size: 0.85rem;
          color: var(--color-text-muted);
          text-align: center;
          margin-top: -16px;
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .login-pick {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .login-pick .btn { width: 100%; min-height: 56px; font-size: 1rem; }
        .login-back {
          background: none;
          border: none;
          color: var(--color-accent);
          cursor: pointer;
          font-size: 0.85rem;
          padding: 0;
          text-align: center;
        }
        .login-back:hover { text-decoration: underline; }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          <h1 className="login-title">Student Reports</h1>

          {mode === 'pick' && (
            <>
              <p className="login-subtitle">Select your role</p>
              <div className="login-pick">
                <button className="btn btn-primary" onClick={() => setMode('student')}>
                  I'm a Student
                </button>
                <button className="btn" onClick={() => setMode('teacher')}>
                  I'm the Teacher
                </button>
              </div>
            </>
          )}

          {mode === 'student' && (
            <form className="login-form" onSubmit={handleStudentLogin}>
              <div>
                <label className="label">Your Name</label>
                <input
                  className="input"
                  type="text"
                  value={name}
                  onChange={e => { setName(e.target.value); setError('') }}
                  placeholder="Enter your full name"
                  autoFocus
                />
              </div>
              {error && <div className="error-msg">{error}</div>}
              <button className="btn btn-primary" type="submit">Enter</button>
              <button type="button" className="login-back" onClick={() => { setMode('pick'); setError('') }}>
                Back
              </button>
            </form>
          )}

          {mode === 'teacher' && (
            <form className="login-form" onSubmit={handleTeacherLogin}>
              <div>
                <label className="label">Teacher Password</label>
                <input
                  className="input"
                  type="password"
                  value={pass}
                  onChange={e => { setPass(e.target.value); setError('') }}
                  placeholder="Enter password"
                  autoFocus
                />
              </div>
              {error && <div className="error-msg">{error}</div>}
              <button className="btn btn-primary" type="submit">Enter</button>
              <button type="button" className="login-back" onClick={() => { setMode('pick'); setError('') }}>
                Back
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
