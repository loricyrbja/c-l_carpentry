import { useEffect, useRef, useState } from 'react'

const SRC = 'https://assets.calendly.com/assets/external/widget.js'

/* Shows the live Calendly booking page inside the card. Calendly takes care of availability,
   confirmation emails and putting the visit in the linked calendar. */
export default function CalendlyEmbed({ url, onBooked }) {
  const box = useRef(null)
  const [booked, setBooked] = useState(false)

  useEffect(() => {
    const init = () => {
      if (box.current && window.Calendly && !box.current.dataset.ready) {
        box.current.dataset.ready = '1'
        window.Calendly.initInlineWidget({ url: url + (url.includes('?') ? '&' : '?') + 'hide_gdpr_banner=1', parentElement: box.current })
      }
    }
    if (window.Calendly) init()
    else {
      let s = document.querySelector(`script[src="${SRC}"]`)
      if (!s) {
        s = document.createElement('script')
        s.src = SRC
        s.async = true
        document.head.appendChild(s)
      }
      s.addEventListener('load', init)
    }
    const onMsg = (e) => {
      if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') {
        setBooked(true)
        onBooked?.()
      }
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [url])

  return (
    <div>
      <div ref={box} className="calendly-box" style={{ minWidth: 0, height: 700 }} />
      <p className="pl-fine">Calendar not showing? <a className="textlink" href={url} target="_blank" rel="noreferrer">Open the booking page</a>.</p>
      {booked && <p className="pl-sum" role="status">Visit booked. A confirmation is on its way to your email.</p>}
    </div>
  )
}
