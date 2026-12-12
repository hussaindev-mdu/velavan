import { Link } from 'react-router'
import { ArrowRight, KeyRound, LandPlot } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Seo from '../components/Seo.jsx'
import { SEGMENTS, WHY } from '../lib/content.jsx'
import { asset, CAPACITIES } from '../lib/site.js'

function MoreLink({ to, children, dark = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-11 items-center gap-2 font-semibold ${dark ? 'text-gold' : 'text-navy'} underline decoration-gold-deep decoration-2 underline-offset-[6px] hover:decoration-[3px]`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}

export default function Home() {
  return (
    <>
      <Seo description="Rooftop solar for homes, shops and industries in Vriddhachalam and Cuddalore District. 1 KW to 10 KW+ on-grid and off-grid systems with free site inspection." />
      <Hero />

      {/* Services teaser — cream */}
      <section aria-labelledby="home-services" className="section relative z-10 bg-cream">
        <div className="wrap">
          <SectionHead id="home-services" eyebrow="Our services" title="Solar for homes, shops and factories" split>
            From a family home in Vriddhachalam to a factory floor, we plan each system around how you use power.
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
          <div className="mt-10">
            <MoreLink to="/services">Explore our services</MoreLink>
          </div>
        </div>
      </section>

      {/* Capacities teaser — white */}
      <section aria-labelledby="home-capacities" className="section bg-white">
        <div className="wrap">
          <SectionHead id="home-capacities" eyebrow="System sizes" title="From 1 KW to 10 KW and above" split>
            Pick a starting point — we confirm the right size for you during the free site inspection.
          </SectionHead>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CAPACITIES.map((c, i) => (
              <Reveal as="li" key={c.kw} delay={i * 0.05} className={i === 4 ? 'col-span-2 sm:col-span-1' : ''}>
                <Link to="/capacities" className="card card-hover flex h-full flex-col p-6">
                  <span className="font-display text-4xl font-semibold leading-none tabular-nums">
                    {c.kw}
                    <span className="ml-1 text-xl font-medium text-gold-ink">KW</span>
                  </span>
                  <span className="mt-4 text-sm font-medium text-ink-soft">{c.ideal}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10">
            <MoreLink to="/capacities">Compare system sizes</MoreLink>
          </div>
        </div>
      </section>

      {/* About teaser — navy */}
      <section aria-labelledby="home-about" className="on-dark section bg-navy text-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHead id="home-about" eyebrow="Why Velavan" title="A local team you can call, visit and trust">
              Based on Main Road, Vriddhachalam — with you from the first visit to after installation.
            </SectionHead>
            <div className="mt-8">
              <MoreLink to="/about" dark>
                About us
              </MoreLink>
            </div>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {WHY.map(({ icon: Icon, title, line }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="flex gap-4">
                <span className="icon-circle">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl leading-snug">{title}</h3>
                  <p className="mt-1.5 text-cream/80">{line}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Properties teaser — cream */}
      <section aria-labelledby="home-properties" className="section bg-cream">
        <div className="wrap grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={asset('frames/desktop/frame_100.webp')}
                alt="A home with rooftop solar panels at sunrise, among fields and coconut palms"
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-[72%_50%] transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </Reveal>
          <Reveal className="md:col-span-6" delay={0.08}>
            <p className="eyebrow">Velavan Properties</p>
            <h2 id="home-properties" className="h2 mt-4">
              Land and homes, handled with the same care
            </h2>
            <ul className="mt-8 grid gap-5">
              <li className="flex gap-4">
                <span className="icon-circle">
                  <KeyRound className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl">Real Estate</h3>
                  <p className="mt-1 font-semibold text-leaf-ink">Buy • Sell • Invest</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="icon-circle">
                  <LandPlot className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl">Land Development &amp; Property Management</h3>
                  <p className="mt-1 text-ink-soft">Developing land and looking after property for owners.</p>
                </div>
              </li>
            </ul>
            <div className="mt-8">
              <MoreLink to="/properties">View properties services</MoreLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
