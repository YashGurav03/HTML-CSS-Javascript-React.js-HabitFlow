import { useState, useCallback, useMemo } from 'react'

const STORAGE_KEY = 'habitflow_v1'

const DEFAULT_HABITS = [
  { id: 1, name: 'Morning workout',        streak: 5,  color: 'purple' },
  { id: 2, name: 'Read for 30 mins',       streak: 12, color: 'cyan'   },
  { id: 3, name: 'Drink 8 glasses of water', streak: 3, color: 'amber' },
  { id: 4, name: 'Meditate 10 mins',       streak: 7,  color: 'purple' },
]

const COLORS = ['purple', 'cyan', 'amber', 'red']

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function getWeekKeys() {
  const keys = []
  const today = new Date()
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    keys.push(d.toISOString().slice(0, 10))
  }
  return keys
}

export function useHabits() {
  const [state, setStateRaw] = useState(() => {
    const loaded = loadState()
    if (loaded) return loaded
    return {
      habits: DEFAULT_HABITS,
      history: {},
      nextId: DEFAULT_HABITS.length + 1,
      colorIdx: 0,
    }
  })

  const setState = useCallback((updater) => {
    setStateRaw((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveState(next)
      return next
    })
  }, [])

  const today = todayKey()
  const todayDone = state.history[today] || {}

  const toggleHabit = useCallback((id) => {
    setState((prev) => {
      const dayDone = { ...(prev.history[prev.today] || {}), ...(prev.history[today] || {}) }
      const isDone = !!dayDone[id]
      const newDayDone = { ...dayDone }

      if (isDone) {
        delete newDayDone[id]
      } else {
        newDayDone[id] = true
      }

      // update streak on the habit
      const habits = prev.habits.map((h) => {
        if (h.id !== id) return h
        const streak = isDone ? Math.max(0, h.streak - 1) : h.streak + 1
        return { ...h, streak }
      })

      return {
        ...prev,
        habits,
        history: { ...prev.history, [today]: newDayDone },
      }
    })
  }, [setState, today])

  const addHabit = useCallback((name) => {
    if (!name.trim()) return
    setState((prev) => {
      const color = COLORS[prev.colorIdx % COLORS.length]
      return {
        ...prev,
        habits: [...prev.habits, { id: prev.nextId, name: name.trim(), streak: 0, color }],
        nextId: prev.nextId + 1,
        colorIdx: prev.colorIdx + 1,
      }
    })
  }, [setState])

  const deleteHabit = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id),
    }))
  }, [setState])

  const weekData = useMemo(() => {
    const keys = getWeekKeys()
    const total = state.habits.length || 1
    return keys.map((key) => {
      const dayDone = state.history[key] || {}
      const count = Object.keys(dayDone).length
      const pct = Math.round((count / total) * 100)
      const date = new Date(key + 'T00:00:00')
      return {
        key,
        label: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][date.getDay()],
        pct,
        count,
        isToday: key === today,
      }
    })
  }, [state.habits.length, state.history, today])

  const stats = useMemo(() => {
    const total = state.habits.length
    const doneCount = state.habits.filter((h) => todayDone[h.id]).length
    const pct = total ? Math.round((doneCount / total) * 100) : 0
    const bestStreak = state.habits.reduce((m, h) => Math.max(m, h.streak || 0), 0)
    return { total, doneCount, pct, bestStreak }
  }, [state.habits, todayDone])

  return {
    habits: state.habits,
    todayDone,
    weekData,
    stats,
    toggleHabit,
    addHabit,
    deleteHabit,
  }
}
