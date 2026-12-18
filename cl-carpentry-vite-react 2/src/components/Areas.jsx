import { AREA_GROUPS, CONFIG, PROJECTS } from '../config.js'
import { Reveal } from '../hooks.jsx'

const TILES = PROJECTS.flatMap((p) => [p.afterImg, p.gallery[0]]).filter(Boolean).slice(0, 6)

export default function Areas() {
  return (
    <section>
      <div className="wrap two">
        <div>
          <Reveal as="h2">Where we work</Reveal>
          <Reveal as="p" className="lede" delay={100} style={{ marginTop: 20 }}>
            Based in {CONFIG.base} and working across London. Not sure if we reach you? Ask.
          </Reveal>
          <div style={{ marginTop: 24 }}>
            {AREA_GROUPS.map((g, gi) => (
              <Reveal className="area-group" key={g.region} delay={gi * 70}>
                <h3>{g.region}</h3>
                <ul className="areas">
                  {g.places.map((p) => (
                    <li key={p} className={p === CONFIG.base ? 'home' : undefined}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <Reveal className="ig-head">
            <h3>Follow the work on Instagram</h3>
            <a className="textlink" href={CONFIG.instagramUrl} target="_blank" rel="noreferrer">{CONFIG.instagram}</a>
          </Reveal>
          <div className="ig">
            {TILES.map((src, i) => (
              <Reveal as="a" key={i} href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" aria-label="Open Instagram" delay={i * 80}>
                <img src={src} alt="" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
