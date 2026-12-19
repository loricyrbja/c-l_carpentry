import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../config.js'
import markDark from '../assets/mark-dark.png'
import markLight from '../assets/mark-light.png'

export const PhoneIcon = () => (
  <svg className="ph-ic" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
)

export const telHref = (n = CONFIG.phone) => 'tel:' + n.replace(/\s+/g, '')

export function Logo({ onDark = false, href = '#top' }) {
  return (
    <a className={`logo ${onDark ? 'on-dark' : ''}`} href={href} aria-label="C&L Carpentry Ltd, home">
      <img className="mark lt" src={onDark ? markLight : markDark} alt="" width="52" height="54" />
      {!onDark && <img className="mark dk" src={markLight} alt="" width="52" height="54" />}
      <span>
        <span className="name">C&amp;L</span>
        <span className="sub">CARPENTRY LTD</span>
      </span>
    </a>
  )
}

const LINKS = [
  ['services', 'Services'],
  ['work', 'Our work'],
  ['process', 'How we work'],
  ['prices', 'Prices'],
  ...(CONFIG.showReviews ? [['reviews', 'Reviews']] : []),
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const bar = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, p)})`
      setScrolled(h.scrollTop > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className={`site ${scrolled ? 'scrolled' : ''}`}>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className="wrap bar">
        <Logo />
        <nav className={`main ${open ? 'open' : ''}`} id="nav" aria-label="Main">
          <ul>
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-phones">
            <a href={telHref()}><PhoneIcon />{CONFIG.phone}</a>
            <a href={telHref(CONFIG.phone2)}><PhoneIcon />{CONFIG.phone2}</a>
          </div>
        </nav>
        <div className="bar-actions">
          <div className="phones">
            <a className="phone" href={telHref()}><PhoneIcon />{CONFIG.phone}</a>
            <a className="phone" href={telHref(CONFIG.phone2)}><PhoneIcon />{CONFIG.phone2}</a>
          </div>
          <a className="btn" href="#contact">Enquire now</a>
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}
