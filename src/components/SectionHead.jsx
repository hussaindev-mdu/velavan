import Reveal from './Reveal.jsx'

/** Eyebrow + heading + optional lead. `split` puts the lead beside the heading on desktop. */
export default function SectionHead({ id, eyebrow, title, children, split = false, center = false, className = '' }) {
  if (split) {
    return (
      <Reveal className={`grid gap-4 md:grid-cols-12 md:items-end md:gap-10 ${className}`}>
        <div className="md:col-span-7">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={id} className="h2 mt-4">
            {title}
          </h2>
        </div>
        {children && <div className="lead max-w-[56ch] text-ink-soft md:col-span-5 [.on-dark_&]:text-cream/85">{children}</div>}
      </Reveal>
    )
  }
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-[44rem] ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="h2 mt-4">
        {title}
      </h2>
      {children && <div className="lead mt-4 text-ink-soft [.on-dark_&]:text-cream/85">{children}</div>}
    </Reveal>
  )
}
