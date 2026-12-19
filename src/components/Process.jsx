import { STEPS } from '../config.js'
import { Reveal } from '../hooks.jsx'

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="eyebrow">03 / How we work</p><Reveal as="h2">From first visit to handover</Reveal></div>
          <Reveal as="p" className="lede" delay={100}>
            You know what happens next at every stage, and who to call.
          </Reveal>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 130}>
              <span className="num">{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
