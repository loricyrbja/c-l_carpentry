import { useEffect, useState } from 'react'
import { AREAS, CONFIG, FAQ, SEO, SERVICES } from './config.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Cases from './components/Cases.jsx'
import Prices from './components/Prices.jsx'
import Process from './components/Process.jsx'
import Faq from './components/Faq.jsx'
import Reviews from './components/Reviews.jsx'
import Visit from './components/Visit.jsx'
import Areas from './components/Areas.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [service, setService] = useState('')
  const [visit, setVisit] = useState(null)

  // Structured data so Google can read the business details
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'HomeAndConstructionBusiness',
          '@id': SEO.url + '#business',
          name: CONFIG.company,
          url: SEO.url,
          description: SEO.description,
          telephone: [CONFIG.phone, CONFIG.phone2],
          email: CONFIG.email,
          address: { '@type': 'PostalAddress', addressLocality: CONFIG.base, addressRegion: 'London', addressCountry: 'GB' },
          areaServed: AREAS.map((n) => ({ '@type': 'AdministrativeArea', name: n })),
          sameAs: [CONFIG.instagramUrl],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Carpentry services',
            itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.short } })),
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
      ],
    })
    document.head.appendChild(el)
    return () => el.remove()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <div id="top" />
        <Hero />
        <Services onPick={setService} />
        <Cases />
        <Process />
        <Prices />
        <Faq />
        {CONFIG.showReviews && <Reviews />}
        <Areas />
        <Visit setVisit={setVisit} />
        <Contact service={service} setService={setService} visit={visit} clearVisit={() => setVisit(null)} />
      </main>
      <Footer />
      <div className="mbar">
        <a className="btn" href="#contact">Enquire now</a>
      </div>
    </>
  )
}
