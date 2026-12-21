import { useState } from 'react'
import { BOOKING, CONFIG } from '../config.js'
import { Reveal } from '../hooks.jsx'
import Calendar, { keyOf } from './Calendar.jsx'
import CalendlyEmbed from './CalendlyEmbed.jsx'

const fmt = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
const STEPS = [
  ['We come to you', 'A carpenter visits the site, measures up and listens to what you want.'],
  ['You get a clear quote', 'Written scope, timings and price after the visit. No pressure.'],
  ['It is free', 'No charge and no obligation for the design visit.'],
]

export default function Visit() {
  const [date, setDate] = useState(null)
  const [slot, setSlot] = useState(-1)
  const SLOTS = BOOKING.slots
  const label = date && slot >= 0 ? `Free site visit: ${fmt(date)}, ${SLOTS[slot][0].toLowerCase()} (${SLOTS[slot][1]}).` : ''

  const mail = label
    ? `mailto:${CONFIG.email}?subject=${encodeURIComponent('Free site visit request')}&body=${encodeURIComponent(`Hello, I would like to book a free site visit.\n\n${label}\n\nName:\nPhone:\nPostcode:\nWhat I need:\n`)}`
    : ''

  return (
    <section id="visit" className="visit">
      <div className="wrap">
        <div className="visit-grid">
          <div className="visit-intro">
            <Reveal as="h2">Book a free site visit</Reveal>
            <Reveal as="p" className="lede" delay={100}>Pick a day that suits you. We will confirm by phone or email.</Reveal>
            <Reveal>
              <ol className="visit-steps">
                {STEPS.map(([h, p], i) => (
                  <li key={h}><span>{i + 1}</span><div><h3>{h}</h3><p>{p}</p></div></li>
                ))}
              </ol>
            </Reveal>
          </div>
          <Reveal className="visit-card" delay={100}>
            {BOOKING.calendlyUrl ? (
              <CalendlyEmbed url={BOOKING.calendlyUrl} />
            ) : (
              <>
                <fieldset className="chipset">
                  <legend>1. Pick a day</legend>
                  <Calendar value={date} onChange={(d) => { setDate(d); setSlot(-1) }} />
                </fieldset>
                <fieldset className="chipset" disabled={!date}>
                  <legend>2. Pick a time</legend>
                  <div className="slots">
                    {SLOTS.map(([a, b], k) => (
                      <button type="button" key={a} className="chip slot" aria-pressed={slot === k} onClick={() => setSlot(slot === k ? -1 : k)}><b>{a}</b><span>{b}</span></button>
                    ))}
                  </div>
                </fieldset>
                <p className="pl-sum" aria-live="polite">{label || 'Choose a day and a time.'}</p>
                {label
                  ? <a className="btn" href={mail}>Request this visit by email</a>
                  : <button type="button" className="btn" disabled>{date ? 'Choose a time' : 'Choose a day'}</button>}
                <p className="pl-fine">Days and times are samples until C&amp;L confirms the real diary.</p>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
