import { CONFIG, REVIEWS } from '../config.js'
import { CountUp, Reveal } from '../hooks.jsx'

export const Stars = ({ className = '' }) => (
  <div className={`stars ${className}`} aria-hidden="true">
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} viewBox="0 0 24 24" style={{ '--i': i }}>
        <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6z" />
      </svg>
    ))}
  </div>
)

export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="wrap rev-grid">
        <Reveal className="rev-sum">
          <div className="score"><CountUp to={CONFIG.rating} decimals={1} /></div>
          <Stars />
          <p>{CONFIG.reviewCount} Google reviews</p>
          <p style={{ marginTop: 18 }}>
            <a className="textlink" href={CONFIG.googleReviews}>Read them on Google</a>
          </p>
        </Reveal>
        {REVIEWS.map((r, i) => (
          <Reveal className="rev" key={i} delay={(i + 1) * 120}>
            <blockquote>{r.quote}</blockquote>
            <cite>{r.name}</cite>
            <small>{r.job}</small>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
