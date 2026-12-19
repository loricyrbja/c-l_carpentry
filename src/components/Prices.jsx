import { PRICING } from '../config.js'
import { Reveal } from '../hooks.jsx'

export default function Prices() {
  return (
    <section id="prices">
      <div className="wrap">
        <div className="price-card">
          <Reveal>
            <p className="eyebrow">04 / Prices</p>
            <h2>Prices</h2>
            <h3 className="price-title">{PRICING.title}</h3>
            <p className="lede">{PRICING.text}</p>
            {PRICING.from && <p className="price-from">{PRICING.from}</p>}
          </Reveal>
          <Reveal delay={120}>
            <p className="price-label">What the price depends on</p>
            <ul className="chips">
              {PRICING.factors.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p style={{ marginTop: 28 }}><a className="btn" href="#contact">Enquire now</a></p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
