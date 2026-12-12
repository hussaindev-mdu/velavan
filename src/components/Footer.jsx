import { Link } from 'react-router'
import { Logo } from './Navbar.jsx'
import { ADDRESS_LINES, NAV_LINKS, PHONE_DISPLAY, PHONE_TEL, waLink } from '../lib/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-white pb-28 pt-16 md:pb-12">
      <div className="wrap grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Logo className="h-20" />
          <p className="mt-5 max-w-[36ch] text-ink-soft">
            Solar installation, real estate and land development in Vriddhachalam &amp; Cuddalore District.
          </p>
          <p className="mt-3 font-display text-lg font-semibold text-gold-ink">Energy • Homes • A Brighter Tomorrow</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="eyebrow">Pages</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex min-h-11 min-w-11 items-center font-medium text-navy hover:text-gold-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-4 grid gap-1">
            <li>
              <a href={PHONE_TEL} className="inline-flex min-h-11 items-center font-semibold text-navy hover:text-gold-ink">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-navy hover:text-gold-ink">
                WhatsApp us
              </a>
            </li>
            <li>
              <address className="pt-2 not-italic text-ink-soft">
                {ADDRESS_LINES[0]}
                <br />
                {ADDRESS_LINES[1]}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-12">
        <p className="border-t border-hairline pt-6 text-sm text-ink-soft">© 2026 Velavan Solar Energy &amp; Properties</p>
      </div>
    </footer>
  )
}
