import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { subjects } from '../data/curriculum'

const KEY = 'dslib.v3'
const STORAGE_VERSION = 2

export const defaultProfile = {
  name: 'Ravella Sushmitha',
  roll: '24102A030104',
  program: 'B.Tech — Data Science',
  dept: 'Computer Science & Engineering (Data Science)',
  section: '2',
  semester: '6',
  faculty: 'S. Bosubabu, Assistant Professor',
  university: 'Mohan Babu University',
  phone: '',
  year: 'Third year',
  photo: '',
  email: '24102a030104@mbu.ac.in',
  linkedin: '',
  instagram: '',
  github: 'https://github.com/ravellasusmitha22-tech',
  bio: 'Second-year Data Science undergraduate building a public record of the work — modules, lab notebooks, and the projects that connect them to a job.',
}

const initialState = {
  version: STORAGE_VERSION,
  profile: defaultProfile,
  theme: null,
  done: {},
  notes: {},
  targetRole: null,
  solved: [],
  learned: [],
}

function readInitial() {
  let stored = {}
  try {
    stored = JSON.parse(localStorage.getItem(KEY) || '{}') || {}
  } catch {
    stored = {}
  }
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  const versionChanged = stored.version !== STORAGE_VERSION
  return {
    ...initialState,
    ...stored,
    version: STORAGE_VERSION,
    // Identity details ship with the code; saved progress and notes survive updates.
    profile: versionChanged ? { ...defaultProfile } : { ...defaultProfile, ...(stored.profile || {}) },
    theme: stored.theme || (prefersDark ? 'dark' : 'light'),
  }
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(readInitial)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage full or blocked — the session still works in memory */
    }
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark')
  }, [state.theme])

  const toggleTheme = useCallback(() => {
    setState((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))
  }, [])

  const toggleDone = useCallback((key) => {
    setState((s) => {
      const done = { ...s.done }
      if (done[key]) delete done[key]
      else done[key] = true
      return { ...s, done }
    })
  }, [])

  const setNote = useCallback((key, text) => {
    setState((s) => ({ ...s, notes: { ...s.notes, [key]: text } }))
  }, [])

  const updateProfile = useCallback((patch) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }))
  }, [])

  const setTargetRole = useCallback((role) => {
    setState((s) => ({ ...s, targetRole: s.targetRole === role ? null : role }))
  }, [])

  const toggleSolved = useCallback((id) => {
    setState((s) => ({
      ...s,
      solved: s.solved.includes(id) ? s.solved.filter((x) => x !== id) : [...s.solved, id],
    }))
  }, [])

  const toggleLearned = useCallback((id) => {
    setState((s) => ({
      ...s,
      learned: s.learned.includes(id) ? s.learned.filter((x) => x !== id) : [...s.learned, id],
    }))
  }, [])

  const reset = useCallback(() => {
    setState((s) => ({ ...initialState, profile: s.profile, theme: s.theme }))
  }, [])

  const derived = useMemo(() => {
    const isDone = (key) => Boolean(state.done[key])

    const subjectProgress = (subject) => {
      const moduleDone = subject.modules.filter((m) => isDone(m.id)).length
      const labDone = subject.labs.filter((l) => isDone(l.id)).length
      const total = subject.modules.length + subject.labs.length
      const done = moduleDone + labDone
      return {
        moduleDone,
        labDone,
        done,
        total,
        pct: total ? Math.round((done / total) * 100) : 0,
        modulePct: Math.round((moduleDone / subject.modules.length) * 100),
        labPct: Math.round((labDone / subject.labs.length) * 100),
      }
    }

    const overall = (() => {
      const totals = subjects.map((s) => subjectProgress(s))
      const done = totals.reduce((n, t) => n + t.done, 0)
      const total = totals.reduce((n, t) => n + t.total, 0)
      return total ? Math.round((done / total) * 100) : 0
    })()

    return { isDone, subjectProgress, overall }
  }, [state.done])

  const value = {
    ...state,
    ...derived,
    toggleTheme,
    toggleDone,
    setNote,
    updateProfile,
    setTargetRole,
    toggleSolved,
    toggleLearned,
    reset,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
