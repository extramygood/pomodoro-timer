import './Timer.css'

export default function Timer({ timeLeft, progress, mode, modeInfo }) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const radius = 110
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress)

  return (
    <div className="timer-container">
      <svg className="timer-svg" viewBox="0 0 260 260">
        <circle
          className="timer-bg"
          cx="130"
          cy="130"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="8"
        />
        <circle
          className="timer-progress"
          cx="130"
          cy="130"
          r={radius}
          fill="none"
          stroke={modeInfo.color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 130 130)"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="timer-display">
        <div className="timer-time" style={{ color: modeInfo.color }}>
          {display}
        </div>
        <div className="timer-label">{modeInfo.label}</div>
      </div>
    </div>
  )
}
