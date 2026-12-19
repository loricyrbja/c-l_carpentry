import { useEffect, useRef, useState } from 'react'
import { PROJECTS } from '../config.js'
import { Reveal, prefersReducedMotion } from '../hooks.jsx'
import { Scene } from './Scenes.jsx'

const ease = (t) => 1 - Math.pow(1 - t, 3)

function BeforeAfter({ project, demo }) {
  const [pos, setPos] = useState(50)
  const wrap = useRef(null)
  const stop = useRef(false)

  // Plays a short sweep once so people see that the slider moves
  useEffect(() => {
    if (!demo || prefersReducedMotion() || !wrap.current) return
    let raf
    let cancelled = false
    const run = () => {
      const legs = [[50, 15, 900], [15, 85, 1500], [85, 50, 900]]
      let li = 0
      let t0
      const tick = (t) => {
        if (cancelled || stop.current) return
        if (t0 === undefined) t0 = t
        const [a, b, d] = legs[li]
        const p = Math.min((t - t0) / d, 1)
        setPos(a + (b - a) * ease(p))
        if (p < 1) raf = requestAnimationFrame(tick)
        else if (++li < legs.length) {
          t0 = undefined
          raf = requestAnimationFrame(tick)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect()
        setTimeout(run, 500)
      }
    }, { threshold: 0.6 })
    io.observe(wrap.current)
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [demo])

  const layer = (after) => {
    const img = after ? project.afterImg : project.beforeImg
    return img ? <img src={img} alt={`${after ? 'After' : 'Before'}: ${project.title}`} /> : <Scene kind={project.kind} after={after} />
  }

  return (
    <div className="ba" ref={wrap} style={{ '--pos': `${pos}%` }}>
      <div className="ba-layer">{layer(false)}</div>
      <div className="ba-layer ba-after">{layer(true)}</div>
      <span className="ba-tag l">Before</span>
      <span className="ba-tag r">After</span>
      <div className="ba-handle"><i className="a" /><i className="b" /></div>
      <input
        type="range"
        min="0"
        max="100"
        step="0.1"
        value={pos}
        aria-label="Move to compare before and after"
        onPointerDown={() => (stop.current = true)}
        onKeyDown={() => (stop.current = true)}
        onChange={(e) => {
          stop.current = true
          setPos(+e.target.value)
        }}
      />
    </div>
  )
}

export default function Cases() {
  const [i, setI] = useState(0)
  const p = PROJECTS[i]
  const tabs = useRef([])
  const [big, setBig] = useState(null)

  useEffect(() => setBig(null), [i])
  useEffect(() => {
    if (big === null) return
    const n = p.gallery.length
    const k = (e) => {
      if (e.key === 'Escape') setBig(null)
      if (e.key === 'ArrowRight') setBig((big + 1) % n)
      if (e.key === 'ArrowLeft') setBig((big - 1 + n) % n)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [big, p])

  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + PROJECTS.length) % PROJECTS.length
    setI(n)
    tabs.current[n]?.focus()
  }

  return (
    <section className="band" id="work">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="eyebrow">02 / Our work</p><Reveal as="h2">Recent projects</Reveal></div>
          <Reveal as="p" className="lede" delay={100}>
            Drag the slider across each project to compare before we started with the finished result.
          </Reveal>
        </div>
        <Reveal className="tabs" role="tablist" aria-label="Projects" onKeyDown={onKey}>
          {PROJECTS.map((x, n) => (
            <button
              key={x.tab}
              ref={(el) => (tabs.current[n] = el)}
              className="tab"
              role="tab"
              id={`tab${n}`}
              aria-selected={n === i}
              aria-controls="case-panel"
              tabIndex={n === i ? 0 : -1}
              onClick={() => setI(n)}
            >
              {x.tab}
            </button>
          ))}
        </Reveal>
        <div className="case" id="case-panel" role="tabpanel" aria-labelledby={`tab${i}`} key={i}>
          <div>
            <BeforeAfter project={p} demo={i === 0} />
            <p className="hint">Drag, or use the arrow keys when the slider is selected.{!(p.beforeImg && p.afterImg) && " Line drawings are placeholders for the client's own photos."}</p>
            {p.gallery?.length > 0 && (
              <div className="gallery">
                {p.gallery.map((src, n) => (
                  <button type="button" key={n} onClick={() => setBig(n)} aria-label={`Open photo ${n + 1} of ${p.gallery.length}`}>
                    <img src={src} alt={`${p.title}, photo ${n + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <h3>{p.title}</h3>
            <p className="brief">{p.brief}</p>
            <dl className="facts">
              {p.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p style={{ marginTop: 28 }}>
              <a className="btn" href="#contact">Enquire now</a>
            </p>
          </div>
        </div>
      </div>
      {big !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setBig(null)}>
          <img src={p.gallery[big]} alt={`${p.title}, photo ${big + 1}`} />
          <button type="button" className="nav" onClick={(e) => { e.stopPropagation(); setBig((big - 1 + p.gallery.length) % p.gallery.length) }} aria-label="Previous photo">Prev</button>
          <button type="button" className="nav next" onClick={(e) => { e.stopPropagation(); setBig((big + 1) % p.gallery.length) }} aria-label="Next photo">Next</button>
          <button type="button" onClick={() => setBig(null)}>Close</button>
        </div>
      )}
    </section>
  )
}
