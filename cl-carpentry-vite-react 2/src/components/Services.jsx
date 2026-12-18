import { useState } from 'react'
import { SERVICES } from '../config.js'
import { Reveal } from '../hooks.jsx'

export default function Services({ onPick }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="h2">What we build</Reveal>
          <Reveal as="p" className="lede" delay={100}>
            Every piece is designed to the room and fitted by our own team. Open a service to see what it includes.
          </Reveal>
        </div>
        <div className="svc-list">
          {SERVICES.map((s, i) => {
            const isOpen = open === i
            return (
              <Reveal key={s.name} className={`svc ${isOpen ? 'is-open' : ''}`} delay={Math.min(i, 5) * 60}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`svc-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="t">
                      {s.name}
                      <small>{s.short}</small>
                    </span>
                    <span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className={`svc-panel ${isOpen ? 'open' : ''}`} id={`svc-${i}`} role="region" aria-label={s.name}>
                  <div>
                    <div className="svc-body">
                      <ul>
                        {s.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                      <div>
                        <a className="btn ghost" href="#contact" onClick={() => onPick(s.name)}>
                          Enquire about this
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
