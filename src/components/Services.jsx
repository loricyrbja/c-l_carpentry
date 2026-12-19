import { SERVICES } from '../config.js'
import { Reveal } from '../hooks.jsx'

export default function Services({ onPick }) {
  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">01 / Services</p>
            <Reveal as="h2">What we build</Reveal>
          </div>
          <Reveal as="p" className="lede" delay={100}>
            Larger works, designed around your building and built by our own team.
          </Reveal>
        </div>
        <div className="svc-cards">
          {SERVICES.map((s, i) => (
            <Reveal as="article" key={s.name} className={`svc-card ${i === 0 ? 'lead' : ''}`} delay={(i % 3) * 80}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <ul>
                {s.items.slice(0, 3).map((it) => <li key={it}>{it}</li>)}
              </ul>
              <a className="more" href="#contact" onClick={() => onPick(s.name)}>Enquire about this <i aria-hidden="true">&rarr;</i></a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
