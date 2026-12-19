import { AREA_GROUPS, CONFIG } from '../config.js'
import { Reveal } from '../hooks.jsx'

import markLight from '../assets/mark-light.png'
import ig1 from '../assets/instagram/ig-1.jpg'
import ig2 from '../assets/instagram/ig-2.jpg'
import ig3 from '../assets/instagram/ig-3.jpg'
import ig4 from '../assets/instagram/ig-4.jpg'
import ig5 from '../assets/instagram/ig-5.jpg'
import ig6 from '../assets/instagram/ig-6.jpg'
import ig7 from '../assets/instagram/ig-7.jpg'
import ig8 from '../assets/instagram/ig-8.jpg'

/* The client's own Instagram posts (1080 x 1350). Swap or reorder as the feed changes. */
const TILES = [
  [ig1, 'Before and after: Magic Shisha Lounge'],
  [ig2, 'Bespoke fitted furniture'],
  [ig3, 'Kitchen, extension and staircase collage'],
  [ig4, 'Woodwork done properly'],
  [ig5, 'Walnut slat wall and floating sideboard'],
  [ig6, 'More than just aesthetics'],
  [ig7, 'The detail is everything'],
  [ig8, 'Client review'],
]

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
          <Reveal className="igf">
            <div className="igf-head">
              <div className="igf-avatar" aria-hidden="true"><span><img src={markLight} alt="" width="34" height="36" /></span></div>
              <div className="igf-who">
                <b>{CONFIG.instagram}</b>
                <span>{CONFIG.company}. Carpentry across London.</span>
              </div>
              <a className="btn" href={CONFIG.instagramUrl} target="_blank" rel="noreferrer">Follow</a>
            </div>
            <div className="igf-grid">
              {TILES.map(([src, alt], i) => (
                <a key={i} href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" aria-label={`${alt}. Open Instagram`}>
                  <img src={src} alt={alt} loading="lazy" />
                </a>
              ))}
              <a className="igf-more" href={CONFIG.instagramUrl} target="_blank" rel="noreferrer">
                <span>See more on Instagram</span>
                <b>{CONFIG.instagram}</b>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
