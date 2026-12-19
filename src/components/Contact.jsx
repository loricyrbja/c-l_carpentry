import { CONFIG } from '../config.js'
import { Reveal } from '../hooks.jsx'
import { telHref, PhoneIcon } from './Header.jsx'
import { Stars } from './Reviews.jsx'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="h2">Get in touch</Reveal>
          <Reveal as="p" className="lede" delay={100}>
            Call, email, or <a className="textlink" href="#visit">book a free site visit</a> above. We reply within one working day.
          </Reveal>
        </div>
        <div className="contact-grid">
          <Reveal className="ways">
            <a className="way" href={telHref()}>
              <span className="way-k"><PhoneIcon /> Call</span>
              <b>{CONFIG.phone}</b>
            </a>
            <a className="way" href={telHref(CONFIG.phone2)}>
              <span className="way-k"><PhoneIcon /> Call</span>
              <b>{CONFIG.phone2}</b>
            </a>
            <a className="way" href={`mailto:${CONFIG.email}`}>
              <span className="way-k">Email</span>
              <b>{CONFIG.email}</b>
            </a>
            <p className="way-note">Send photos of the space and a rough idea of what you need, and we will take it from there.</p>
          </Reveal>

          <Reveal as="aside" className="gbp" delay={150} aria-label="Business details">
            <div className="map" role="img" aria-label="Map placeholder">
              <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="400" height="250" fill="#F7F6F2" />
                <g stroke="#B8AD9D" strokeWidth="10" fill="none"><path d="M-10 170 L160 140 L260 60 L420 30" /><path d="M110 -10 L150 260" /><path d="M-10 60 L420 120" /></g>
                <g stroke="#E8E5DF" strokeWidth="5" fill="none"><path d="M-10 210 L420 170" /><path d="M260 -10 L300 260" /><path d="M40 -10 L20 260" /></g>
                <g className="pin">
                  <path d="M200 70 c-16 0 -28 12 -28 28 c0 22 28 50 28 50 s28 -28 28 -50 c0 -16 -12 -28 -28 -28z" fill="#A67C52" stroke="#171717" strokeWidth="2" />
                  <circle cx="200" cy="98" r="9" fill="#F7F6F2" />
                </g>
              </svg>
            </div>
            <div className="gbp-body">
              <h3>{CONFIG.company}</h3>
              <p style={{ color: 'var(--muted)', marginTop: 4 }}>Carpenters</p>
              {CONFIG.showReviews && <Stars className="small" />}
              <dl>
                <div><dt>Address</dt><dd>{CONFIG.address}</dd></div>
                <div><dt>Phone</dt><dd><a href={telHref()}>{CONFIG.phone}</a><br /><a href={telHref(CONFIG.phone2)}>{CONFIG.phone2}</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></dd></div>
                <div><dt>Hours</dt><dd>{CONFIG.hours}</dd></div>
              </dl>
              <div className="links">
                <a className="textlink" href={CONFIG.googleMaps}>Get directions</a>
                {CONFIG.showReviews && <a className="textlink" href={CONFIG.googleReviews}>Leave a Google review</a>}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
