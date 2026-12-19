import { useState } from 'react'
import { FAQ } from '../config.js'
import { Reveal } from '../hooks.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq">
      <div className="wrap faq-grid">
        <div>
          <p className="eyebrow">05 / Questions</p>
          <Reveal as="h2">Questions we hear most</Reveal>
          <Reveal as="p" className="lede" delay={100} style={{ marginTop: 18 }}>
            Not here? Call or message us and we will answer.
          </Reveal>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} className={`faq ${isOpen ? 'is-open' : ''}`} delay={Math.min(i, 5) * 50}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{f.q}</span>
                    <span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className={`svc-panel ${isOpen ? 'open' : ''}`} id={`faq-${i}`} role="region" aria-label={f.q}>
                  <div><p className="faq-a">{f.a}</p></div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
