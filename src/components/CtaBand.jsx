import { Phone } from 'lucide-react'
import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { PHONE_DISPLAY, PHONE_TEL, waLink } from '../lib/site.js'

// Structure adapted from 21st.dev "CTA Section" (shadcndesign/cta-section-1): centred band, headline, one line, actions.
export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-navy text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(60% 120% at 50% 120%, rgb(242 183 5 / 0.18), transparent 70%)' }}
      />
      <Reveal className="wrap section text-center">
        <p className="eyebrow">Free site inspection</p>
        <h2 id="cta-title" className="h2 mx-auto mt-4 max-w-[22ch]">
          Ready to switch to solar?
        </h2>
        <p className="lead mx-auto mt-4 max-w-[46ch] text-cream/85">
          Free site inspection in Vriddhachalam &amp; Cuddalore. Talk to our local team today.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 xs:flex-row">
          <a href={PHONE_TEL} className="btn btn-gold">
            <Phone className="size-5" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
          <a href={waLink("Hi Velavan Solar, I'd like a free site inspection.")} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-cream">
            <WhatsAppIcon className="size-5" />
            WhatsApp Us
          </a>
        </div>
      </Reveal>
    </section>
  )
}
