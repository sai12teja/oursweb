# SYNQENTRA — Design Direction

Companion to [UI-STYLING.md](UI-STYLING.md). That file documents *how the system
is built*; this one records *the design decisions and references* behind the
premium pass on the existing sections.

> **Research note.** Mobbin MCP connected; the references below are specific
> Mobbin section screens (web) pulled this session, cited by site name + link.

## 1. Mobbin references per section

### Services / features cards
- [Aboard — features grid](https://mobbin.com/sites/sections/2385f307-1f61-4ae2-86ba-82c4456f1573) — **primary**. Dark 3×2 grid; each card: rounded-square icon chip (tinted), bold title, muted 2-line body, hairline border + soft shadow, even gaps.
- [Jitter — feature pairs](https://mobbin.com/sites/sections/a0b1fcee-ed8b-4709-a230-d750ca54c280) — soft circular icon chip, generous whitespace, strong title/body hierarchy.
- [Fibery — compact feature list](https://mobbin.com/sites/sections/3f148051-6eff-401c-bc33-113cc1d2e964) — small coloured icon tiles, tight 4-col rhythm.
- **Borrow:** consistent card padding, a tinted icon chip, hairline border + soft shadow, equal gaps, 2-line body cap.

### Pricing
- [Zendesk — plan row](https://mobbin.com/sites/sections/ce2647e2-7b63-4ef9-a35e-5d676312f03d) — **primary**. "Most popular" ribbon tab sits on top of the highlighted card, which carries a solid border; clean price typography.
- [Dovetail — plans](https://mobbin.com/sites/sections/623b2b4a-9071-4717-ae9b-8ea2494df43f) — "Most popular" badge, lightly tinted highlighted card.
- [Clerk — tiered feature table](https://mobbin.com/sites/sections/6716a237-837a-4634-8aa7-c0592e15e2f6) — free/pro columns, check-list features, enterprise split.
- **Borrow:** a "Recommended" ribbon tab on the highlighted engagement model + stronger border/elevation; clean price lockup (ours is "Custom / by proposal").

### Testimonials
- [Cursor — quote grid](https://mobbin.com/sites/sections/146dd81b-925f-479d-b55c-2677c86f2fdd) — **primary**. 3-col muted quote cards; avatar + name + role pinned to the card bottom.
- [Cursor — logo quote cards](https://mobbin.com/sites/sections/a433390e-b486-4bf1-9c7a-aa13f60dec7b) — company logo top, quote, avatar+role, arrow link.
- [Cake Equity — avatar-top cards](https://mobbin.com/sites/sections/1f069a30-ced8-4c27-883a-676e1668da37) — avatar+name+role at top, tinted card.
- **Borrow:** quote card with avatar + name + role, muted card bg, generous padding, consistent quote measure.

### Process / steps
- [Railway — "How the program works"](https://mobbin.com/sites/sections/35a42526-d3b6-4e26-abf7-47667d6e7479) — **primary**. Numbered circle badges connected by a vertical **rail line**, title + muted body per step, on a bordered dark card. This is the timeline rail to build.
- [Escape Cafe — 01/02/03 row](https://mobbin.com/sites/sections/68d54554-65f5-4fd2-a974-c30e7c9eaffc) — horizontal numbered steps with a top rule.
- [Kastle — "How it works" heading](https://mobbin.com/sites/sections/a14eaef1-524c-4927-bc6f-ab54dd2aecff) — eyebrow pill + serif display + short sub.
- **Borrow:** Railway's numbered circle + connecting rail; keep our horizontal accordion but add the connector + badge treatment.

### Footer
- [Maze — columns + newsletter + social](https://mobbin.com/sites/sections/43b8823a-7002-4bd5-a23d-88673d35492a) — **primary**. Link columns, newsletter card with a "Follow us" social row grouped beside it, big wordmark.
- [Zendesk — 5-column footer](https://mobbin.com/sites/sections/2e8bfe6a-f94b-4f8a-84f5-7fd518da9598) — dense link columns, newsletter row, social icons, calm legal bar.
- [In Common With — editorial footer](https://mobbin.com/sites/sections/f1844604-7696-4970-b30e-43a7669e9ee1) — generous column gaps, quiet type.
- **Borrow:** group "Follow us" social near the newsletter (Maze), keep the big wordmark + calm bottom bar (ours already matches).

### Overall direction (unchanged)
Dark canvas + one saturated accent + generous whitespace + restrained motion —
the Linear/Vercel register the brand layer already targets.

## 2. Deep section pass (one commit each, before/after in `qa/`)

| Section | Mobbin ref | What changed |
|---------|-----------|--------------|
| Pricing | Zendesk/Dovetail | "Recommended" ribbon on the highlighted card; "Custom" + muted caption lockup; features above CTA; zeroed the template's 80/68px margins so rhythm is tight and CTAs align |
| Services | Aboard | Resting cards get a defined edge + soft shadow; icon chips tinted cobalt with an inner glow (were flat-dark until hover) |
| Testimonials | Cursor | Short cobalt accent replaces the faint full-width purple divider; tightened rhythm; hierarchy (bold headline → muted quote → ice label) |
| Process | Railway | Numbered badges stacked above titles + a horizontal connector rail so the 3 steps read as one timeline (desktop; swiper below 1200px) |
| Footer | Maze/Zendesk | Column headers → small uppercase labels; social row (added earlier) grouped in the brand column |

**Visual QA harness:** reduced-motion + injected CSS that disables the fixed
aurora/grain/vignette layers and un-pins the GSAP section heights, so
element/viewport screenshots render clean instead of the composited garble that
full-page scroll shots produced. Before/after pairs at 390 and 1440 live in
`qa/` (gitignored). No horizontal scroll at 360/390/768/1024/1280/1536.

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
