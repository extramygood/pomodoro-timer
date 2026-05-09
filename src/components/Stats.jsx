import './Stats.css'

export default function Stats({ stats }) {
  return (
    <div className="stats">
      <div className="stat-item">
        <span className="stat-value">{stats.today}</span>
        <span className="stat-label">今日番茄</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value">{stats.total}</span>
        <span className="stat-label">总计番茄</span>
      </div>
    </div>
  )
}
