# SYNQENTRA — UI & Styling Guide

How the site looks, where each style lives, and how to change it safely.

## 1. How styling is layered

Stylesheets load in this order from `index.html`. Later files win.

| # | File | Role | Edit? |
|---|------|------|-------|
| 1 | Google Fonts link (Manrope + Inter) | Brand fonts | Change in `index.html` |
| 2 | `public/assets/font/fonts.css` | Template fonts (Bai Jamjuree, DM Sans) | Rarely |
| 3 | `public/assets/icons/icomoon/style.css` | Icon font (`icon-*`) | No |
| 4 | `bootstrap.min.css`, `swiper-bundle.min.css`, `animate.min.css`, `odometer.min.css`, `nice-select.css` | Vendor CSS | No |
| 5 | `public/assets/css/styles.css` | Agentra base theme (9,100 lines) | Avoid |
| 6 | `public/assets/css/synqentra-brand.css` | **SYNQENTRA brand layer** | **Yes — put changes here** |
| 7 | `src/chat-widget.css` | Chat widget (imported by `ChatWidget.jsx`) | Yes |

**Rule:** do not edit `styles.css`. Override it in `synqentra-brand.css`, which
re-skins the template through CSS variables and a few additive rules.

Page markup is injected as raw HTML from `src/pages/html/*.html`
(see `src/Page.jsx`), so all styling is plain global CSS classes. There are no
CSS modules, Tailwind or styled-components.

## 2. Colour

### Brand tokens (`synqentra-brand.css`)

| Token | Value | Use |
|-------|-------|-----|
| `--sq-obsidian` | `#080B14` | Deepest background, `theme-color` |
| `--sq-graphite` | `#111827` | Dark surface, title text |
| `--sq-cobalt` | `#315EFB` | Primary accent, focus ring |
| `--sq-ice` | `#8AB4FF` | Light accent, gradient start |
| `--sq-peri` | `#C7D2FE` | Soft tint |
| `--sq-porcelain` | `#F5F7FC` | Light surface |
| `--sq-deep` | `#172554` | Gradient end, deep blue |
| `--sq-steel` | `#64748B` | Muted text and borders |
| `--sq-glow` | cobalt box-shadow | Button hover glow |

### Template tokens remapped by the brand layer

| Token | Template value | SYNQENTRA value |
|-------|---------------|-----------------|
| `--ai-startup-blue` | `#5C57E7` | `#315EFB` |
| `--ai-startup-gradient` | purple → blue | `linear-gradient(90deg, #8AB4FF 0%, #315EFB 52%, #172554 100%)` |
| `--ai-agency-orange` | `#FC7028` | `#315EFB` |
| `--ai-startup-light-dark` | `#131313` | `#0B1220` |

### Template tokens left unchanged (`styles.css` `:root`)

| Token | Value | Use |
|-------|-------|-----|
| `--white` / `--black` | `#FFFFFF` / `#000000` | Base |
| `--ai-agency-gray` | `#F2F2F2` | Light panels |
| `--color-title` | `#111827` | Headings |
| `--color-paragraph` | `#71717A` | Body text |
| `--color-text-1` … `-5` | white at 50–75% alpha | Text on dark |
| `--color-border-1` … `-8` | low-alpha lines | Borders |
| `--color-bg-1` … `-3` | tints | Subtle fills |

Utility classes: `.color-title`, `.color-paragraph`, `.color-white`, `.color-text-3`.

## 3. Typography

| Role | Font | Set by |
|------|------|--------|
| Headings, `.title`, `.sub-title`, `.ff-2` | **Manrope** 400–800 | brand layer |
| Body | **Inter** 400–700 | brand layer |
| `p`, `a`, form fields, captions | Bai Jamjuree / DM Sans | base theme (see §9) |
| Icons | icomoon | `icon-*` classes |

### Type scale (fluid, from `styles.css`)

| Class / tag | Size | Line height |
|-------------|------|-------------|
| `h1`, `.h1` | `clamp(48px, 4.17vw, 60px)` | `clamp(56px, 4.51vw, 65px)` |
| `h2`, `.h2` | `clamp(32px, 3.47vw, 50px)` | `clamp(40px, 3.96vw, 57px)` |
| `h3`, `.h3` | `clamp(18px, 1.53vw, 22px)` | `clamp(26px, 2.22vw, 32px)` |
| `h4`, `.h4` | `clamp(18px, 1.39vw, 20px)` | `clamp(26px, 2.08vw, 30px)` |
| `h5`, `.h5` | `18px` | `clamp(26px, 1.94vw, 28px)` |
| `.text-title-1` … `-4` | 18–24, 22–30, 28–40, 24–35 px | fluid |
| `.text-body-1` / `-2` | 16–20 / 16–18 px | `26px` |
| `.text-caption` | `14px` | `100%` |
| body, `p` | `16px` | `26px` |
| `.fs-70` / `.fs-75` | up to 70 / 75 px | — |

Weights: `.fw-4` … `.fw-8`. Line heights: `.lh-35`, `.lh-50`, `.lh-72`, `.lh-80`, `.lh-100`.
Heading letter-spacing is `-0.03em` (base) with `-0.012em` on brand selectors.

## 4. Layout and spacing

- **Grid:** Bootstrap 12-column (`.row`, `.col-*`) plus `.grid-2/3/4/6` and
  `[data-grid="grid-1…7"]` (30px gap).
- **Container:** `.container` is `max-width: 1320px` with 15px side padding.
  Width variants: `.w-975`, `.w-1220`, `.w-1222`, `.w-1302`, `.w-1690`, `.w-1692`, `.w-1810`.
- **Section padding:** `.flat-spacing-1` … `-9`. Typical values are 130px top
  and bottom on desktop, 80px below 1440px, 60px below 992px.
- **Utilities:** `.mt-20`, `.mt-30`, and similar margin, padding and gap helpers
  (`styles.css` lines 1016–1195).

### Breakpoints

| Width | Meaning |
|-------|---------|
| `≥ 1600px` | Wide desktop |
| `≥ 1440px` / `≤ 1439px` | Desktop / laptop |
| `≥ 1200px` / `≤ 1199px` | Laptop / small laptop |
| `≥ 992px` / `≤ 991px` | Tablet landscape (most-used breakpoint) |
| `≥ 768px` / `≤ 767px` | Tablet portrait / mobile |
| `≥ 576px` / `≤ 575px` | Small mobile |

### Shape, shadow, motion defaults

| Property | Common values |
|----------|---------------|
| Radius | `20px` (cards, buttons), `14px` (inputs, small cards), `10px`, `50%`, `999px` (pills) |
| Shadow | `10px 4px 60px 0 rgba(181,181,181,.2)` for cards, `--sq-glow` for buttons |
| Transition | `all 0.3s ease` (default), `0.5s ease`, `1s cubic-bezier(0.63, 0.25, 0.25, 1)` for reveals |
| z-index | header `999`, chat widget `99999` |

## 5. Components

### Buttons — `.tf-btn`

```html
<a href="/contact" class="tf-btn style-big">
  <span class="text-btn">Get started</span>
  <i class="icon-arrow-right icon-btn"></i>
</a>
```

Base: flex row, `11px 25px` padding, `20px` radius, uppercase 14px/700 label,
gradient fill. On hover a cobalt fill sweeps in from the left, the label nudges
right, and the icon slides out. The brand layer adds a 2px lift and a cobalt glow.

| Modifier | Effect |
|----------|--------|
| `.style-big` | Larger padding, 16px label |
| `.style-w-full` | Full width, centred |
| `.style-color-black` | Black fill, gradient on hover |
| `.style-color-white` / `-white-2` | White fill, blue or dark label |
| `.style-color-2` | Grey pill, 30px radius |
| `.style-color-bg-1` | Tinted fill with border |
| `.style-border` | Transparent with outline |
| `.style-gradient-2` | Stronger inner highlight |

Related: `.tf-btn-arrow` (50px round arrow button, `.style-2` for a square
variant) and `.tf-btn-reply` (inline text link).

### Other component families (`styles.css`)

| Area | Classes |
|------|---------|
| Header / nav | `.header`, `.header-fixed`, `.header-sticky`, `.box-nav-menu`, `.menu-item`, `.mobile-button`, `.pop-up-nav-mobile` |
| Hero | `.wg-hero-area`, `.page-title`, `.breadkcum` |
| Section headings | `.heading-section` (`.sub-title`, `.title`, `.style-center`, `.style-white`) |
| Services | `.section-services`, `.services-item`, `.services-item-2`, `.box-services-icon` |
| Features | `.section-features`, `.features-card`, `-2`, `-3` |
| Projects | `.project-item`, `.project-list-item`, `.section-project-details` |
| Pricing | `.section-pricing`, `.pricing-item` (toggle `.pricing-switch` is hidden) |
| Testimonials | `.section-testimonials`, `.tes-item` (`.rating` is hidden) |
| Team | `.team-card` |
| Process / FAQ | `.process-item`, `.process-accordion-item`, `.wg-according`, `.according-item` |
| Blog | `.post-grid`, `.post-list-small`, `.meta-post`, `.sidebar-content`, `.comment-item` |
| Forms | `.form-contact`, `.form-comment`, `.form-newsletter`, `.nice-select`, `.input-check-box` |
| Widgets | `.wg-cta`, `.wg-fun-fact`, `.counter-item`, `.wg-quote-2`, `.wg-download`, `.wg-404` |
| Marquee | `.marque-text-item`, `.infiniteSlide-app` (`.brand-marque` is hidden) |
| Footer | `.footer`, `.footer-content`, `.item-social` |
| Misc | `.progress-wrap` (go-to-top), `.spinner-circle` (preloader), `.modal-sidebar` |

### Icons

Icomoon font, used as `<i class="icon-NAME"></i>`. Available names:

`advanced`, `ai-chatbot`, `ai-chip`, `ai-head`, `ai-powered`, `ai-saas`,
`ai-search`, `ai-translate`, `arrow-left-2`, `arrow-right`, `arrow-right-2`,
`arrow-up-right`, `certified-award`, `check`, `chevron-down`, `chevron-right`,
`close`, `cloud-based`, `computer-vision`, `fb`, `grid`, `ig`, `in`,
`intelligent`, `machine`, `machine-learning`, `map-pin`, `natural-language`,
`phone-outgoing`, `seamless`, `search`, `send`, `sidebar`, `sparkle`,
`sparkle-2`, `sparkle-3`, `star`, `union-1`, `union-2`, `union-3`,
`voice-assistant`, `x`.

### Chat widget (`src/chat-widget.css`)

Fixed bottom-right, scoped under `.agentra-chat` with `ac-` prefixed classes:
`.ac-launcher` (58px round button), `.ac-panel` (370 × 520px max), `.ac-header`,
`.ac-body`, `.ac-msg` + `.ac-user` / `.ac-assistant`, `.ac-typing`, `.ac-quick`,
`.ac-input`, `.ac-form` (booking form), `.ac-book`.

It carries its own palette, separate from the site tokens:

| Use | Value |
|-----|-------|
| Accent gradient | `linear-gradient(135deg, #7b5cff 0%, #4b2fd6 100%)` |
| Panel background | `#15131f` |
| Bubble / input background | `#262235` |
| Text | `#e7e4f1`, muted `#8a84a0` |
| Error | `#ff6b6b` |
| Online dot | `#4ade80` |

## 6. Themes

| Class on `<main id="wrapper">` | Effect | Used by |
|-------------------------------|--------|---------|
| *(none)* | Light theme | 17 pages |
| `.body-style-dark-2` | Dark surface (`--ai-startup-light-dark`), white headings | `ai-startup-dark` |
| `.body-style-dark` | Pure black background, white paragraphs | defined, not currently used |
| `.section-style-dark` | Forces one section to black | per section |

There is no light/dark toggle. Theme is fixed per page.

## 7. Motion

| Hook | What it does | Driven by |
|------|--------------|-----------|
| `wow fadeInUp` + `data-wow-delay` | Fade up on scroll | WOW.js + `animate.min.css` |
| `.tf-animate-1` … `-4` | Clip-path reveal, gains `.active-animate` in view | `gsapAnimation.js` |
| `.split-text` | Per-word / per-line text reveal | GSAP SplitText |
| `.hover-img` | Image zoom on hover | CSS |
| `data-speed`, parallax classes | Image parallax (off below 767px) | GSAP |
| `data-to`, `.counter-item` | Count-up numbers | odometer / countTo |
| `data-clone`, `.infiniteSlide-app` | Marquee | infiniteslide |
| `data-preview`, `data-tablet`, `data-mobile`, `data-space*` | Slides per view and gaps | Swiper via `carousel.js` |
| Keyframes | `float`, `morph`, `ripple`, `rotate-2`, `spin`, `ac-in`, `ac-blink` | CSS |

`carousel.js`, `gsapAnimation.js` and `main.js` are re-run on every route change
by `src/agentra-init.js`, because pages are swapped client-side.

## 8. Accessibility and finishing touches (brand layer)

- Visible focus ring: 2px cobalt outline, 2px offset, on links, buttons and fields.
- `prefers-reduced-motion` disables smooth scroll and card/button transitions.
- Text selection is cobalt on white. Scrollbar thumb is a cobalt gradient.
- Logo height is fixed at 32px (28px below 576px) with a drop shadow for contrast.
- Cards (`.box-service`, `.box-pricing`, `.box-team`, `.box-blog`, `.project-item`) lift 6px on hover.

## 9. Known inconsistencies

These were leftovers from the template rebrand. Most are now fixed in the brand
layer; the remaining two are cosmetic.

1. ~~Buttons and accents use the old purple gradient.~~ **Fixed.** `.tf-btn` and
   friends read `--sq-fill`; the last leak (inactive `.swiper-pagination-bullet`,
   `rgba(92,87,231,.3)`) is now overridden to cobalt in the brand layer.
2. ~~Paragraphs and links do not use Inter.~~ **Fixed.** `p`, `a` and the
   caption/form selectors are forced to Inter in the brand layer's typography block.
3. ~~`fonts.css` `&amp;` in the `@import` URL.~~ **Moot.** `fonts.css` was dropped
   from `index.html`; fonts now load from the Google Fonts link (Manrope + Inter).
4. ~~Chat widget is purple.~~ **Fixed.** `src/chat-widget.css` `--ac-fill` now
   derives from `--sq-cobalt` / `--sq-cobalt-press`.
5. **Undefined CSS variables** are referenced in `styles.css`: `--text`,
   `--primary`, `--main`, `--paragraph`, `--border`, `--line`, `--line-8`,
   `--secondary-2`, `--digital-marketing-black`, `--digital-marketing-blue`,
   `--seo-purple`, `--seo-marketing-pink`, `--branding-agency-purple`.
   Rules using them fall back to inherited or initial values.
6. **Scrollbar rules conflict.** The base theme hides the body scrollbar
   (`body::-webkit-scrollbar { display: none }`), so the branded scrollbar only
   shows on inner scroll containers.

## 10. How to make common changes

| Goal | Do this |
|------|---------|
| Change the accent colour | Edit `--ai-startup-blue`, `--ai-startup-gradient` and `--sq-cobalt` in `synqentra-brand.css` |
| Change fonts | Update the Google Fonts link in `index.html` and the two `font-family` rules in the brand layer |
| Restyle a component | Add an override in `synqentra-brand.css` using the same selector |
| Hide a template section | `display: none !important` in the brand layer (see `.brand-marque`) |
| Edit page content | Edit the fragment in `src/pages/html/` |
| Restyle the chatbot | Edit `src/chat-widget.css` |
