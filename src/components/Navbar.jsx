import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Menu, Phone, X } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { asset, NAV_LINKS, PHONE_DISPLAY, PHONE_TEL, waLink } from '../lib/site.js'

export function Logo({ className = 'h-14' }) {
  return (
    <img
      src={asset('logo-sm.png')}
      alt="Velavan Solar Energy & Properties"
      width="360"
      height="240"
      className={`w-auto ${className}`}
    />
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const sheetRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      setScrolled(window.scrollY > 40)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // close the sheet whenever the route changes
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const t = setTimeout(() => sheetRef.current?.querySelector('a')?.focus(), 60)
    const toggle = toggleRef.current
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      clearTimeout(t)
      toggle?.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1280px)')
    const close = () => mql.matches && setOpen(false)
    mql.addEventListener('change', close)
    return () => mql.removeEventListener('change', close)
  }, [])

  const solid = !isHome || scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-20 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          solid ? 'border-hairline bg-cream/85 shadow-[0_1px_12px_-6px_rgb(11_42_111/0.12)] backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-gold focus:px-4 focus:py-3 focus:font-semibold focus:text-navy"
        >
          Skip to content
        </a>
        <nav aria-label="Main" className="wrap flex h-full items-center justify-between gap-6">
          <Link to="/" className="flex min-h-11 shrink-0 items-center" aria-label="Velavan Solar Energy & Properties — home">
            <Logo className="h-16" />
          </Link>

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `relative inline-flex min-h-11 items-center px-3 text-[0.95rem] font-semibold text-navy transition-colors hover:text-navy-deep after:absolute after:inset-x-3 after:bottom-1.5 after:h-[2px] after:origin-left after:rounded-full after:bg-gold-deep after:transition-transform after:duration-200 ${
                      isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link to="/contact" className="btn btn-gold hidden min-h-11 px-5 text-[0.95rem] sm:inline-flex">
              Get Free Quote
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg text-navy hover:bg-navy/5 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Sibling of the header: a backdrop-filter ancestor would trap this fixed sheet. */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={sheetRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-20 z-[45] overflow-y-auto bg-cream xl:hidden"
          >
            <div className="wrap flex min-h-full flex-col pb-10 pt-4">
              <ul className="divide-y divide-hairline border-b border-hairline">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.end}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-14 items-center justify-between font-display text-2xl font-semibold ${isActive ? 'text-navy' : 'text-navy/80'}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {l.label}
                          {isActive && <span aria-hidden="true" className="size-2 rounded-full bg-gold-deep" />}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-gold w-full">
                  Get Free Quote
                </Link>
                <a href={PHONE_TEL} className="btn btn-outline w-full text-navy">
                  <Phone className="size-5" aria-hidden="true" />
                  Call {PHONE_DISPLAY}
                </a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full text-navy">
                  <WhatsAppIcon className="size-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
