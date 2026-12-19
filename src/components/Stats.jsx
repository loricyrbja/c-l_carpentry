import { CONFIG, SERVICES } from '../config.js'
import { CountUp } from '../hooks.jsx'

export default function Stats() {
  const items = [
    { to: CONFIG.years, suffix: '+', label: 'years of experience' },
    { to: CONFIG.projects, suffix: '+', label: 'projects completed' },
    { to: SERVICES.length, label: 'services under one roof' },
    { to: CONFIG.rating, decimals: 1, label: `from ${CONFIG.reviewCount} Google reviews` },
  ]
  return (
    <div className="stats">
      <div className="wrap stats-grid">
        {items.map((s) => (
          <div className="stat" key={s.label}>
            <b><CountUp to={s.to} decimals={s.decimals || 0} suffix={s.suffix || ''} /></b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
