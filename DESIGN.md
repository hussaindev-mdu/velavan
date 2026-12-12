# DESIGN.md — Velavan Solar Energy & Properties (v2, multi-page)

**Reference:** Apple's DESIGN.md (awesome-design-md) for structure — photography-first, full-bleed
bands alternating light and dark, chrome that recedes, one accent colour, generous whitespace —
warmed with the cream/serif editorial tone of the `claude` reference. Colours come from the logo.

**Audit of v1 (why this rewrite):** logo shown inside a hard white chip; hero overlay too heavy
(video looked dull); display type (Zilla Slab) felt clumsy at large sizes; one long page; the
`backdrop-filter` on the header trapped the fixed mobile sheet. All addressed below.

**Mode:** Persuade. Calm, confident, premium; lots of air. Local, respectful, never salesy.

---

## 1. Colour

| Token | Hex | Use |
|---|---|---|
| `navy` | `#0B2A6F` | headings, body ink, dark bands, CTA band, overlays |
| `navy-deep` | `#071C4D` | footer, pressed states |
| `ink-soft` | `#3A4A72` | secondary text (8.3:1 cream, 8.7:1 white) |
| `gold` | `#F2B705` | primary buttons, gold on navy (7.3:1), icon circles |
| `gold-deep` | `#D99A00` | button hover, rules, icons (non-text) |
| `gold-ink` | `#8F6500` | gold **text** on cream/white — eyebrows (4.9:1 / 5.2:1) |
| `leaf` / `leaf-ink` | `#2E8B1E` / `#236B17` | checkmarks / green text (6.2:1) |
| `cream` | `#FFF8EC` | default ground |
| `white` | `#FFFFFF` | alternate ground |
| `hairline` | `#E9DDC6` | borders |

Section grounds alternate **cream → white → navy**. Never grey text. No purple, no gradient text.

## 2. Typography

- Display: **Fraunces** (variable) — 600 for h1/h2/h3. Soft, warm, premium serif.
- Body/UI: **Manrope** (variable) — 400 body, 600 buttons/labels, 700 eyebrows.
- (Tamil line removed from the hero at the client's request.)

| Role | Size | Leading | Tracking |
|---|---|---|---|
| Hero H1 | clamp(2.5rem, 1.6rem + 2.6vw, 4rem) → 40px phone, 64px max | 1.05 | -0.02em |
| Page title (header) | clamp(2.25rem, 1.6rem + 2vw, 3.5rem) | 1.08 | -0.02em |
| H2 | clamp(1.875rem, 1.4rem + 1.6vw, 2.75rem) | 1.12 | -0.015em |
| H3 | 1.25rem → 1.375rem | 1.3 | -0.01em |
| Lead | 1.0625rem → 1.1875rem | 1.6 | 0 |
| Body | 1rem (min 16px) | 1.65 | 0 |
| Eyebrow | 0.75rem, 700, uppercase | 1 | 0.16em |

Eyebrow (client requirement): small gold uppercase label above every section heading,
`gold-ink` on light grounds, `gold` on navy. Hero H1 max two lines. Body measure ≤ 68ch.

## 3. Spacing & layout (8px scale)

8, 16, 24, 32, 40, 48, 64, 80, 96, 128.
- Section padding: 96px desktop / 64px phone.
- Eyebrow → H2: 16px. H2 → lead: 16px. Heading block → content: 48px desktop / 40px phone.
- Container 1200px; gutters 20 / 32 / 40px. Equal edges.
- **Navbar layer:** fixed, `z-50`, 80px tall. Every page's content starts below it; nothing ever
  sits under the navbar or the logo.

## 4. Shape & depth

Radius 8px (buttons, inputs), 16px (cards, media), full (icon circles, floating buttons).
Cards: 1px hairline border, white on cream (cream on white), hover = lift 2px +
`0 12px 32px -12px rgb(11 42 111 / .18)`. Icons sit in a 48px **gold circle** with navy glyph.

## 5. Components

- **Navbar:** transparent over the home hero with navy text — the top band of the hero is kept
  bright (navy overlay masked out, thin cream fade) so the full-colour transparent logo reads on
  the sunrise sky. Cream/85 + `backdrop-blur` + hairline after scrolling and on inner pages.
  NavLink active = 2px gold underline. Gold "Get Free Quote" lifts 1px on hover. The mobile sheet
  is a *sibling* of the header (never inside a backdrop-filtered element); closes on navigation/Esc.
- **Page header (inner pages):** hero-poster image, light navy gradient left → transparent,
  eyebrow + title + one line in cream; top padding clears the navbar.
- **Buttons:** 48px tall, 8px radius, 600 weight. Gold (primary), navy, outline.
- **CTA band** before every footer: navy, "Ready to switch to solar?" + area line + Call + WhatsApp.
- **Footer:** white ground under the navy CTA band (keeps the transparent logo legible); page links; contact; ©.
- **Floating:** WhatsApp bottom-right everywhere; Call bottom-left on phones.

## 6. Motion

- Home hero: scroll-scrubbed frames (GSAP ScrollTrigger, 300vh, scrub 0.6). Text blocks:
  0–30%, 33–63%, 66–100%; outgoing block fades out (0.25s) **before** the incoming block fades in
  (0.3s delay) — never two blocks visible.
- Page transitions: opacity fade (Framer Motion `AnimatePresence mode="wait"`).
- Section reveals: opacity + 16px rise, 0.6s, `[0.22,1,0.36,1]`, once.
- 3D panel on /capacities eases toward the cursor.
- `prefers-reduced-motion`: looping muted video hero, no transforms, no 3D.

## 7. Imagery

Client assets only: transparent logo, hero video and stills taken from it. No stock photos (none
could be verified). No invented claims, stats, prices or reviews.

## 8. Content

"Velavan" everywhere. Service area: **Vriddhachalam & Cuddalore District only.**
Phone +91 97916 77943, WhatsApp 919791677943.
