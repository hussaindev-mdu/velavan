/** Every public asset goes through this so it works under the GitHub Pages subpath. */
export const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`

export const PHONE_DISPLAY = '+91 97916 77943'
export const PHONE_TEL = 'tel:+919791677943'
export const WA_NUMBER = '919791677943'
export const SERVICE_AREA = 'Vriddhachalam & Cuddalore District'

export const waLink = (text) =>
  text ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}` : `https://wa.me/${WA_NUMBER}`

export const ADDRESS_LINES = ['1/307, Main Road, Vriddhachalam,', 'Cuddalore – 606 001, Tamil Nadu']
export const MAP_EMBED =
  'https://www.google.com/maps?q=' + encodeURIComponent('Main Road, Vriddhachalam, Tamil Nadu 606001') + '&output=embed'
export const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('1/307 Main Road, Vriddhachalam, Tamil Nadu 606001')

export const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/capacities', label: 'Capacities' },
  { to: '/about', label: 'About' },
  { to: '/properties', label: 'Properties' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export const CAPACITIES = [
  { kw: '1', ideal: 'Small homes' },
  { kw: '2', ideal: 'Small homes' },
  { kw: '3', ideal: 'Typical family home' },
  { kw: '5', ideal: 'Large home or shop' },
  { kw: '10+', ideal: 'Commercial & industrial' },
]

export const capacityMessage = (kw) => `Hi Velavan Solar, I'm interested in a ${kw} KW solar system`
