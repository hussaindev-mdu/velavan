import { Building2, Factory, FileText, Handshake, House, MapPin, PlugZap } from 'lucide-react'

export const SEGMENTS = [
  {
    icon: House,
    title: 'Residential Solar Installation',
    line: 'Rooftop systems sized for your home, so the sun covers more of your monthly electricity bill.',
  },
  {
    icon: Building2,
    title: 'Commercial Solar Installation',
    line: 'Shops, offices, schools and showrooms run on daytime sunlight, when they use the most power.',
  },
  {
    icon: Factory,
    title: 'Industrial Solar Projects',
    line: 'Larger systems planned around your machines, your load and the space on your roof or land.',
  },
]

export const OFFER = [
  { title: 'Solar Panel Installation', line: 'Panels mounted, wired and switched on at your home, shop or site.' },
  { title: 'On-grid & Off-grid Systems', line: 'Systems that work with the electricity grid, or with batteries for power cuts.' },
  { title: 'Complete Installation Support', line: 'One team from the first visit to the day your system starts working.' },
  { title: 'Site Inspection & Quotation', line: 'We check your roof and power use, then give you a clear quotation.' },
]

export const WHY = [
  { icon: MapPin, title: 'Local Vriddhachalam team', line: 'We live and work here, so we are close by for visits and service.' },
  { icon: Handshake, title: 'End-to-end support', line: 'Inspection, quotation, installation and after-care from one team.' },
  { icon: PlugZap, title: 'On-grid & off-grid expertise', line: 'We help you choose the system that fits your home and your power supply.' },
  { icon: FileText, title: 'Transparent quotation', line: 'A clear quotation that shows what you are paying for, before work begins.' },
]

// Structure adapted from 21st.dev "How It Works Steps" (ln-dev7/how-it-works-09).
export const STEPS = [
  { title: 'Call or WhatsApp', body: 'Tell us where you are and what you want to power.' },
  { title: 'Free Site Inspection', body: 'We visit your home or site and check the roof, shade and power use.' },
  { title: 'Quotation', body: 'You get a clear quotation for the system that suits you.' },
  { title: 'Installation & Support', body: 'We install, switch on and stay available when you need us.' },
]

export const FAQS = [
  {
    q: 'What is the difference between on-grid and off-grid solar?',
    a: 'An on-grid system works together with the electricity grid: you use solar power during the day and draw from the grid when you need more. An off-grid system stores energy in batteries, so you have power even when the grid supply is cut. We will suggest the right type after seeing your site.',
  },
  {
    q: 'What size of solar system do I need?',
    a: 'It depends on how many units you use each month and how much roof space you have. As a rough guide, 1–2 KW suits small homes, 3 KW a typical family home, 5 KW a large home or shop, and 10 KW+ commercial and industrial sites. Share a recent electricity bill and we will size it for you.',
  },
  {
    q: 'How much maintenance do solar panels need?',
    a: 'Very little. Keep the panels free of dust and bird droppings with regular gentle cleaning, and have the wiring and inverter checked from time to time. We explain the simple care routine when we install your system.',
  },
  {
    q: 'How long does installation take?',
    a: 'It depends on the size of the system and the site. Home systems are usually quicker than large commercial or industrial projects. We confirm the timeline for your installation along with your quotation.',
  },
  {
    q: 'Is there a government subsidy for rooftop solar?',
    a: 'Government subsidy schemes are available for rooftop solar, and eligibility depends on the scheme and your connection type. Ask us about government subsidy eligibility — we will explain the process during your site inspection.',
  },
]
