import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import * as m from 'motion/react-m'
import { ArrowRight, ChevronDown } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { useIsDesktop, usePrefersReducedMotion } from '../lib/useMedia.js'
import { asset, waLink } from '../lib/site.js'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const FRAME_SETS = {
  desktop: { dir: 'frames/desktop', count: 120 },
  mobile: { dir: 'frames/mobile', count: 60 },
}
const frameUrl = (set, i) => asset(`${FRAME_SETS[set].dir}/frame_${String(i + 1).padStart(3, '0')}.webp`)

/** Frame 0 first, then coarse-to-fine so early scrubbing already has nearby frames. */
function loadOrder(count) {
  const order = [0]
  const seen = new Set(order)
  for (const stride of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < count; i += stride) {
      if (!seen.has(i)) {
        seen.add(i)
        order.push(i)
      }
    }
  }
  return order
}

/** Text windows (scroll progress). Outside every window no text shows, so one block fully leaves before the next arrives. */
const WINDOWS = [
  [0, 0.3],
  [0.33, 0.63],
  [0.66, 1.01],
]
const phaseAt = (p) => WINDOWS.findIndex(([a, b]) => p >= a && p < b)

const MAX_CANVAS_PIXELS = 2_600_000 // frames are 1600px wide; more canvas pixels add memory, not detail
const BEHIND = 6 // decoded frames kept behind the scroll direction
const AHEAD = 10 // …and ahead of it
const MAX_DECODING = 3

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const isDesktop = useIsDesktop()
  const set = isDesktop ? 'desktop' : 'mobile'
  const [framesFailed, setFramesFailed] = useState(() => typeof createImageBitmap !== 'function')
  const mode = reduced || framesFailed ? 'video' : 'scrub'

  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  // Memory model: every frame is kept only as its compressed WebP Blob (~60 KB each).
  // A small sliding window around the scroll position is decoded into ImageBitmaps and released as it moves on.
  const blobsRef = useRef([])
  const bitmapsRef = useRef(new Map())
  const pendingRef = useRef(new Set())
  const genRef = useRef(0)
  const drawnRef = useRef(-1)
  const targetRef = useRef(0)
  const dirRef = useRef(1)
  const [phase, setPhase] = useState(0)
  const [firstFrameReady, setFirstFrameReady] = useState(false)

  const draw = useCallback((force = false) => {
    const canvas = canvasRef.current
    const bms = bitmapsRef.current
    if (!canvas || !bms.size) return
    const t = targetRef.current
    let idx = -1
    let best = Infinity
    for (const i of bms.keys()) {
      const d = Math.abs(i - t)
      if (d < best) {
        best = d
        idx = i
      }
    }
    if (idx < 0 || (!force && idx === drawnRef.current)) return
    const bm = bms.get(idx)
    const ctx = canvas.getContext('2d', { alpha: false })
    const cw = canvas.width
    const ch = canvas.height
    const scale = Math.max(cw / bm.width, ch / bm.height)
    const w = bm.width * scale
    const h = bm.height * scale
    ctx.drawImage(bm, (cw - w) / 2, (ch - h) / 2, w, h)
    drawnRef.current = idx
  }, [])

  const releaseAll = useCallback(() => {
    for (const bm of bitmapsRef.current.values()) bm.close()
    bitmapsRef.current = new Map()
    pendingRef.current = new Set()
    blobsRef.current = []
    drawnRef.current = -1
  }, [])

  const ensureWindow = useCallback(() => {
    const blobs = blobsRef.current
    const bms = bitmapsRef.current
    const pending = pendingRef.current
    const gen = genRef.current
    const c = targetRef.current
    const lo = c - (dirRef.current > 0 ? BEHIND : AHEAD)
    const hi = c + (dirRef.current > 0 ? AHEAD : BEHIND)
    for (const [i, bm] of bms) {
      if ((i < lo || i > hi) && i !== drawnRef.current) {
        bm.close()
        bms.delete(i)
      }
    }
    for (let d = 0; d <= Math.max(c - lo, hi - c) && pending.size < MAX_DECODING; d++) {
      for (const i of [c + dirRef.current * d, c - dirRef.current * d]) {
        if (pending.size >= MAX_DECODING) break
        if (i < lo || i > hi || !blobs[i] || bms.has(i) || pending.has(i)) continue
        pending.add(i)
        createImageBitmap(blobs[i])
          .then((bm) => {
            if (genRef.current !== gen) return bm.close()
            pendingRef.current.delete(i)
            const t = targetRef.current
            if (i < t - AHEAD - 2 || i > t + AHEAD + 2) {
              bm.close()
            } else {
              bitmapsRef.current.set(i, bm)
              if (Math.abs(i - t) < Math.abs(drawnRef.current - t) || drawnRef.current < 0) draw()
            }
            ensureWindow()
          })
          .catch(() => {
            if (genRef.current === gen) pendingRef.current.delete(i)
          })
      }
    }
  }, [draw])

  // Canvas backing store: CSS size × devicePixelRatio, capped in total pixels; redraw on resize.
  useEffect(() => {
    if (mode !== 'scrub') return
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      let s = Math.min(window.devicePixelRatio || 1, 2)
      if (width * height * s * s > MAX_CANVAS_PIXELS) s = Math.sqrt(MAX_CANVAS_PIXELS / (width * height))
      const w = Math.max(1, Math.round(width * s))
      const h = Math.max(1, Math.round(height * s))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        draw(true) // resizing clears the canvas
      }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [mode, draw])

  // Download every frame as a compressed Blob (frame 1 first, then coarse-to-fine).
  useEffect(() => {
    if (mode !== 'scrub') return
    const gen = ++genRef.current
    const controller = new AbortController()
    releaseAll()
    setFirstFrameReady(false)
    const { count } = FRAME_SETS[set]
    blobsRef.current = new Array(count)
    const order = loadOrder(count)

    const fetchOne = async (i) => {
      const res = await fetch(frameUrl(set, i), { signal: controller.signal })
      if (!res.ok) throw new Error(`frame ${i + 1}: ${res.status}`)
      const blob = await res.blob()
      if (genRef.current !== gen) return
      blobsRef.current[i] = blob
      const t = targetRef.current
      if (i >= t - AHEAD && i <= t + AHEAD) ensureWindow()
    }

    ;(async () => {
      try {
        await fetchOne(order[0])
        const bm = await createImageBitmap(blobsRef.current[order[0]])
        if (genRef.current !== gen) return bm.close()
        bitmapsRef.current.set(order[0], bm)
        draw(true)
        setFirstFrameReady(true)
      } catch (e) {
        if (genRef.current === gen && e?.name !== 'AbortError') setFramesFailed(true)
        return
      }
      let next = 1
      const worker = async () => {
        while (genRef.current === gen && next < order.length) {
          try {
            await fetchOne(order[next++])
          } catch (e) {
            if (e?.name === 'AbortError') return
          }
        }
      }
      await Promise.all(Array.from({ length: 6 }, worker))
    })()

    return () => {
      genRef.current++
      controller.abort()
      releaseAll()
    }
  }, [mode, set, draw, ensureWindow, releaseAll])

  // Scroll → frame (smoothed by scrub) and → text phase.
  useGSAP(
    () => {
      if (mode !== 'scrub') return
      const { count } = FRAME_SETS[set]
      const state = { frame: 0 }
      gsap.to(state, {
        frame: count - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            const next = phaseAt(self.progress)
            setPhase((prev) => (prev === next ? prev : next))
          },
        },
        onUpdate: () => {
          const f = Math.round(state.frame)
          const prev = targetRef.current
          if (f !== prev) {
            targetRef.current = f
            dirRef.current = f > prev ? 1 : -1
            draw()
            ensureWindow()
          }
        },
      })
      const id = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => cancelAnimationFrame(id)
    },
    { dependencies: [mode, set, draw, ensureWindow], scope: sectionRef, revertOnUpdate: true },
  )

  useEffect(() => {
    if (mode === 'video') setPhase(0)
  }, [mode])

  const textShadow = '[text-shadow:0_1px_2px_rgb(7_28_77/0.4),0_10px_32px_rgb(7_28_77/0.45)]'

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className={mode === 'scrub' ? 'relative h-[300vh]' : 'relative h-[100svh] min-h-[620px]'}
    >
      <div className="sticky top-0 h-[100svh] min-h-[560px] w-full overflow-hidden bg-navy">
        <picture>
          <source media="(min-width: 768px)" srcSet={asset('hero-poster.jpg')} />
          <img src={asset('hero-poster-mobile.jpg')} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        </picture>

        {mode === 'scrub' && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${firstFrameReady ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
        {mode === 'video' && (
          <video
            key={set}
            className="absolute inset-0 h-full w-full object-cover"
            src={asset(isDesktop ? 'hero.mp4' : 'hero-mobile.mp4')}
            poster={asset(isDesktop ? 'hero-poster.jpg' : 'hero-poster-mobile.jpg')}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        )}

        {/* Laptop: navy 70% at the far left → 0 by 55%, kept out of the top band so the navbar sits on bright sky. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(to right, rgb(11 42 111 / 0.7) 0%, rgb(11 42 111 / 0.52) 22%, rgb(11 42 111 / 0.22) 42%, rgb(11 42 111 / 0) 55%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 150px)',
            maskImage: 'linear-gradient(to bottom, transparent 0, #000 150px)',
          }}
        />
        {/* Phone: soft navy behind the centred text, starting below the navbar band. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(to bottom, rgb(11 42 111 / 0) 0, rgb(11 42 111 / 0.55) 120px, rgb(11 42 111 / 0.5) 48%, rgb(11 42 111 / 0) 70%)',
          }}
        />
        {/* thin cream fade behind the navbar, light navy fade at the bottom */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream/70 via-cream/25 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep/35 to-transparent" />

        <div className="on-dark relative z-10 flex h-full items-start pt-[132px] md:items-center md:pt-20">
          <div className="wrap">
            <div className={`relative mx-auto grid max-w-[600px] text-center text-cream md:mx-0 md:text-left ${textShadow}`}>
              <PhaseBlock active={phase === 0}>
                <h1 className="text-[clamp(2.25rem,1.5rem+2.8vw,4rem)] leading-[1.05] tracking-[-0.02em]">
                  Power Your Home with the Sun
                </h1>
                <p className="lead mt-5 font-medium text-cream">Energy • Homes • A Brighter Tomorrow</p>
                <div className="mt-8 flex flex-col gap-3 [text-shadow:none] sm:flex-row sm:justify-center md:justify-start">
                  <Link to="/contact" className="btn btn-gold">
                    Get Free Site Inspection
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={waLink("Hi Velavan Solar, I'd like to know more about solar for my home.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline bg-navy/15 text-cream backdrop-blur-[2px]"
                  >
                    <WhatsAppIcon className="size-5" />
                    WhatsApp Us
                  </a>
                </div>
              </PhaseBlock>

              <PhaseBlock active={phase === 1}>
                <p className="font-display text-[clamp(2.25rem,1.5rem+2.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]">
                  Residential <span className="text-gold">•</span> Commercial <span className="text-gold">•</span> Industrial
                </p>
                <p className="lead mt-5 font-medium">Solar systems for homes, shops and factories.</p>
              </PhaseBlock>

              <PhaseBlock active={phase === 2}>
                <p className="font-display text-[clamp(2.25rem,1.5rem+2.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.015em]">
                  1 KW to 10 KW<span className="text-gold">+</span>
                </p>
                <p className="lead mt-5 font-medium">Free site inspection in Vriddhachalam &amp; Cuddalore.</p>
                <div className="mt-8 flex justify-center [text-shadow:none] md:justify-start">
                  <Link to="/contact" className="btn btn-gold">
                    Book Free Inspection
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </PhaseBlock>
            </div>
          </div>
        </div>

        {mode === 'scrub' && (
          <m.div
            aria-hidden="true"
            animate={{ opacity: phase === 0 ? 1 : 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-1 text-xs font-semibold tracking-wide text-cream"
          >
            Scroll
            <ChevronDown className="size-4 motion-safe:animate-[nudge_2.4s_ease-in-out_infinite]" />
          </m.div>
        )}
      </div>
    </section>
  )
}

function PhaseBlock({ active, children }) {
  return (
    <m.div
      inert={!active}
      aria-hidden={!active}
      initial={false}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
      transition={active ? { duration: 0.35, delay: 0.28, ease: [0.22, 1, 0.36, 1] } : { duration: 0.22, ease: 'easeIn' }}
      className={`col-start-1 row-start-1 ${active ? '' : 'pointer-events-none'}`}
    >
      {children}
    </m.div>
  )
}
