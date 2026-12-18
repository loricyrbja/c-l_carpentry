import { useEffect, useState } from 'react'
import { CONFIG, HERO_SLIDES } from '../config.js'
import { prefersReducedMotion } from '../hooks.jsx'

const WORDS = 'Carpentry made to fit your home, down to the last millimetre.'.split(' ')

/* Dovetail drawing, no longer used on the page. Kept in case you want it back:
   swap <figure className="hero-photo"> below for <figure className="joint-panel"> with <Joint />. */
// eslint-disable-next-line no-unused-vars
function Joint() {
  const joint = 'V128 L250,120 V160 L200,152 V188 L250,180 V220 L200,212 V248 L250,240 V280 L200,272 V300'
  return (
    <svg className="joint" viewBox="0 0 440 400" role="img" aria-label="Two boards sliding together into a dovetail joint">
      <g className="slide-a">
        <path className="o" pathLength="1" d={`M40,100 H200 ${joint} H40 Z`} fill="#A67C52" stroke="#171717" strokeWidth="2" />
        <path className="grain" d="M60,130 H180 M60,160 H170 M60,190 H180 M60,220 H165 M60,250 H180 M60,280 H170" stroke="#171717" strokeOpacity=".28" strokeWidth="1" fill="none" />
      </g>
      <g className="slide-b">
        <path className="o b" pathLength="1" d={`M400,100 H200 ${joint} H400 Z`} fill="#8B8B82" stroke="#171717" strokeWidth="2" />
        <path className="grain" d="M270,130 H380 M280,160 H390 M270,190 H380 M280,220 H390 M270,250 H380 M280,280 H390" stroke="#171717" strokeOpacity=".28" strokeWidth="1" fill="none" />
      </g>
      <g stroke="#171717" strokeWidth="1" fill="none" opacity=".5" className="dims">
        <path d="M40,330 H400" /><path d="M40,322 V338" /><path d="M400,322 V338" />
      </g>
      <g fontFamily="Montserrat, system-ui, sans-serif" fontSize="13" fill="#171717" opacity=".75" className="dims">
        <text x="120" y="70" textAnchor="middle">Oak tails</text>
        <text x="320" y="70" textAnchor="middle">Painted pins</text>
      </g>
    </svg>
  )
}

export default function Hero() {
  const [n, setN] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const t = setInterval(() => {
      if (!document.hidden) setN((x) => (x + 1) % HERO_SLIDES.length)
    }, 5500)
    return () => clearInterval(t)
  }, [paused])

  return (
    <div className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero-bg" aria-hidden="true">
        {HERO_SLIDES.map((s, i) => (
          <img
            key={i}
            className={i === n ? 'on' : ''}
            src={s.img}
            alt=""
            style={{ objectPosition: s.pos }}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchpriority={i === 0 ? 'high' : undefined}
          />
        ))}
        <div className="hero-shade" />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-text">
          <h1 aria-label={WORDS.join(' ')}>
            {WORDS.map((w, i) => (
              <span className="w" key={i} aria-hidden="true">
                <span style={{ '--i': i }}>{w}&nbsp;</span>
              </span>
            ))}
          </h1>
          <p className="lede fade-up" style={{ '--d': '700ms' }}>
            Commercial carpentry, new builds, loft conversions, refurbishments and extensions across {CONFIG.area}. One team, from first drawing to handover.
          </p>
          <div className="cta fade-up" style={{ '--d': '850ms' }}>
            <a className="btn" href="#contact">Enquire now</a>
            <a className="textlink" href="#work">See our work</a>
          </div>
          <ul className="trust fade-up" style={{ '--d': '1000ms' }}>
            <li><b>{CONFIG.years}+</b> years</li>
            <li>Free site visit</li>
            <li>Fully insured</li>
          </ul>
        </div>
      </div>
      <div className="hero-ctrl wrap">
        <span className="hero-label" aria-live="off">{HERO_SLIDES[n].label}</span>
        <div className="dots" role="group" aria-label="Choose a photo">
          {HERO_SLIDES.map((s, i) => (
            <button key={i} type="button" className={i === n ? 'on' : ''} aria-label={`Show photo ${i + 1}: ${s.label}`} aria-current={i === n} onClick={() => setN(i)} />
          ))}
        </div>
      </div>
    </div>
  )
}
