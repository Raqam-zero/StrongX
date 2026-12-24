# StrongX Design System & Extraction Specification (Sections 1–6)

Extracted directly from `https://strongx.framer.website` production HTML, inline CSS, and Framer `.mjs` bundles (`augiA20Il.jp0nSFYY.mjs`, `Jt8ccmCUpaXt0dpULr5nudwb5uhEf-cxavlDnkrBc7o.DNG84hZ0.mjs`, `shared-lib.CFkjekoc.mjs`, `Xdrpkv2qP.D8XBjKfy.mjs`), plus Headless Chrome CDP inspection at `1440×900`, `1024×900`, `768×1024`, and `390×844`.

---

## 1. Design Tokens

### Color Palette (`:root`)
| Token | Hex | RGB | Role |
|---|---|---|---|
| `--color-yellow-bright` | `#f0dd35` | `rgb(240, 221, 53)` | Primary CTA hover background |
| `--color-yellow` | `#efd915` | `rgb(239, 217, 21)` | Primary brand accent (logo, hero highlight, yellow marquee ribbon, section headings, stat numbers, CTA buttons, utility icons) |
| `--color-yellow-hover` | `#dec912` | `rgb(222, 201, 18)` | Accent pressed/hover |
| `--color-yellow-dark` | `#bfad0d` | `rgb(191, 173, 13)` | Deep accent |
| `--color-yellow-tint` | `#363105` | `rgb(54, 49, 5)` | Dark olive-yellow tint |
| `--color-white` | `#ffffff` | `rgb(255, 255, 255)` | Primary display headlines, white marquee ribbon, service labels, link hover, social icons |
| `--color-off-white` | `#efefef` | `rgb(239, 239, 239)` | Primary body copy & descriptions |
| `--color-gray-100` | `#dcdcdc` | `rgb(220, 220, 220)` | Utility contact links |
| `--color-gray-200` | `#bdbdbd` | `rgb(189, 189, 189)` | Navigation links default |
| `--color-gray-300` | `#989898` | `rgb(152, 152, 152)` | Hamburger bars (`rgb(153, 153, 153)`), secondary muted text |
| `--color-gray-400` | `#7c7c7c` | `rgb(124, 124, 124)` | Subtle labels |
| `--color-gray-500` | `#656565` | `rgb(101, 101, 101)` | Muted metadata |
| `--color-surface` | `#1a1a1a` | `rgb(26, 26, 26)` | Sticky header bottom border |
| `--color-divider` | `#262626` | `rgb(38, 38, 38)` | Header horizontal & 60° diagonal hairlines |
| `--color-surface-dark` | `#121212` | `rgb(18, 18, 18)` | Button text, marquee text (`rgb(13, 13, 13)`), mobile drawer info card |
| `--color-dropdown-bg` | `#111111` | `rgb(17, 17, 17)` | Services dropdown panel background |
| `--color-dropdown-border` | `#222222` | `rgb(34, 34, 34)` | Services dropdown panel border |
| `--color-black` | `#000000` | `rgb(0, 0, 0)` | Page canvas background, header background |

### Typography
- **Display Font (`--font-display`):** `Orbitron` (weights `700`, `800`, `900`), uppercase (except `StrongX` wordmark)
- **Body / UI Font (`--font-sans`):** `Space Grotesk` (weights `400`, `500`, `700`), fallback `Inter`, `sans-serif`

#### Type Scale (Sections 1–6)
| Preset | Usage | Font | Weight | Desktop (`>=1200`) | Tablet (`810–1199`) | Mobile (`<=809`) | Line Height | Letter Spacing | Transform |
|---|---|---|---|---|---|---|---|---|---|
| `h1` (`laqdr6`) | Hero 3-line headline | Orbitron | 900 | `100px` | `84px` | `37px` | `100%` (`115%` mobile) | `0px` (`-0.1px` mobile) | `uppercase` |
| `h2` (`1iu8ivl`) | Stat numbers (`+100K`, `80`, `8`, `10`) | Orbitron | 900 | `48px` | `36px` (`h3`) | `36px` (`h3`) | `120%` (`130%` <=1199) | `0px` | `uppercase` |
| `h3` (`1vyy6oe`) | Section titles (`OUR SERVICES`, `LET'S US...`) | Orbitron | 900 | `36px` | `36px` | `28px` (`h4`) | `130%` (`120%` mobile) | `0px` | `uppercase` |
| `h4` (`perucc`) | Service card labels (Desktop & Mobile) | Orbitron | 900 | `28px` | `24px` (`h6`) | `28px` | `120%` (`140%` tablet) | `0px` | `uppercase` |
| `h6` (`1nw1yf5`) | Marquee ribbon labels & Tablet service labels | Orbitron | 900 | `24px` | `24px` | `24px` | `140%` | `0em` | `uppercase` |
| `logo` | Header `StrongX` wordmark | Orbitron | 800 | `22px` | `22px` | `22px` | `120%` (`26.4px`) | `0.44px` | `none` |
| `body-lg` (`vj460o`) | Hero lead, section subtext, stat labels, social label | Space Grotesk | 400 | `20px` | `20px` | `16px` (`18px` stat labels) | `160%` (`180%` mobile subtext) | `0em` | `none` |
| `nav` (`19q2a3f`) | Nav links & CTA labels | Space Grotesk | 700 | `16px` | `16px` | `16px` | `180%` | `0em` | `none` |
| `body-base` (`lcwvc7`) | Dropdown items & mobile body | Space Grotesk | 400 | `16px` | `16px` | `16px` | `180%` | `0em` | `none` |
| `body-sm` (`1bs7zyd`) | Utility bar hours, phone, email | Space Grotesk | 400 | `14px` | `14px` | `14px` | `180%` | `0em` | `none` |

### Breakpoints, Containers & Layout Spacing
- **Breakpoints**: Desktop `>= 1200px`, Tablet `810px – 1199px`, Mobile `<= 809px`
- **Header (`#hero-section > header` & sticky header)**:
  - Desktop In-Hero Header: `height: 110px`, `padding: 0 40px`, inner `max-width: 1400px`, right stack `width: 954px`, utility bar `padding: 12px 0 12px 72px`, nav bar `padding: 12px 0 12px 72px`, nav item `gap: 56px`, utility contact `gap: 48px`, `Try for FREE` button `128×36px`, `border-radius: 8px`.
  - Desktop Sticky Compact Header: `position: fixed; top: 0; height: 60px`, `padding: 0 40px`, inner `max-width: 1280px`, `border-bottom: 1px solid #1a1a1a`.
  - Tablet/Mobile Header (`<= 1199px`): `position: fixed; top: 0; height: 56px; padding: 0 4px 0 12px`, `44×44px` menu toggle.
- **Hero (`#hero-section`)**:
  - `height: 100vh`, dark overlay `opacity: 0.6` (`#000`), content `gap: 28px` (`20px` mobile), badge+headline `gap: 16px` (`12px` mobile), subtitle `max-width: 540px` (`288px` mobile), `See more →` button `152×48px` (`height: 44px` mobile), `border-radius: 8px`.
  - Social rail: `bottom: 235px; left: -195px; rotate: 90deg` desktop; `bottom: 189px; left: -157px` tablet; `bottom: 82px; left: -54px` mobile.
- **Section 3 — Crossing Marquee Ribbons (`#double-ticker`)**:
  - Section padding: `40px 0 0` desktop/tablet, `24px 0 0` mobile; `overflow: hidden` on section to prevent horizontal scrollbar.
  - Component container height: `176px` desktop, `152px` tablet, `144px` mobile.
  - Ribbon strip height: `72px` desktop, `56px` tablet, `48px` mobile; width `103%` (`110%` mobile), `left: -20px` / centered.
  - White ribbon (`#ffffff`, `z-index: 1`): rotated `+5deg` desktop (`+6deg` tablet, `+10deg` mobile), scrolls `left` at `speed: 30` (from Framer Ticker).
  - Yellow ribbon (`#efd915`, `z-index: 2`, passes OVER white): rotated `-5deg` desktop (`-6deg` tablet, `-10deg` mobile), scrolls `right` at `speed: 30`.
  - Item spacing: `gap: 48px`, `padding-left: 48px`, separator dot `8×8px` circle in `rgb(13, 13, 13)`.
- **Section 4 — Our Services (`#our-services`)**:
  - Padding: `48px 0 64px` desktop (`gap: 48px`), `56px 0 48px` tablet (`gap: 40px`), `32px 0 16px` mobile (`gap: 32px`).
  - Header block: `gap: 20px`, subtitle `max-width: 516px`, mobile side padding `0 16px`.
  - 5 Columns row: `display: flex; flex-direction: row; gap: 0; width: 100%;` (`flex-direction: column` on mobile `<= 809px`).
  - Desktop/Tablet column aspect ratio: `0.4545 / 1` (`flex: 1 0 0px`, ~`288×634px` at `1440px`, `162×356px` at `810px`); Mobile: `width: 100%; height: 201px`.
  - Overlay: `#000000` `opacity: 0.4` (`z-index: 1`), label centered (`left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2`). Note: `desktop_1440_our-services.png` shows the label visually centered vertically (`top: 50%`) in each column.
- **Section 5 & 6 — Stats & Image Carousel (`#feature-1`)**:
  - Section padding: `24px 0 88px` desktop (`gap: 48px`), `24px 0 40px` tablet, `24px 0 24px` mobile (`gap: 40px`), `overflow: hidden`.
  - Heading block (`gap: 24px`, mobile side padding `0 16px`): `max-width: 752px` heading, `max-width: 524px` paragraph.
  - Stats row: `width: 1080px` desktop (`gap: 192px` between the two pairs, `space-between` inside each pair), `width: 746px` tablet (`gap: 80px`), `width: 100%; padding: 0 16px; flex-direction: column; gap: 32px` mobile (each pair `gap: 60px`, item `width: 130px`). Each stat stack has `gap: 12px`.
  - Carousel: `width: 1080px; aspect-ratio: 1.7763 / 1` (`1080×608px`) desktop; `width: 100%; height: 456px` tablet; `width: 100%; height: 220px` mobile.
  - Slide gap: `32px`, `overflow: visible` inside the `1080px` frame (clipped by `#feature-1` `overflow: hidden`), peeking prev/next slides at `opacity: 0.5` and `scale: 0.8`.
  - Controls: `40×40px` arrow buttons (`padding: 20px`, `background: rgba(0, 0, 0, 0.2)`, `border-radius: 40px`), hidden on mobile (`<= 809px`, drag enabled). Pagination dots pill: `dotsFill: #ffffff`, `dotsActiveOpacity: 1`, `dotsOpacity: 0.5`, `dotsBackground: rgba(0, 0, 0, 0.2)`, `dotSize: 10px` (`8px` mobile), `dotsGap: 10px` (`8px` mobile), `dotsInset: 10px` (`4px` mobile), `dotsPadding: 10px` (`8px` mobile).

---

## 2. Motion Inventory (Sections 1–6)

| Element / Trigger | Effect | Initial | Active / Target | Transition / Timing |
|---|---|---|---|---|
| **Services Dropdown** (Hover / Click / Focus) | Scale + Fade popover | `opacity: 0, scale: 0.9, y: -4` | `opacity: 1, scale: 1, y: 0` | `spring(stiffness: 400, damping: 30, mass: 1)` |
| **Dropdown Item Hover** | Surface tint | `transparent` | `rgba(255, 255, 255, 0.05)` | `duration: 0.15s, ease: [0.44, 0, 0.56, 1]` |
| **Hero Trust Badge** (Mount) | Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.1)` |
| **Hero Badge Shimmer** (Loop) | Conic border sweep | 4-corner conic gradient | 360° perimeter loop | `duration: 4s, ease: linear, repeat: Infinity` |
| **Hero H1 Lines 1–3** (Mount) | Staggered Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, delay: 0.2 / 0.3 / 0.4)` |
| **Hero Subtitle & CTA** (Mount) | Staggered Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, delay: 0.5 / 0.6)` |
| **Hero CTA `"See more →"` Hover** | Brighten + Vertical Text-Roll | `bg: #efd915`, label `y: 0%` | `bg: #f0dd35`, duplicate label rolls `100% → 0%` | `spring(stiffness: 500, damping: 60)` (text-roll per prompt spec) |
| **Double Ticker Container** (`whileInView`, `once: true`) | Rise + Fade | `opacity: 0, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, delay: 0.1)` |
| **Double Ticker Ribbons** (Continuous) | Opposite linear marquee | `x: 0%` / `-50%` | `x: -50%` (white) / `0%` (yellow) | `linear, repeat: Infinity`, Framer `speed: 30` (~`28s` per track loop) |
| **Our Services Heading & Subtext** (`whileInView`, `once: true`) | Rise + Fade | `opacity: 0, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, delay: 0.1 / 0.2)` |
| **Our Services 5 Columns** (`whileInView`, `once: true`) | Staggered Rise + Fade | `opacity: 0, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, delay: 0.3 / 0.4 / 0.5 / 0.6 / 0.7)` |
| **Service Column Hover** | Image scale zoom inside clip | `scale: 1` (`height: 100%`) | `scale: 1.07` (`height: 107%`) | `spring(stiffness: 700, damping: 60, mass: 1)` |
| **Stats Heading & Subtext** (`whileInView`, `once: true`) | Rise + Fade | `opacity: 0, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, delay: 0.1 / 0.2)` |
| **Stats 4 Counters** (`whileInView`, `once: true`) | Slide-in + Count-up | `opacity: 0, x: -64` + `0` | `opacity: 1, x: 0` + target | `spring(stiffness: 500, damping: 60, delay: 0.3–0.6)`; count-up `1400ms` easeOut (`UNKNOWN` in Framer static DOM — implemented per spec) |
| **Carousel Container** (`whileInView`, `once: true`) | Rise + Fade | `opacity: 0, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, delay: 0.7)` |
| **Carousel Slide Transition** (Auto `5s` / Arrows / Dots) | Smooth horizontal spring + peek scale/opacity | Active `scale: 1, opacity: 1` | Side slides `scale: 0.8, opacity: 0.5` | `spring(stiffness: 200, damping: 40, mass: 1)`, pauses on hover (`effectsHover: true`) |

---

## 3. Local Asset Inventory (`public/`) — Sections 1–6

### Icons (`public/icons/`)
- `/icons/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg` — `40×40` (Carousel Back Arrow)
- `/icons/11KSGbIZoRSg4pjdnUoif6MKHI.svg` — `40×40` (Carousel Next Arrow)

### Images (`public/images/`)
- `/images/Xn9VaEkukYNoKAQuRodrlpNMwK4.png` — `72×64` (Favicon)
- `/images/ghfyMwj84RI86feLdodTbUvJ6tw.jpg` — `1200×630` (OG Social Image)
- `/images/mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg` — `3028×2010` (Hero Background — Desktop `>= 1200px`)
- `/images/TnJyQlSTxUuWAUUwGnecriw03Bg.jpg` — `1964×2010` (Hero Background — Tablet `810–1199px`)
- `/images/hrhQ5vHOEaOzdKWVZoBXgfZzvv0.jpg` — `1945×2010` (Hero Background — Mobile `<= 809px`)
- `/images/QCoTSMtHpimr9lp2CmaQOtriXU.png` — `2000×1334` (Service #1 GYM Desktop/Tablet `pos: 60% 47.4%` + Carousel Slide #1 `pos: left top`)
- `/images/8pjYdTm9Om62CflNUsF8dHqkrlQ.png` — `1620×1334` (Service #1 GYM Mobile)
- `/images/LqURARtPkDasnz8xNZRw6V7LVc.png` — `989×1033` (Service #2 YOGA)
- `/images/ZiSz1ONCwWlZSSTVgpW4sZm1hI.png` — `714×1200` (Service #3 KICKFIT `pos: 50% 50%`)
- `/images/H2mFADPlDeJZEZVhsqozg6Yc0.jpg` — `836×865` (Service #4 GROUP-X)
- `/images/JrDw3jtgKjcQOYfgKW5tggM5U.jpg` — `1902×3000` (Service #5 SWIMMING)
- `/images/xi1UY2Vgw6DC8jegvqw9EfQio.png` — `3876×2792` (Carousel Slide #2 `pos: left top`)
- `/images/jkmyDBHwY4QKHAcbt9zzaXIFQA.png` — `2000×1333` (Carousel Slide #3 `pos: left top`)
