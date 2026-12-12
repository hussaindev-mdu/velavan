import { Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { PHONE_TEL, waLink } from '../lib/site.js'

export default function FloatingButtons() {
  const base =
    'fixed bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full shadow-[0_6px_20px_-4px_rgb(7_28_77/0.45)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0'
  return (
    <>
      <a
        href={waLink("Hi Velavan Solar, I'd like to know more about solar.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Velavan Solar on WhatsApp"
        className={`${base} right-4 bg-[#25D366] text-white md:right-6`}
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <a href={PHONE_TEL} aria-label="Call Velavan Solar" className={`${base} left-4 bg-navy text-gold md:hidden`}>
        <Phone className="size-6" aria-hidden="true" />
      </a>
    </>
  )
}
