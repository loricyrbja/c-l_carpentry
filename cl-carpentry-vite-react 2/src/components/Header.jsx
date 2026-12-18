import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../config.js'
import markDark from '../assets/mark-dark.png'
import markLight from '../assets/mark-light.png'

export const telHref = () => 'tel:' + CONFIG.phone.replace(/\s+/g, '')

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
  ['reviews', 'Reviews'],
  ['contact', 'Contact'],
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
        </nav>
        <div className="bar-actions">
          <a className="phone" href={telHref()}>{CONFIG.phone}</a>
          <a className="btn" href="#contact">Enquire now</a>
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}
