import { useState, useEffect } from 'react'

const STORAGE_KEY = 'pomodoro-stats'

function loadStats() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      return JSON.parse(data)
    }
  } catch (e) {
    // ignore
  }
  return { total: 0, today: 0, todayDate: new Date().toDateString() }
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
}

export function useStats() {
  const [stats, setStats] = useState(loadStats)

  // Reset today count if date changed
  useEffect(() => {
    const today = new Date().toDateString()
    if (stats.todayDate !== today) {
      setStats((prev) => ({ ...prev, today: 0, todayDate: today }))
    }
  }, [])

  useEffect(() => {
    saveStats(stats)
  }, [stats])

  const addPomodoro = () => {
    setStats((prev) => ({
      ...prev,
      total: prev.total + 1,
      today: prev.today + 1,
    }))
  }

  return { stats, addPomodoro }
}
