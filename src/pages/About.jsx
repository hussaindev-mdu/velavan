import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Seo from '../components/Seo.jsx'
import { STEPS, WHY } from '../lib/content.jsx'

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Velavan Solar Energy & Properties — a local Vriddhachalam team offering end-to-end solar installation with transparent quotations."
      />
      <PageHeader
        eyebrow="About Velavan"
        title="A local team for a brighter tomorrow"
        line="Based on Main Road — serving homes and businesses in Vriddhachalam & Cuddalore District."
        frame={30}
      />

      <section aria-labelledby="why" className="section bg-cream">
        <div className="wrap">
          <SectionHead id="why" eyebrow="Why choose us" title="Why families and businesses choose Velavan" split>
            A neighbourhood company you can call, visit and trust with your roof.
          </SectionHead>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:gap-6">
            {WHY.map(({ icon: Icon, title, line }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="card flex gap-5 p-7 md:p-8">
                <span className="icon-circle">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl leading-snug">{title}</h3>
                  <p className="mt-1.5 text-ink-soft">{line}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="section bg-white">
        <div className="wrap">
          <SectionHead id="steps" eyebrow="How it works" title="Four simple steps" split>
            From your first call to clean power on your roof.
          </SectionHead>
          <ol className="relative mt-12 grid md:grid-cols-4 md:gap-8">
            <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-px bg-hairline md:hidden" />
            <span aria-hidden="true" className="absolute inset-x-6 top-6 hidden h-px bg-hairline md:block" />
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="relative flex gap-5 pb-10 last:pb-0 md:flex-col md:pb-0">
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-gold font-display text-xl font-semibold tabular-nums text-navy ring-8 ring-white">
                  {i + 1}
                </span>
                <div className="pt-2.5 md:pt-0">
                  <h3 className="text-xl leading-snug">{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values" className="on-dark section bg-navy text-cream">
        <Reveal className="wrap text-center">
          <p className="eyebrow">What we stand for</p>
          <h2 id="values" className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-display text-[clamp(2.25rem,1.4rem+3vw,4rem)] leading-tight">
            <span>Trust</span>
            <span aria-hidden="true" className="text-gold">•</span>
            <span>Quality</span>
            <span aria-hidden="true" className="text-gold">•</span>
            <span>Growth</span>
          </h2>
        </Reveal>
      </section>
    </>
  )
}
