import { useEffect, useState } from 'react'
import { CONFIG, HERO_SLIDES, SERVICES } from '../config.js'
import { prefersReducedMotion, CountUp } from '../hooks.jsx'

const WORDS = 'Carpentry made to fit your home, down to the last millimetre.'.split(' ')
const EMPHASIS = 2 // the last two words are set in italic timber

export default function Hero() {
  const [n, setN] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = (n + 1) % HERO_SLIDES.length

  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const t = setInterval(() => {
      if (!document.hidden) setN((x) => (x + 1) % HERO_SLIDES.length)
    }, 6000)
    return () => clearInterval(t)
  }, [paused])

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-frame">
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

        <div className="hero-top fade-up">
          <p className="pill glass">Carpentry in {CONFIG.base} and across London</p>
          <p className="hero-cap glass" aria-live="off">{HERO_SLIDES[n].label}</p>
        </div>

        <div className="hero-main">
          <div className="hero-text">
            <h1 aria-label={WORDS.join(' ')}>
              {WORDS.map((w, i) => (
                <span className={`w${i >= WORDS.length - EMPHASIS ? ' em' : ''}`} key={i} aria-hidden="true">
                  <span style={{ '--i': i }}>{w}&nbsp;</span>
                </span>
              ))}
            </h1>
            <p className="lede fade-up" style={{ '--d': '700ms' }}>
              Commercial carpentry, new builds, loft conversions, refurbishments and extensions. One team, from first drawing to handover.
            </p>
            <div className="cta fade-up" style={{ '--d': '850ms' }}>
              <a className="btn" href="#contact">Enquire now</a>
              <a className="btn ghost" href="#work">See our work</a>
            </div>
          </div>

          <aside
            className="hero-card fade-up"
            style={{ '--d': '900ms' }}
            aria-label="Featured work"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <button type="button" className="thumb" onClick={() => setN(next)} aria-label={`Show next photo: ${HERO_SLIDES[next].label}`}>
              <img src={HERO_SLIDES[next].img} alt="" style={{ objectPosition: HERO_SLIDES[next].pos }} />
                          </button>
            <div className="info">
              <small>Up next</small>
              <b>{HERO_SLIDES[next].label}</b>
            </div>
            <div className="row">
              <a href="#work">View projects</a>
              <div className="dots" role="group" aria-label="Choose a photo">
                {HERO_SLIDES.map((s, i) => (
                  <button key={i} type="button" className={i === n ? 'on' : ''} aria-label={`Show photo ${i + 1}: ${s.label}`} aria-current={i === n} onClick={() => setN(i)} />
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="hero-foot">
          <ul className="hero-stats">
            <li className="glass"><b><CountUp to={CONFIG.years} suffix="+" /></b><span>years of experience</span></li>
            <li className="glass"><b><CountUp to={CONFIG.projects} suffix="+" /></b><span>projects completed</span></li>
            {CONFIG.showReviews ? (
              <li className="glass"><b><CountUp to={CONFIG.rating} decimals={1} /></b><span>from {CONFIG.reviewCount} Google reviews</span></li>
            ) : (
              <li className="glass"><b><CountUp to={SERVICES.length} /></b><span>services under one roof</span></li>
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}
