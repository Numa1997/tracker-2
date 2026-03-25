import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPA_URL,
  import.meta.env.VITE_SUPA_KEY
)

export const TEACHER_PASS = import.meta.env.VITE_TEACHER_PASS || 'teach2026'

export async function fetchReportsForStudent(studentName) {
  const { data, error } = await supabase
    .from('student_reports')
    .select('*')
    .eq('student_name', studentName)
    .order('hour', { ascending: true })
  if (error) throw error
  return data || []
}

export async function fetchAllReports() {
  const { data, error } = await supabase
    .from('student_reports')
    .select('*')
    .order('student_name', { ascending: true })
    .order('hour', { ascending: true })
  if (error) throw error
  return data || []
}

export async function submitReport(studentName, hour, good, bad, explanation) {
  const { error } = await supabase
    .from('student_reports')
    .upsert(
      { student_name: studentName, hour, good, bad, explanation },
      { onConflict: 'student_name,hour' }
    )
  if (error) throw error
}

export async function fetchStudentNames() {
  const { data, error } = await supabase
    .from('student_reports')
    .select('student_name')
  if (error) throw error
  const unique = [...new Set((data || []).map(r => r.student_name))]
  unique.sort()
  return unique
}
