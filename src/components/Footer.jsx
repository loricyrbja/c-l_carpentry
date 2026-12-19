import { CONFIG, SERVICES } from '../config.js'
import { Logo, telHref } from './Header.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo onDark />
            <p className="tag">Carpentry for commercial, new build, loft, refurbishment and extension projects, delivered by one team.</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{SERVICES.slice(0, 5).map((s) => <li key={s.name}><a href="#services">{s.name}</a></li>)}</ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><a href="#work">Our work</a></li>
              <li><a href="#process">How we work</a></li>
              <li><a href="#prices">Prices</a></li>
              {CONFIG.showReviews && <li><a href="#reviews">Reviews</a></li>}
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={telHref()}>{CONFIG.phone}</a></li>
              <li><a href={telHref(CONFIG.phone2)}>{CONFIG.phone2}</a></li>
              <li><a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></li>
              <li><a href={CONFIG.instagramUrl} target="_blank" rel="noreferrer">Instagram</a></li>
              {CONFIG.showReviews && <li><a href={CONFIG.googleReviews}>Google reviews</a></li>}
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>
            &copy; {new Date().getFullYear()} C&amp;L Carpentry Ltd. Registered in England and Wales
            {CONFIG.companyNumber ? `, company number ${CONFIG.companyNumber}.` : '.'}
          </span>
          <span><a href="/privacy/">Privacy policy</a> &nbsp; <a href="/terms/">Terms</a> &nbsp; <a href="#cookies" data-cookie-settings>Cookie settings</a></span>
          <span className="made">Website created by <a href="https://thesweetspotstudio.co.uk" target="_blank" rel="noreferrer">The Sweet Spot Studio</a></span>
        </div>
      </div>
    </footer>
  )
}
