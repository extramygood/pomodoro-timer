import { useState, useEffect, useCallback } from 'react'
import Timer from './components/Timer'
import Controls from './components/Controls'
import Settings from './components/Settings'
import Stats from './components/Stats'
import { useTimer } from './utils/useTimer'
import { useStats } from './utils/useStats'
import { playNotificationSound } from './utils/sound'

const DEFAULT_SETTINGS = {
  work: 25,
  shortBreak: 5,
  longBreak: 15,
}

export default function App() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('pomodoro-settings')
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS
    } catch {
      return DEFAULT_SETTINGS
    }
  })
  const [showSettings, setShowSettings] = useState(false)
  const { stats, addPomodoro } = useStats()

  const handleTimerComplete = useCallback(
    (completedMode) => {
      playNotificationSound()
      if (completedMode === 'work') {
        addPomodoro()
      }
    },
    [addPomodoro]
  )

  const timer = useTimer(settings, handleTimerComplete)

  useEffect(() => {
    localStorage.setItem('pomodoro-settings', JSON.stringify(settings))
  }, [settings])

  return (
    <div className="app">
      <div className="titlebar">
        <span className="title">番茄钟</span>
      </div>
      <div className="content">
        <Timer
          timeLeft={timer.timeLeft}
          progress={timer.progress}
          mode={timer.mode}
          modeInfo={timer.modeInfo}
        />
        <Controls
          status={timer.status}
          onStart={timer.start}
          onPause={timer.pause}
          onReset={timer.reset}
          onSkip={timer.skip}
        />
        <Stats stats={stats} />
        <button
          className="settings-btn"
          onClick={() => setShowSettings(!showSettings)}
        >
          设置
        </button>
        {showSettings && (
          <Settings
            settings={settings}
            onChange={setSettings}
            onClose={() => setShowSettings(false)}
          />
        )}
      </div>
    </div>
  )
}
