import { useState } from 'react'
import { CONFIG, SERVICES } from '../config.js'
import { Reveal } from '../hooks.jsx'
import { telHref } from './Header.jsx'
import { Stars } from './Reviews.jsx'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+\d][\d\s()-]{6,}$/
const POSTCODE = /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/

export default function Contact({ service, setService, visit = null, clearVisit }) {
  const [v, setV] = useState({ name: '', email: '', phone: '', postcode: '', message: '', consent: false, website: '' })
  const [err, setErr] = useState({})
  const [state, setState] = useState('idle') // idle | sending | done | failed

  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const validate = () => {
    const e = {}
    if (!v.name.trim()) e.name = 'Enter your name.'
    if (!EMAIL.test(v.email.trim())) e.email = 'Enter an email address like name@example.com.'
    if (v.phone.trim() && !PHONE.test(v.phone.trim())) e.phone = 'Enter a phone number using digits only.'
    if (v.postcode.trim() && !POSTCODE.test(v.postcode.trim())) e.postcode = 'Enter a UK postcode, for example SW1A 1AA.'
    if (!v.consent) e.consent = 'Tick the box so we can contact you.'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (v.website) return // spam trap
    const e = validate()
    setErr(e)
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0] === 'consent' ? 'consent' : Object.keys(e)[0])?.focus()
      return
    }
    if (!CONFIG.formEndpoint && !CONFIG.enquiryWebhook) {
      setState('done')
      return
    }
    setState('sending')
    try {
      const payload = {
        source: 'website enquiry form',
        submittedAt: new Date().toISOString(),
        name: v.name, email: v.email, phone: v.phone, postcode: v.postcode, service, message: v.message,
        visitRequested: !!visit, visitDate: visit?.date || '', visitTime: visit?.slot || '',
      }
      const jobs = []
      if (CONFIG.formEndpoint) {
        jobs.push(fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) }).then((r) => r.ok))
      }
      if (CONFIG.enquiryWebhook) {
        // Webhooks (Make, Zapier, n8n) do not send CORS headers, so the reply cannot be read. No error means it was sent.
        jobs.push(fetch(CONFIG.enquiryWebhook, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) }).then(() => true))
      }
      const out = await Promise.allSettled(jobs)
      setState(out.some((o) => o.status === 'fulfilled' && o.value) ? 'done' : 'failed')
    } catch {
      setState('failed')
    }
  }

  const field = (id, label, props = {}) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} value={v[id]} onChange={set(id)} aria-invalid={!!err[id]} aria-describedby={err[id] ? `e-${id}` : undefined} {...props} />
      <div className="err" id={`e-${id}`} aria-live="polite">{err[id]}</div>
    </div>
  )

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="h2">Tell us about your project</Reveal>
          <Reveal as="p" className="lede" delay={100}>
            Send a few details and we will reply within one working day to arrange a free design visit. Prefer to talk? Call <a className="textlink" href={telHref()}>{CONFIG.phone}</a> or <a className="textlink" href={telHref(CONFIG.phone2)}>{CONFIG.phone2}</a>.
          </Reveal>
        </div>
        <div className="contact-grid">
          <Reveal>
            {state === 'done' ? (
              <div className="ok" role="status">
                <h3>Enquiry received</h3>
                <p>
                  Thanks, {v.name.trim().split(' ')[0]}.{' '}
                  {CONFIG.formEndpoint ? 'We will reply within one working day.' : `This is a template, so nothing was sent. On the live site this goes to ${CONFIG.email}.`}
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="row">
                  {field('name', 'Your name', { autoComplete: 'name' })}
                  {field('email', 'Email address', { type: 'email', autoComplete: 'email' })}
                </div>
                <div className="row">
                  {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel' })}
                  {field('postcode', 'Postcode', { autoComplete: 'postal-code' })}
                </div>
                <div className="field">
                  <label htmlFor="service">What do you need?</label>
                  <select id="service" value={service} onChange={(e) => setService(e.target.value)}>
                    <option value="">Choose a service</option>
                    {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
                    <option>Something else</option>
                  </select>
                </div>
                {visit && (
                  <div className="visit-pill" role="status">
                    <span>{visit.label}</span>
                    <button type="button" onClick={clearVisit} aria-label="Remove the site visit request">Remove</button>
                  </div>
                )}
                <div className="field">
                  <label htmlFor="message">About the space</label>
                  <textarea id="message" value={v.message} onChange={set('message')} placeholder="Room, rough size, any ideas or photos you plan to send." />
                </div>
                <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={v.website} onChange={set('website')} />
                <div className="check">
                  <input type="checkbox" id="consent" checked={v.consent} onChange={set('consent')} />
                  <label htmlFor="consent">I agree to C&amp;L Carpentry contacting me about this enquiry. See the privacy policy.</label>
                </div>
                <div className="err" id="e-consent" aria-live="polite" style={{ margin: '-14px 0 18px' }}>{err.consent}</div>
                <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send enquiry'}</button>
                {state === 'failed' && <p className="err" role="alert" style={{ marginTop: 12 }}>Something went wrong. Please call {CONFIG.phone} or {CONFIG.phone2} instead.</p>}
              </form>
            )}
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
