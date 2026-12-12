import { useId, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo from '../components/Seo.jsx'
import { FAQS } from '../lib/content.jsx'

// Hairline-divided accordion adapted from 21st.dev accordion components.
export default function Faq() {
  const [open, setOpen] = useState(0)
  const baseId = useId()
  return (
    <>
      <Seo
        title="Solar FAQ"
        description="Answers about on-grid vs off-grid solar, system size, maintenance, installation time and government subsidy eligibility."
      />
      <PageHeader eyebrow="FAQ" title="Common questions" line="Straight answers about going solar." frame={80} />

      <section aria-labelledby="faq-list" className="section bg-cream">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Good to know</p>
            <h2 id="faq-list" className="h2 mt-4">
              Before you go solar
            </h2>
            <p className="lead mt-4 text-ink-soft">
              Have a question that is not here?{' '}
              <Link to="/contact" className="font-semibold text-navy underline decoration-gold-deep decoration-2 underline-offset-4">
                Ask us
              </Link>
              .
            </p>
          </Reveal>
          <Reveal className="md:col-span-8">
            <ul className="divide-y divide-hairline border-y border-hairline">
              {FAQS.map((f, i) => {
                const isOpen = open === i
                const btnId = `${baseId}-q${i}`
                const panelId = `${baseId}-a${i}`
                return (
                  <li key={f.q}>
                    <h3 className="font-sans">
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold leading-snug"
                      >
                        {f.q}
                        <span
                          aria-hidden="true"
                          className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline transition-[transform,background-color] duration-300 ${
                            isOpen ? 'rotate-45 bg-gold' : 'bg-white'
                          }`}
                        >
                          <Plus className="size-4" />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[62ch] pb-6 pr-12 text-ink-soft">{f.a}</p>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
