import { KeyRound, LandPlot } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo from '../components/Seo.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { asset, waLink } from '../lib/site.js'

export default function Properties() {
  return (
    <>
      <Seo
        title="Velavan Properties"
        description="Real estate — buy, sell, invest — plus land development and property management in Vriddhachalam & Cuddalore District."
      />
      <PageHeader
        eyebrow="Velavan Properties"
        title="Real estate and land, close to home"
        line="Alongside solar, we help families and investors with land and property in and around Vriddhachalam."
        frame={100}
      />

      <section aria-labelledby="property-services" className="section bg-cream">
        <div className="wrap grid items-start gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={asset('frames/desktop/frame_080.webp')}
                alt="Homes among coconut palms and green fields at sunrise"
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-[30%_50%]"
              />
            </div>
          </Reveal>
          <div className="md:col-span-6">
            <Reveal>
              <p className="eyebrow">What we do</p>
              <h2 id="property-services" className="h2 mt-4">
                Two ways we can help
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-5">
              <Reveal className="card flex gap-5 p-7" delay={0.05}>
                <span className="icon-circle">
                  <KeyRound className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-2xl">Real Estate</h3>
                  <p className="mt-2 text-lg font-semibold text-leaf-ink">Buy • Sell • Invest</p>
                  <p className="mt-2 text-ink-soft">Looking for a home or plot, selling one, or investing locally — talk to us.</p>
                </div>
              </Reveal>
              <Reveal className="card flex gap-5 p-7" delay={0.1}>
                <span className="icon-circle">
                  <LandPlot className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-2xl">Land Development &amp; Property Management</h3>
                  <p className="mt-2 text-ink-soft">Developing land and looking after property on behalf of owners.</p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.12}>
              <a
                href={waLink("Hi Velavan, I'd like to enquire about properties.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold mt-8 w-full xs:w-auto"
              >
                <WhatsAppIcon className="size-5" />
                Enquire on WhatsApp
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
