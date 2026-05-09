import './Settings.css'

export default function Settings({ settings, onChange, onClose }) {
  const handleChange = (key, value) => {
    const num = parseInt(value, 10)
    if (!isNaN(num) && num > 0 && num <= 120) {
      onChange({ ...settings, [key]: num })
    }
  }

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <h3>设置</h3>
        <div className="setting-item">
          <label>工作时长（分钟）</label>
          <input
            type="number"
            min="1"
            max="120"
            value={settings.work}
            onChange={(e) => handleChange('work', e.target.value)}
          />
        </div>
        <div className="setting-item">
          <label>短休息（分钟）</label>
          <input
            type="number"
            min="1"
            max="30"
            value={settings.shortBreak}
            onChange={(e) => handleChange('shortBreak', e.target.value)}
          />
        </div>
        <div className="setting-item">
          <label>长休息（分钟）</label>
          <input
            type="number"
            min="1"
            max="60"
            value={settings.longBreak}
            onChange={(e) => handleChange('longBreak', e.target.value)}
          />
        </div>
        <button className="settings-close" onClick={onClose}>
          完成
        </button>
      </div>
    </div>
  )
}
