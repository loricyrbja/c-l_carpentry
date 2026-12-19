import { useEffect, useState } from 'react'

const KEY = 'cl-cookies'
const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }

export default function CookieBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!read()) setOpen(true)
    const reopen = (e) => { e.preventDefault(); setOpen(true) }
    const links = document.querySelectorAll('[data-cookie-settings]')
    links.forEach((l) => l.addEventListener('click', reopen))
    return () => links.forEach((l) => l.removeEventListener('click', reopen))
  }, [])

  const choose = (yes) => {
    try { localStorage.setItem(KEY, yes ? 'yes' : 'no') } catch { /* private mode: choice lasts this visit only */ }
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: yes ? 'granted' : 'denied' })
    setOpen(false)
  }

  if (!open) return null
  return (
    <div className="cookie" role="dialog" aria-label="Cookies" aria-live="polite">
      <p>We use one analytics cookie to see how many people visit and which pages they read. It stays off unless you say yes.</p>
      <div className="cookie-btns">
        <button type="button" className="btn ghost" onClick={() => choose(false)}>No thanks</button>
        <button type="button" className="btn" onClick={() => choose(true)}>Accept</button>
      </div>
    </div>
  )
}
