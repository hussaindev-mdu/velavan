import { BatteryCharging, Check, UtilityPole } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Seo from '../components/Seo.jsx'
import { OFFER, SEGMENTS } from '../lib/content.jsx'

const GRID = [
  {
    icon: UtilityPole,
    title: 'On-grid system',
    points: [
      'Connected to the electricity grid',
      'Uses solar power first during the day',
      'Draws from the grid at night or when you need more',
      'No battery bank to maintain',
    ],
  },
  {
    icon: BatteryCharging,
    title: 'Off-grid system',
    points: [
      'Works independently of the grid',
      'Stores solar energy in batteries',
      'Keeps power available during power cuts',
      'Suited to sites with weak or no grid supply',
    ],
  },
]

export default function Services() {
  return (
    <>
      <Seo
        title="Solar Services"
        description="Residential, commercial and industrial solar installation in Vriddhachalam & Cuddalore. On-grid and off-grid systems, site inspection and quotation."
      />
      <PageHeader
        eyebrow="Our services"
        title="Solar installation, done properly"
        line="Residential, commercial and industrial systems — planned, installed and supported by one local team."
        frame={60}
      />

      <section aria-labelledby="segments" className="section bg-cream">
        <div className="wrap">
          <SectionHead id="segments" eyebrow="Who we serve" title="Three kinds of solar projects" split>
            Every site is different. We size the system to your roof, your power use and your budget.
          </SectionHead>
          <ul className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
            {SEGMENTS.map(({ icon: Icon, title, line }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="flex">
                <article className="card card-hover flex w-full flex-col p-7 md:p-8">
                  <span className="icon-circle">
                    <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[1.3rem] leading-snug">{title}</h3>
                  <p className="mt-3 text-ink-soft">{line}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="grid-types" className="section bg-white">
        <div className="wrap">
          <SectionHead id="grid-types" eyebrow="On-grid vs off-grid" title="Which system suits you?" split>
            Both use the same panels. The difference is how they connect — to the grid, or to batteries.
          </SectionHead>
          <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
            {GRID.map(({ icon: Icon, title, points }, i) => (
              <Reveal key={title} delay={i * 0.08} className="card p-7 md:p-9">
                <div className="flex items-center gap-4">
                  <span className="icon-circle">
                    <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl">{title}</h3>
                </div>
                <ul className="mt-6 grid gap-3">
                  {points.map((p) => (
                    <li key={p} className="flex gap-3 text-ink-soft">
                      <Check className="mt-1 size-4 shrink-0 text-leaf" strokeWidth={3} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-[60ch] text-ink-soft">
            Not sure? We recommend the right type after the free site inspection.
          </p>
        </div>
      </section>

      <section aria-labelledby="offer" className="on-dark section bg-navy text-cream">
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <SectionHead id="offer" eyebrow="What we offer" title="Everything from survey to switch-on">
              One local team handles every step of your solar system.
            </SectionHead>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 md:col-span-7">
            {OFFER.map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 0.06} className="flex gap-4 border-t border-cream/15 py-7">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
                  <Check className="size-5" strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl leading-snug">{it.title}</h3>
                  <p className="mt-1.5 text-cream/80">{it.line}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
