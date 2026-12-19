import { useMemo, useState } from 'react'
import { BOOKING } from '../config.js'

const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

export default function Calendar({ value, onChange }) {
  const today = useMemo(() => startOfDay(new Date()), [])
  const first = addDays(today, BOOKING.minNoticeDays)
  const last = addDays(today, BOOKING.horizonDays)
  const [shown, setShown] = useState(new Date(first.getFullYear(), first.getMonth(), 1))

  const year = shown.getFullYear()
  const month = shown.getMonth()
  const lead = (new Date(year, month, 1).getDay() + 6) % 7
  const total = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: lead + total }, (_, i) => (i < lead ? null : new Date(year, month, i - lead + 1)))

  const open = (d) => d >= first && d <= last && BOOKING.openDays.includes(d.getDay()) && !BOOKING.closedDates.includes(keyOf(d))
  const canPrev = new Date(year, month, 1) > new Date(first.getFullYear(), first.getMonth(), 1)
  const canNext = new Date(year, month + 1, 1) <= last
  const label = shown.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

  return (
    <div className="cal" role="group" aria-label="Choose a day">
      <div className="cal-head">
        <button type="button" className="cal-nav" aria-label="Previous month" disabled={!canPrev} onClick={() => setShown(new Date(year, month - 1, 1))}>&lsaquo;</button>
        <strong aria-live="polite">{label}</strong>
        <button type="button" className="cal-nav" aria-label="Next month" disabled={!canNext} onClick={() => setShown(new Date(year, month + 1, 1))}>&rsaquo;</button>
      </div>
      <div className="cal-grid" role="grid">
        {DOW.map((d) => <span key={d} className="cal-dow" role="columnheader">{d}</span>)}
        {cells.map((d, i) =>
          d ? (
            <button
              type="button"
              key={i}
              className={'cal-day' + (keyOf(d) === keyOf(today) ? ' today' : '')}
              disabled={!open(d)}
              aria-pressed={!!value && keyOf(value) === keyOf(d)}
              aria-label={d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
              onClick={() => onChange(d)}
            >{d.getDate()}</button>
          ) : <span key={i} />
        )}
      </div>
    </div>
  )
}
