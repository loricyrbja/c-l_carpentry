import before from './assets/projects/shisha-before.jpg'
import after from './assets/projects/shisha-after.jpg'
import g1 from './assets/projects/shisha-lounge-wide.jpg'
import g2 from './assets/projects/shisha-rose-wall-1.jpg'
import g3 from './assets/projects/shisha-rose-wall-2.jpg'
import g4 from './assets/projects/shisha-ceiling-1.jpg'
import g5 from './assets/projects/shisha-ceiling-2.jpg'

import loftBefore from './assets/projects/loft-before.jpg'
import loftAfter from './assets/projects/loft-after.jpg'
import loftG1 from './assets/projects/loft-g1.jpg'
import loftG2 from './assets/projects/loft-g2.jpg'
import loftG3 from './assets/projects/loft-g3.jpg'
import loftG4 from './assets/projects/loft-g4.jpg'
import loftG5 from './assets/projects/loft-g5.jpg'
import loftG6 from './assets/projects/loft-g6.jpg'
import extBefore from './assets/projects/ext-before.jpg'
import extAfter from './assets/projects/ext-after.jpg'
import extG1 from './assets/projects/ext-g1.jpg'
import extG2 from './assets/projects/ext-g2.jpg'
import extG3 from './assets/projects/ext-g3.jpg'
import extG4 from './assets/projects/ext-g4.jpg'
import extG5 from './assets/projects/ext-g5.jpg'
import extG6 from './assets/projects/ext-g6.jpg'
import extG7 from './assets/projects/ext-g7.jpg'
import extG8 from './assets/projects/ext-g8.jpg'
import extG9 from './assets/projects/ext-g9.jpg'
import extG10 from './assets/projects/ext-g10.jpg'
import hallBefore from './assets/projects/hall-before.jpg'
import hallAfter from './assets/projects/hall-after.jpg'
import hallG1 from './assets/projects/hall-g1.jpg'
import hallG2 from './assets/projects/hall-g2.jpg'
import hallG3 from './assets/projects/hall-g3.jpg'
import hallG4 from './assets/projects/hall-g4.jpg'
import hallG5 from './assets/projects/hall-g5.jpg'
import hallG6 from './assets/projects/hall-g6.jpg'
import hallG7 from './assets/projects/hall-g7.jpg'
import hallG8 from './assets/projects/hall-g8.jpg'
import hallG9 from './assets/projects/hall-g9.jpg'

/* Hero background slideshow: finished work only. pos = which part of the photo stays in view. */
export const HERO_SLIDES = [
  { img: loftAfter, pos: 'center 65%', label: 'Loft conversion' },
  { img: extG1, pos: 'center 60%', label: 'Rear extension and kitchen' },
  { img: after, pos: 'center 58%', label: 'Magic Shisha Lounge' },
  { img: extG3, pos: 'center 60%', label: 'Rear extension and kitchen' },
  { img: hallG1, pos: 'center 38%', label: 'Hallway and staircase' },
  { img: extAfter, pos: 'center 55%', label: 'Rear extension and kitchen' },
]

/* ==========================================================================
   CLIENT DETAILS. Edit this file only: the whole site updates from it.
   Items marked (?) still need to be confirmed with C&L.
   ========================================================================== */

export const CONFIG = {
  company: 'C&L Carpentry Ltd',
  email: 'hello@example.co.uk', // (?) which email address they use
  phone: '07957 250 012',
  phone2: '07747 871 421', // second line; confirm labels once the client replies
  address: 'Enfield, London. Full address to confirm', // (?)
  hours: 'Message for enquiries', // (?)
  base: 'Enfield', // (?) where C&L is based. It is highlighted in "Where we work"
  area: 'all areas of London',
  years: 20, // (?) Instagram bio says 20+. Confirm the exact figure
  projects: 250, // (?) projects completed in total
  rating: 5.0, // (?) Google rating
  reviewCount: 48, // (?) number of Google reviews
  instagram: '@chris_ladi_', // update after the Instagram rebrand
  instagramUrl: 'https://www.instagram.com/chris_ladi_/',
  googleReviews: '#', // (?) Google Business "write a review" link
  googleMaps: '#', // (?) Google Business map / directions link
  companyNumber: '', // (?) shown in the footer when filled in
  formEndpoint: '', // paste a Formspree (or similar) URL to make the form send real emails to the client
  enquiryWebhook: '', // (optional) a Make / Zapier / n8n webhook URL that adds each enquiry as a row in a Notion database
  showReviews: false, // set to true to show the reviews section once real, confirmed reviews are in REVIEWS below
}

/* (?) Where they work, in segments. The base (CONFIG.base) is highlighted.
   The boroughs other than Enfield are samples until C&L confirms them. */
export const AREA_GROUPS = [
  { region: 'North London', places: ['Enfield', 'Barnet', 'Haringey', 'Waltham Forest'] },
  { region: 'Central London', places: ['Camden', 'Islington', 'Westminster'] },
  { region: 'East London', places: ['Hackney', 'Tower Hamlets', 'Newham'] },
  { region: 'South London', places: ['Lambeth', 'Croydon', 'Sutton'] },
  { region: 'West London', places: ['Ealing', 'Hounslow', 'Brent'] },
]
export const AREAS = AREA_GROUPS.flatMap((g) => g.places)

/* Services. Big works only. Commercial first, "All other carpentry" last.
   The count on the page updates automatically. */
export const SERVICES = [
  { name: 'Commercial carpentry', short: 'Bars, lounges, restaurants, shops and offices', items: ['Bars and counters', 'Lounge and restaurant fit-outs', 'Seating and panelling', 'Shopfits and display units', 'Reception desks', 'Out-of-hours fitting'] },
  { name: 'New builds', short: 'Timber frames, roofs and finishing carpentry', items: ['Timber frames and structure', 'Roof structures', 'Floors and stairs', 'First and second fix', 'Working to your drawings', 'Working with your builder'] },
  { name: 'Loft conversions', short: 'Turn the roof space into rooms', items: ['Dormer and hip-to-gable', 'Floor strengthening', 'New stairs to the loft', 'Insulation and plasterboard', 'Bedrooms, bathrooms and studies', 'Finishing carpentry'] },
  { name: 'Refurbishments', short: 'Whole-house and flat refurbishments', items: ['Whole-house refurbishment', 'Flats and maisonettes', 'Floors, joists and stairs', 'Stud walls and ceilings', 'Doors, skirting and architraves', 'Working with other trades'] },
  { name: 'Extensions', short: 'Rear, side, wraparound and double storey', items: ['Rear and side extensions', 'Wraparound extensions', 'Single and double storey', 'Flat and pitched roofs', 'Floors and structure', 'Finishing carpentry'] },
  { name: 'Garden rooms and outbuildings', short: 'A new building for year-round use', items: ['Garden rooms', 'Garden studios', 'Sheds and storage', 'Pergolas and decking', 'Timber cladding', 'Insulated options'] },
  { name: 'Staircases', short: 'New staircases, handrails and refits', items: ['Bespoke staircases', 'Handrails and spindles', 'Under-stairs storage', 'Repairs and refits', 'Hardwood or painted', 'Open-plan and loft stairs'] },
  { name: 'Kitchens', short: 'Made-to-measure kitchens and utility rooms', items: ['Shaker and flat panel', 'Worktop fitting', 'Larder cupboards', 'Pantry pull-outs', 'Utility rooms', 'Boot rooms'] },
  { name: 'All other carpentry', short: 'Larger carpentry jobs not listed above', items: ['Site carpentry for builders', 'Structural timber work', 'Roofs and floors', 'Large bespoke pieces', 'Repairs to timber structures', 'Not sure? Ask us'] },
]

/* Prices. One short block, so no service is compared against another.
   (?) Put the client's starting figure in `from`, for example 'from £15,000'.
   While `from` is empty nothing is shown, only the explanation. */
export const PRICING = {
  from: '',
  title: 'Every project is priced on its own',
  text: 'We visit, measure up and send a written quote before any work starts. No hidden extras.',
  factors: ['Size of the job', 'Design and drawings', 'Materials', 'Access and timing'],
}

/* (?) Case studies. When the client sends photos, put the files in src/assets/projects/, import
   them at the top of this file and use them as beforeImg / afterImg / gallery.
   `gallery` is a list of extra photos shown under the slider.
   While beforeImg / afterImg are empty, drawn placeholders show instead. */
export const PROJECTS = [
  {
    tab: 'Magic Shisha Lounge',
    kind: 'lounge',
    title: 'Magic Shisha Lounge',
    brief: 'A shisha lounge fitted out from a stripped-back site to the finished room. Full project details to be confirmed with C&L.',
    facts: [['Location', 'London'], ['Service', 'Commercial carpentry'], ['Duration', 'To confirm'], ['Materials', 'To confirm'], ['Finish', 'To confirm']],
    beforeImg: before,
    afterImg: after,
    gallery: [g1, g2, g3, g4, g5],
  },
  {
    tab: 'Loft conversion',
    kind: 'loft',
    title: 'Loft conversion',
    brief: 'A bare roof space turned into a finished bedroom with two roof windows and built-in storage under the eaves. Details to be confirmed with C&L.',
    facts: [['Location', 'London'], ['Service', 'Loft conversion'], ['Duration', 'To confirm'], ['Materials', 'To confirm'], ['Finish', 'To confirm']],
    beforeImg: loftBefore,
    afterImg: loftAfter,
    gallery: [loftG1, loftG2, loftG3, loftG4, loftG5, loftG6],
  },
  {
    tab: 'Extension and kitchen',
    kind: 'extension',
    title: 'Rear extension and kitchen',
    brief: 'A rear extension built from the foundations and steelwork up, finished as an open-plan kitchen and living space with a roof lantern. Details to be confirmed with C&L.',
    facts: [['Location', 'London'], ['Service', 'Extension'], ['Duration', 'To confirm'], ['Materials', 'To confirm'], ['Finish', 'To confirm']],
    beforeImg: extBefore,
    afterImg: extAfter,
    gallery: [extG1, extG2, extG3, extG4, extG5, extG6, extG7, extG8, extG9, extG10],
  },
  {
    tab: 'Hallway and staircase',
    kind: 'extension',
    title: 'Hallway, staircase and feature walls',
    brief: 'A hallway taken back to bare floor and rebuilt with a new staircase, glass balustrade and slatted timber feature walls. Details to be confirmed with C&L.',
    facts: [['Location', 'London'], ['Service', 'Refurbishment'], ['Duration', 'To confirm'], ['Materials', 'To confirm'], ['Finish', 'To confirm']],
    beforeImg: hallBefore,
    afterImg: hallAfter,
    gallery: [hallG1, hallG2, hallG3, hallG4, hallG5, hallG6, hallG7, hallG8, hallG9],
  },
]

/* (?) Replace with real Google reviews (with permission). */
export const REVIEWS = [
  { quote: 'Sample review: a clear price, a clear timeline and the loft turned out exactly as drawn.', name: 'Client name', job: 'Loft conversion, London' },
  { quote: 'Sample review: tidy, on time and the extension was finished to a very high standard.', name: 'Client name', job: 'Rear extension, London' },
  { quote: 'Sample review: easy to deal with from the first call to handover.', name: 'Client name', job: 'Commercial fit-out, London' },
]

export const STEPS = [
  { t: 'Site visit', d: 'We visit, measure up and listen to what you want built. The visit is free.' },
  { t: 'Drawings and quote', d: 'We agree the scope, drawings and price in writing before any work starts.' },
  { t: 'Start date and plan', d: 'You get a start date, a timeline and one person to call.' },
  { t: 'Build', d: 'Our team carries out the work and keeps the site safe and tidy.' },
  { t: 'Handover', d: 'We walk through the finished work with you and put right anything that is not perfect.' },
]

/* (?) Questions people ask before booking. Shown on the page and sent to Google as FAQ data.
   Check every answer with C&L before launch. */
export const FAQ = [
  { q: 'What kind of projects do you take on?', a: 'We specialise in larger works: commercial carpentry for bars, lounges, restaurants and shops, new builds, loft conversions, refurbishments and extensions.' },
  { q: 'Is the site visit really free?', a: 'Yes. We visit, measure up and talk through what you want. You then get a written quote before any work starts.' },
  { q: 'How much does a loft conversion or extension cost?', a: 'Every project is different, so we price after the site visit. The price depends on the size, the design, the materials and access to the property.' },
  { q: 'How long will my project take?', a: 'It depends on the size of the job. We give you a start date and a timeline in the written quote, and one person to call during the work.' },
  { q: 'Which areas of London do you cover?', a: 'We are based in Enfield and work across North, Central, East, South and West London. If you are not sure we reach you, just ask.' },
  { q: 'Can you work to our architect\'s drawings or with our builder?', a: 'Yes. We work to your drawings, alongside your builder and other trades, or we can help with the design from the start.' },
]

/* (?) Search engine details. Replace the web address once the real domain is bought. */
export const SEO = {
  url: 'https://clcarpentryltd.co.uk/',
  title: 'Commercial Carpentry, Loft Conversions & Extensions in London | C&L Carpentry',
  description: 'C&L Carpentry in Enfield, London: commercial carpentry, new builds, loft conversions, refurbishments and extensions. Free site visit and written quote.',
}

/* Site-visit booking.
   1. Paste the Calendly link below and the calendar on the site is replaced by the live Calendly one.
      Calendly then checks the real diary, blocks double bookings and adds the visit to Google or Outlook calendar.
   2. Leave it empty and the site shows its own calendar. A visitor picks a day and time, and the request
      goes in with the enquiry (email and/or Notion) for C&L to confirm. */
export const BOOKING = {
  calendlyUrl: '', // e.g. 'https://calendly.com/your-name/free-site-visit'
  openDays: [1, 2, 3, 4, 5], // 0 = Sunday ... 6 = Saturday
  minNoticeDays: 2, // earliest visit is this many days from today
  horizonDays: 75, // how far ahead people can book
  closedDates: [], // 'YYYY-MM-DD' dates to block, for example bank holidays or leave
  slots: [['Morning', '8 to 12'], ['Afternoon', '12 to 4'], ['Early evening', '4 to 6']], // (?) C&L to confirm
}
