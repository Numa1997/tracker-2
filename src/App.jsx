import useStore from './store/useStore'
import LoginScreen from './components/Auth/LoginScreen'
import StudentView from './components/Student/StudentView'
import TeacherView from './components/Teacher/TeacherView'

export default function App() {
  const screen = useStore(s => s.screen)

  return (
    <div className="app">
      {screen === 'login' && <LoginScreen />}
      {screen === 'student' && <StudentView />}
      {screen === 'teacher' && <TeacherView />}
    </div>
  )
}
