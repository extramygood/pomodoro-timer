import { useState, useEffect, useCallback, useRef } from 'react'

const MODES = {
  work: { label: '工作', color: '#e74c3c' },
  shortBreak: { label: '短休息', color: '#2ecc71' },
  longBreak: { label: '长休息', color: '#3498db' },
}

const DEFAULTS = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
}

export function useTimer(settings, onComplete) {
  const [mode, setMode] = useState('work')
  const [timeLeft, setTimeLeft] = useState(settings.work * 60 || DEFAULTS.work)
  const [status, setStatus] = useState('idle')
  const [pomodoroCount, setPomodoroCount] = useState(0)
  const intervalRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const getDuration = useCallback(
    (m) => (settings[m] || DEFAULTS[m]) * 60,
    [settings]
  )

  const start = useCallback(() => {
    setStatus('running')
  }, [])

  const pause = useCallback(() => {
    clearInterval(intervalRef.current)
    setStatus('paused')
  }, [])

  const reset = useCallback(() => {
    clearInterval(intervalRef.current)
    setStatus('idle')
    setTimeLeft(getDuration(mode))
  }, [mode, getDuration])

  const skip = useCallback(() => {
    clearInterval(intervalRef.current)
    setStatus('idle')

    if (mode === 'work') {
      const newCount = pomodoroCount + 1
      setPomodoroCount(newCount)
      if (newCount % 4 === 0) {
        setMode('longBreak')
        setTimeLeft(getDuration('longBreak'))
      } else {
        setMode('shortBreak')
        setTimeLeft(getDuration('shortBreak'))
      }
    } else {
      setMode('work')
      setTimeLeft(getDuration('work'))
    }
  }, [mode, pomodoroCount, getDuration])

  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setStatus('idle')
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [status])

  // Handle timer completion and mode transition
  useEffect(() => {
    if (timeLeft === 0 && status === 'idle') {
      const completedMode = mode
      onCompleteRef.current?.(completedMode)

      if (completedMode === 'work') {
        const newCount = pomodoroCount + 1
        setPomodoroCount(newCount)
        if (newCount % 4 === 0) {
          setMode('longBreak')
          setTimeLeft(getDuration('longBreak'))
        } else {
          setMode('shortBreak')
          setTimeLeft(getDuration('shortBreak'))
        }
      } else {
        setMode('work')
        setTimeLeft(getDuration('work'))
      }
    }
  }, [timeLeft, status, mode, pomodoroCount, getDuration])

  // Reset timeLeft when settings change and timer is idle
  useEffect(() => {
    if (status === 'idle') {
      setTimeLeft(getDuration(mode))
    }
  }, [settings, mode, status, getDuration])

  const progress = 1 - timeLeft / getDuration(mode)

  return {
    mode,
    timeLeft,
    status,
    pomodoroCount,
    progress,
    modeInfo: MODES[mode],
    start,
    pause,
    reset,
    skip,
  }
}
