import { SERVICES } from '../config.js'

export default function Marquee() {
  const names = SERVICES.map((s) => s.name)
  const row = (hidden) => (
    <ul className="mq-row" aria-hidden={hidden || undefined}>
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  )
  return (
    <div className="marquee" aria-label="Services we offer">
      <div className="mq-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
