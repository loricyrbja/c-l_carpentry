import { useEffect, useState } from 'react'
import { AREAS, CONFIG } from './config.js'
import Header, { telHref } from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Cases from './components/Cases.jsx'
import Prices from './components/Prices.jsx'
import Process from './components/Process.jsx'
import Reviews from './components/Reviews.jsx'
import Areas from './components/Areas.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [service, setService] = useState('')
  const [banner, setBanner] = useState(CONFIG.showPreviewBanner)

  // Structured data so Google can read the business details
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: CONFIG.company,
      telephone: CONFIG.phone,
      email: CONFIG.email,
      areaServed: AREAS,
      sameAs: [CONFIG.instagramUrl],
    })
    document.head.appendChild(el)
    return () => el.remove()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {banner && (
        <div className="strip" role="note">
          <span>Template preview by The Sweet Spot Studio. Figures, reviews and photos are sample content until the client confirms their own.</span>
          <button type="button" onClick={() => setBanner(false)}>Hide</button>
        </div>
      )}
      <Header />
      <main id="main">
        <div id="top" />
        <Hero />
        <Stats />
        <Marquee />
        <Services onPick={setService} />
        <Cases />
        <Process />
        <Prices />
        <Reviews />
        <Areas />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
      <div className="mbar">
        <a className="btn" href={telHref()}>Call now</a>
        <a className="btn ghost" href="#contact">Enquire now</a>
      </div>
    </>
  )
}
