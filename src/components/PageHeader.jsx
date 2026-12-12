import { asset } from '../lib/site.js'

/** Compact header for inner pages: a still from the hero video, light navy wash on the left. */
export default function PageHeader({ eyebrow, title, line, frame = 1, position = '70% 50%' }) {
  const n = String(frame).padStart(3, '0')
  const mobileN = String(Math.max(1, Math.round(frame / 2))).padStart(3, '0')
  return (
    <header className="bg-cream pt-20">
      <div className="on-dark relative isolate overflow-hidden bg-navy">
      <picture>
        <source media="(min-width: 768px)" srcSet={asset(`frames/desktop/frame_${n}.webp`)} />
        <img
          src={asset(`frames/mobile/frame_${mobileN}.webp`)}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          style={{ objectPosition: position }}
          fetchPriority="high"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(to right, rgb(11 42 111 / 0.78) 0%, rgb(11 42 111 / 0.6) 32%, rgb(11 42 111 / 0.22) 58%, rgb(11 42 111 / 0) 78%)',
        }}
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-navy-deep/30 to-transparent" />
      <div className="wrap flex min-h-[260px] flex-col justify-center py-14 md:min-h-[320px] md:py-20">
        <div className="max-w-[40rem] text-cream [text-shadow:0_1px_2px_rgb(7_28_77/0.35),0_8px_28px_rgb(7_28_77/0.35)]">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] leading-[1.08] tracking-[-0.02em]">{title}</h1>
          {line && <p className="lead mt-4 max-w-[34rem] text-cream/90">{line}</p>}
        </div>
      </div>
      </div>
    </header>
  )
}
