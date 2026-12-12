import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Gauge, Home as HomeIcon, PlugZap } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import PanelStatic from '../components/PanelStatic.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Seo from '../components/Seo.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { CAPACITIES, capacityMessage, waLink } from '../lib/site.js'
import { useMedia, usePrefersReducedMotion } from '../lib/useMedia.js'

const SolarPanel3D = lazy(() => import('../components/SolarPanel3D.jsx'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function PanelAccent() {
  const reduced = usePrefersReducedMotion()
  const desktop = useMedia('(min-width: 1024px) and (pointer: fine)')
  const [webgl] = useState(() => hasWebGL())
  const [near, setNear] = useState(false)
  const [failed, setFailed] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const use3D = desktop && webgl && !reduced && near && !failed
  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto aspect-[4/3] w-full max-w-[300px] md:max-w-[420px]">
      {use3D ? (
        <Suspense fallback={<PanelStatic />}>
          <SolarPanel3D onError={() => setFailed(true)} />
        </Suspense>
      ) : (
        <PanelStatic />
      )}
    </div>
  )
}

const FACTORS = [
  { icon: Gauge, title: 'Monthly units', line: 'Your electricity bill shows how much power you use.' },
  { icon: HomeIcon, title: 'Roof or land space', line: 'Shade-free area decides how many panels fit.' },
  { icon: PlugZap, title: 'On-grid or off-grid', line: 'Battery backup changes how the system is planned.' },
]

export default function Capacities() {
  return (
    <>
      <Seo
        title="Solar System Sizes 1 KW to 10 KW+"
        description="Compare 1 KW, 2 KW, 3 KW, 5 KW and 10 KW+ solar systems for homes, shops and industries in Vriddhachalam & Cuddalore. Ask on WhatsApp."
      />
      <PageHeader
        eyebrow="Capacities"
        title="Choose the right system size"
        line="From 1 KW for a small home to 10 KW and above for commercial and industrial sites."
        frame={120}
      />

      <section aria-labelledby="sizes" className="section bg-cream">
        <div className="wrap">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <SectionHead id="sizes" eyebrow="System sizes" title="Five sizes, one free inspection">
                Use these as a starting point. Tap a size to ask us about it on WhatsApp — we confirm the right
                size after visiting your site.
              </SectionHead>
            </div>
            <div className="md:col-span-5">
              <PanelAccent />
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {CAPACITIES.map((c, i) => (
              <Reveal as="li" key={c.kw} delay={i * 0.05} className="flex">
                <article className="card card-hover flex w-full flex-col p-6">
                  <h3 className="font-display text-5xl leading-none tabular-nums">
                    {c.kw}
                    <span className="ml-1.5 text-2xl font-medium text-gold-ink">KW</span>
                  </h3>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">Ideal for</p>
                  <p className="mb-6 mt-1.5 text-lg font-semibold leading-snug">{c.ideal}</p>
                  <a
                    href={waLink(capacityMessage(c.kw))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-capacity={c.kw}
                    aria-label={`WhatsApp Us about a ${c.kw} KW system`}
                    className="btn btn-navy mt-auto w-full px-3"
                  >
                    <WhatsAppIcon className="size-5 shrink-0" />
                    WhatsApp Us
                  </a>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="factors" className="section bg-white">
        <div className="wrap">
          <SectionHead id="factors" eyebrow="How we size it" title="What decides your system size" split>
            Three things guide the recommendation. Bring a recent electricity bill to make it quick.
          </SectionHead>
          <ul className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
            {FACTORS.map(({ icon: Icon, title, line }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="card flex gap-4 p-7">
                <span className="icon-circle">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-1.5 text-ink-soft">{line}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 text-ink-soft">
            Still unsure?{' '}
            <Link to="/contact" className="font-semibold text-navy underline decoration-gold-deep decoration-2 underline-offset-4">
              Book a free site inspection
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
