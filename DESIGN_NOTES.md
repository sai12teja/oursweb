# SYNQENTRA — Design Direction

Companion to [UI-STYLING.md](UI-STYLING.md). That file documents *how the system
is built*; this one records *the design decisions and references* behind the
premium pass on the existing sections.

> **Research note.** The Mobbin MCP was unreachable during this session
> (server reported "not connected" across repeated retries), so the references
> below are named directional benchmarks from well-known premium B2B/AI product
> sites rather than live Mobbin citations. Re-run the Mobbin research when the
> connector is available and swap in the specific screens.

## 1. Reference direction (3–5 benchmarks)

| Area | Benchmark direction | What we borrow |
|------|--------------------|----------------|
| Overall / dark canvas | **Linear**, **Vercel** | Near-black canvas, one saturated accent, generous whitespace, restrained motion |
| Hero | **Framer**, **Linear** | Oversized display headline, tight tracking, single primary CTA, subtle depth behind the figure |
| Features / services | **Stripe**, **Resend** | Bordered cards on dark, soft shadow, icon chip, hover lift, equal gaps |
| Process / steps | **Stripe** docs, **Mintlify** | Numbered badges on a connecting rail, one active step emphasised |
| Pricing | **Linear**, **Raycast** | One highlighted plan, quiet secondary plans, clean feature list |
| Footer | **Vercel**, **Resend** | Column groups, newsletter, social row, calm bottom bar |

These match the brief's request for premium web references; they're the honest
basis for the direction until Mobbin can be re-queried.

## 2. Palette — keep the cobalt brand tokens

No colour changes. The system lives in `synqentra-brand.css` §1 and is
authoritative. Summary:

- **Canvas:** obsidian `#080B14` → surface ladder `#0B1220 / #111827 / #182033`.
- **Accent fill:** cobalt `#315EFB` → press `#2548D6` (`--sq-fill`). Cobalt is a
  *fill* colour; accent **text** on dark uses ice `#8AB4FF`.
- **Text on dark:** `#E8ECF6`, muted `#94A3B8` (both ≥ AA on the surfaces).
- **Lines:** `rgba(199,210,254,.10)` hairline, `.22` strong.

## 3. Typography

- **Display:** Manrope 600–800, tracking `-0.03em` (h1/h2), `text-wrap: balance`.
- **Body:** Inter 400–600, `text-wrap: pretty`, paragraphs capped ~`65ch`.
- **Fluid sizes** via `clamp()` (already in `styles.css` + brand overrides); h1
  floored lower so it doesn't wrap to four lines on a phone.
- Line-height: **1.08–1.2** headings, **1.5–1.7** body. Numerals tabular on
  counters and prices.

## 4. Spacing & shape

- **Section rhythm:** one fluid value `clamp(64px, 8vw, 128px)` top & bottom
  (`--sq-section`), replacing the template's 130/80/60 steps — 56–72px effective
  on mobile, up to 128px desktop. Matches the brief's 96–128 / 56–72 target.
- **Gap scale:** 8 / 16 / 24 / 32 / 48 (`--sq-gap` fluid for grids).
- **Radius:** 20px cards/buttons, 14px inputs, 999px pills.
- **Shadow:** soft long-throw on obsidian (`10px 4px 60px rgba(8,11,20,.5)`),
  cobalt glow on interactive lift (`--sq-glow`).

## 5. Motion

- **Scroll reveal:** masked heading rise + clip reveals, expo ease
  `cubic-bezier(.16,1,.3,1)`, 500–900ms, staggered.
- **Hover:** cards lift 4–6px with a cobalt shadow; buttons lift 2px + glow, the
  arrow nudges 4px. Pointer-only (`@media (hover:hover)`).
- **Ambient:** slow cobalt aurora + grain + vignette on every dark page; hero
  and dark cards carry a cursor-tracking light.
- **Budget:** 180–600ms. Everything collapses under `prefers-reduced-motion`.

## 6. This pass — what changed vs. already-premium

The WIP already delivered a glass navbar, cinematic dark canvas, hero depth,
spotlight cards, elevated pricing, and scroll-linked parallax. This pass adds
the remaining gaps rather than re-styling finished work:

- **Process** → real numbered badges on a connecting rail (was plain `01/02/03`).
- **Footer** → social links row (was missing).
- **Performance** → the framer-motion islands are lazy-loaded (code-split) to
  cut the main bundle.

Sections left as-is because they already meet the bar: hero, navbar, features,
services, stats (count-up), pricing (highlighted plan), testimonials. Noted so
the decision is explicit, not an oversight.
