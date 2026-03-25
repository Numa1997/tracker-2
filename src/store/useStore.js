import { create } from 'zustand'

const useStore = create((set) => ({
  screen: 'login',        // 'login' | 'student' | 'teacher'
  role: 'none',           // 'none' | 'student' | 'teacher'
  studentName: null,
  reports: [],
  allReports: [],
  studentNames: [],
  busy: false,
  error: null,

  setScreen: (screen) => set({ screen }),
  setRole: (role) => set({ role }),
  setStudentName: (studentName) => set({ studentName }),
  setReports: (reports) => set({ reports }),
  setAllReports: (allReports) => set({ allReports }),
  setStudentNames: (studentNames) => set({ studentNames }),
  setBusy: (busy) => set({ busy }),
  setError: (error) => set({ error }),

  logout: () => set({
    screen: 'login',
    role: 'none',
    studentName: null,
    reports: [],
    allReports: [],
    error: null,
  }),
}))

export default useStore
