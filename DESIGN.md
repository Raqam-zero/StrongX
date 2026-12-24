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

---

## Part 2 — Sections 7 to 10 (Extracted Specification)

### Additional Colors & Surfaces
- `--color-olive-tint`: `#3e3909` (`rgb(62, 57, 9)`) — Feature 2 icon square background
- `--color-branch-selected-bg`: `#363105` (`rgb(54, 49, 5)`) — Selected branch row background (computed from Framer token `--token-c33221b8...`)
- `--color-branch-selected-border`: `#efd915` (`rgb(239, 217, 21)`) — `1.5px solid` (Desktop) / `1px top & bottom` (Tablet/Mobile)
- `--color-branch-panel-bg`: `#121212` (`rgb(18, 18, 18)`) — Scrollable branch list panel background
- `--color-branch-card-bg`: `#1a1a1a` (`rgb(26, 26, 26)`) — Unselected branch card background
- `--color-divider`: `#7c7c7c` (`rgb(124, 124, 124)`) — `1px` thin table divider in Body Transform
- `--color-badge-gradient`: `linear-gradient(180deg, rgb(235, 211, 0) 0%, rgb(237, 138, 9) 100%)` — `80×80` circular StrongX certificate badge
- `--color-hover-card-logo`: `rgb(227, 207, 27)` — Subtle StrongX emblem watermark inside yellow Trainer Info Card (`box-shadow: 0px 8px 16px 0px rgba(67, 61, 5, 0.5)`)

---

### Section 7 — "5-STAR PREMIUM FITNESS CENTER" (`FeatureTwoSection`)
- **Section Container**: `padding: 96px 40px` (Desktop), `24px 32px 32px` (Tablet `810–1199px`), `16px 0 8px` (Mobile `<=809px`).
- **Background Photo**: Full-bleed dark athlete/barbell photo positioned behind overlay (`rgba(0, 0, 0, 0.85)`):
  - Desktop: `/images/2AmDHmcEtUuynT8pV9nsBLAMYeU.png` (`4000×1854`)
  - Tablet: `/images/i6uKTIBELHVGJq1QWiJqLSVgy1Q.png` (`1705×1854`)
  - Mobile: `/images/EL4yThdzsxP7vQqRvu9qxol0bjA.png` (`1558×1854`)
- **Inner Wrapper (`max-width: 1280px`)**:
  - Desktop (`>=1200px`): Horizontal row (`justify-content: space-between; align-items: center`), left text column (`max-width: 448px; gap: 40px`), right slideshow (`640×358px`, aspect-ratio `1.7877 / 1`).
  - Tablet (`810–1199px`): Column (`gap: 40px`), left block centered (`max-width: 800px`), heading centered two lines (`5-star premium` / `fitness center`), 3 feature rows arranged horizontally in a 3-column row (`gap: 32px`, each feature row switched to vertical stack `gap: 20px` with centered/left icon on top), slideshow `100%` width below.
  - Mobile (`<=809px`): Column (`gap: 40px`), heading centered (`h4` preset `32px`), features stacked vertically (`gap: 24px; max-width: 262px`, centered, icon on top + centered/left text), slideshow full width (`aspect-ratio: 1.7877 / 1`, `height ~219px`).
- **Heading**: `"5-star premium fitness center"` (Orbitron H3 `48px` desktop/tablet, H4 `32px` mobile, `#efd915`, uppercase).
- **3 Feature Rows** (`56×56px` rounded `8px` olive square `#3e3909` + thin yellow custom SVG icon `28–30px` + white/off-white `#efefef` text):
  1. `"Modern facilities with full equipment. Spacious and comfortable space."`
  2. `"Including showers, sauna & smart locker to enhance your post-exercise tranquility."`
  3. `"Smart lockers keep your personal belongings safe and secure."`
- **Facility Slideshow (`G9nI0_I88`)**:
  - Vertical Framer slideshow (`direction: "bottom"`, `autoPlay: true`, `interval: 1.5s`, `gap: 24px`, `showArrows: false`, `showDots: false`, spring transition `stiffness: 200, damping: 40`, adjacent prev/next slides visible above/below at `opacity: 0.1`, `scale: 0.8` with overflow visible inside container clipped by section `overflow: hidden`).
  - 3 images in exact order:
    1. `/images/ZRkgdTk7bfC1Hb0kDHPt7vPLqOk.png` (`1280×853`) — Gym floor with machines
    2. `/images/LBvpiw960P7eEQsfPGn4gM6p5s.png` (`1440×1080`) — Locker/shower sinks and mirrors
    3. `/images/hhJrVbRqcHPwU6qm1bxtCr1NuXY.png` (`3000×2250`) — Wooden sauna
- **Scroll Reveal**: Heading delay `0.1s`, rows staggered `0.2s`, `0.3s`, `0.4s`, slideshow delay `0.5s` (`y: 104 -> 0`, spring `stiffness: 100, damping: 30`, once on view).

---

### Section 8 — "LET'S SEE OUR STUDENTS HAVE TRANSFORMED" (`BodyTransformSection`)
- **Container & Heading**:
  - Section background `#000000`, `793px` height (`1200px` max-width slide area, `padding: 72px 40px` desktop, `48px 40px 32px` tablet, `32px 16px` mobile).
  - Centered H3 yellow Orbitron heading (`max-width: 670px`): `"LET'S SEE OUR STUDENTS HAVE TRANSFORMED"` (2 lines on desktop/tablet, 3 lines on mobile).
- **Watermark**:
  - Giant faint olive StrongX mark behind the left stats column: `/images/5kkBdwI23n9LYVUgusefmERsHU.png` (`3228×2848`, `opacity: 0.07`, `width: 844px`, `left: -400px; top: -63px; bottom: -221px` desktop).
- **Slide Data & Order**:
  - Extracted directly from `home_page.mjs` (`IZ9KJAN5k` desktop vs `DXDIaRpN5`/`m1UHUOtZ3` tablet/mobile) & `VDv6fh3WZ.Dd9HaP8L.mjs`:
    - Note on spelling: Live site uses `"Johnathan"` (with `h`) and `"Body fast"` (verbatim).
    - Desktop order in live Framer bundle (`IZ9KJAN5k`):
      1. **David** (`Age: 32`, `9 weeks`): Weight `84 kg → 75 kg`, Body fast `27% → 15%`, Before `/images/C1L73jv5kSygRY7CLsvDz5CD8.png` (`1536×1536`), After `/images/6SCzegXOUU039IxoWekc8Npd0A.png` (`1536×1536`).
      2. **Jimmy** (`Age: 28`, `24 weeks`): Weight `80 kg → 78 kg`, Body fast `25% → 12%`, Before `/images/62A7xQmdViJaqb0zdQf0alCGBgE.png` (`1453×1536`), After `/images/DfZVAWUharKP1TLVdrdGLWV1Y.png` (`1536×1536`).
      3. **Johnathan** (`Age: 25`, `36 weeks`): Weight `85 kg → 74 kg`, Body fast `35% → 15%`, Before `/images/1Qo2J0STBFnLSCmgXzgjSyQTF4.png` (`1384×1536`), After `/images/BmR2bK2QlcPCdG2Y7zi5uwQweIo.png` (`1424×1536`).
    - (User prompt listed Jimmy first; desktop live DOM has David first and tablet/mobile has Johnathan first — we follow live site desktop order as extracted source of truth `[David, Jimmy, Johnathan]` and document this explicit difference.)
- **Stats Block (Left Side)**:
  - Header block: `5px × 72px` yellow bar + `"Name:"` / `"Age:"` (`20px` muted `#bdbdbd`?) with bold white values (`24px` Space Grotesk `700`).
  - `88px` gap (`56px` tablet, `40px` mobile) below to table (`416px` width desktop, `100%` mobile):
    - Header row: outlined box (`104×40px`, `border: 1px solid #efefef`) with duration pill text (`9 weeks` / `24 weeks` / `36 weeks`), column headers `"Before"` and `"After"`.
    - `1px` thin divider (`#7c7c7c`).
    - Rows `"Weight"` and `"Body fast"` with large Orbitron `36px` (`h3`/`h4`) white numbers and small muted `#bdbdbd` units (`kg` / `%`).
- **Photos & Rotating Badge (Right Side)**:
  - Two portrait photos (`296×394px`, aspect `0.751 / 1`, `gap: 24px`), stacked horizontally on Desktop (`1440px`) and stacked vertically on Tablet/Mobile (`<=1199px`).
  - Below each photo: `"BEFORE"` / `"AFTER"` in yellow Orbitron (`36px` H3 desktop, `24px` H6 tablet/mobile).
  - Overlapping top-right corner of AFTER photo (`top: -34px; right: -16px; width: 80px; height: 80px`): orange-yellow gradient circle (`border-radius: 72px`), centered white StrongX mark (`48×42px`), surrounded (`inset: -20px`) by continuously spinning circular SVG text `"TRAINED BY STRONGX · TRAINED BY STRONGX"` (`duration: 16s`, linear `infinite`).
- **Slider Controls**:
  - `autoPlayControl: true, intervalControl: 5s` on all breakpoints; spring slide (`stiffness: 200, damping: 40`).
  - Left/Right circular `40×40px` dark buttons (`rgba(0, 0, 0, 0.2)`, `backdropFilter` / subtle border, white chevrons) on Desktop & Tablet (hidden on Mobile).
  - 3 dot indicators centered at bottom (`10px` desktop/tablet, `6px` mobile; active `opacity: 1`, inactive `opacity: 0.5`, `#ffffff`).

---

### Section 9 — "EXPERT TRAINERS" (`ExpertTrainersSection`)
- **Container & Background**:
  - Background portrait photo `/images/A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg` (`1707×2560`) under `#000000` `opacity: 0.8` overlay.
  - `padding: 64px 0 56px` (Desktop), `48px 32px` (Tablet), `16px 16px 24px` (Mobile).
- **Heading & Subtext**:
  - Yellow Orbitron H3 `"EXPERT TRAINERS"`, muted `#efefef` paragraph (`max-width: 504px`): `"Achieve your fitness goals with our experienced and passionate trainers at strongX."` (verbatim lowercase `"strongX"`).
- **Staggered 2-Column Grid**:
  - Desktop: `gap: 88px` between Left col (`padding-bottom: 88px`) and Right col (`padding-top: 88px`); `gap: 88px` vertically between cards in each column (`417×600px` portrait images, `aspect-ratio: 0.695 / 1`).
  - Tablet (`810–1199px`): `gap: 48px` columns, `64px` stagger offset (`padding-bottom: 64px` left, `padding-top: 64px` right), `gap: 32px` vertical.
  - Mobile (`<=809px`): 1-column vertical stack (`gap: 32px`, `width: 320px` / `100%`).
- **Trainer Card Structure (`framer-pPf1h`)**:
  - Portrait photo (`417×600px` desktop) with top-left (`24px, 24px`, mobile `16px`) vertical stack (`gap: 10px`) of three `32×32px` white square social buttons (X, Instagram, LinkedIn) linking to their respective URLs.
  - Right-hand vertical label block (`67px` wide desktop, `50px` tablet/mobile), rotated `90deg` (top-to-bottom reading direction!): `5×67px` yellow vertical accent bar + `16px` gap + role in white Orbitron `24px` + name in yellow Orbitron `36px`.
- **Hover / Tap Info Card (`Framerag2bO84HJ` / `.framer-D7QnV`)**:
  - On Framer Desktop, uses `useCustomCursors` floating card (`eygNgYWAI` / `w3QCbQgkd` / `dk5jXv1Vo` / `rzoSyV2qf`); per spec, appears anchored cleanly over the lower portion of the trainer card on hover (and toggles on tap on touch devices) with yellow `#efd915` fill, `12px` radius, `24px` padding, `box-shadow: 0px 8px 16px 0px rgba(67, 61, 5, 0.5)`, subtle StrongX emblem watermark (`rgb(227, 207, 27)`), black `#121212` text.
  - Exact extracted 4 trainers (note live text uses `"yoga"` instead of prompt's `"goga"`, and intentional name mismatches between vertical label & bio card):
    1. Left-Top: Vertical `"GYM TRAINER"` / `"LIAM DANIEL"` | Img `/images/0cLxYA4WrWZauEbVxzvhnZnEeMA.jpg` (`2000×3000`) | Hover Card: `"David Smith"` — `"Gym Trainer"` — `"David is a gym trainer with 15 years of experience, holds an ISSA-CPT certification, and has helped hundreds of students transform their bodies."`
    2. Right-Top: Vertical `"YOGA TRAINER"` / `"AMELIA ROSE"` | Img `/images/BkUA7IDTw1F9XeejipAbrAOqMU.jpg` (`928×1111`) | Hover Card: `"amelia rose"` — `"Yoga Trainer"` — `"Maya Rose is a yoga teacher with 8 years of experience, holds a C-IYTY certification, and has taught hundreds of yoga classes at StrongX."`
    3. Left-Bottom: Vertical `"KICKFIT TRAINER"` / `"WILLIAM GARCIA"` | Img `/images/CjTKhc1hqRGghfDwFauIOmxorlk.jpg` (`2000×3000`) | Hover Card: `"omma amir"` — `"Kickfit Trainer"` — `"Omma Amir is a kickfit instructor with over 10 years of experience, ISSA-CPT certified, and has successfully trained thousands of students."`
    4. Right-Bottom: Vertical `"GROUP-X TRAINER"` / `"EVELYN CLARKE"` | Img `/images/jzrHysSekMuteP7XfXiBXwbPvBI.png` (`1652×1500`, `object-position: 58.4% 48.6%`) | Hover Card: `"EVELYN CLARKE"` — `"Group-X Trainer"` — `"Evelyn Clarke is a Group-X instructor with over 8 years of experience, holds a Les Mills Master Trainer certification, and has taught thousands of Group-X classes in various formats."`

---

### Section 10 — "ALL BRANCHS" (`AllBranchesSection`)
- **Heading & Subtext**:
  - `"ALL BRANCHS"` (verbatim spelling, Orbitron H3 `#efd915`), `"We have 8 branchs across the United States for your convenience to choose the one closest to you."` (`#efefef`).
- **Two-Panel Container (`.framer-7D5qy`)**:
  - Desktop (`>=1200px`): `max-width: 1280px; height: 656px; border-radius: 16px; overflow: hidden; flex-direction: row`. Left branch list (`width: 672px` = `52.5%`, `bg: #121212`, `padding: 32px`, `gap: 24px`, `overflow-y: auto`), Right Google Map (`flex: 1`, `47.5%`).
  - Tablet (`810–1199px`): Column (`width: 100%; height: 1048px`), Map on top (`order: 0; height: 400px`), List below (`order: 1; flex: 1`, flat full-width rows, `gap: 0`, `border-radius: 0`).
  - Mobile (`<=809px`): Column (`width: 100%; height: 600px`), Map on top (`order: 0; height: 200px`), List below (`order: 1; flex: 1; padding: 24px 0; gap: 16px`, flat rows `height: 96px`, thumb `104px` wide, `border-radius: 0`).
- **Interaction**: Click (`onTap`) selects a branch (default: `StrongX New York`). Selected card gets `background: #363105` + `border: 1.5px solid #efd915` (desktop) / `1px top & bottom` (tablet/mobile). Unselected cards have `background: #1a1a1a` (desktop). Thumbnails subtly zoom on hover (`scale` / expand `-12px` inset in Framer).
- **8 Branches (Exact Live Site Order & Coordinates)**:
  1. `StrongX New York` — `+259 (0) 256 215` — `159 Pioneer St, Brooklyn` — Map: `40.67961426595616, -74.01214777429227` — `/images/W1L5fI4RpqurtydbmGY5crv0ItM.jpg` (`2500×1666`)
  2. `StrongX Washington` — `+259 (0) 256 215` — `2801 14th St NW, Washington` (desktop) / `2801 14th St NW, Washington, DC 20009` — Map: `38.92615866172783, -77.03209700639546` — `/images/LsEJrnNgbBAk08pLHwNcDRF4oLo.jpeg` (`2000×1334`)
  3. `StrongX California` — `+259 (0) 256 215` — `28345 Industrial Blvd, Hayward` — Map: `37.61692406876003, -122.09385068704385` — `/images/LMf0H8b1MNKO0RwpkoYqfCtUaOg.jpeg` (`2750×1833`)
  4. `StrongX Montana` — `+259 (0) 256 215` — `1921 Wichman Rd, Moore` — Map: `47.022857752943935, -109.67555150774155` — `/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg` (`1000×667`)
  5. `StrongX Arizona` — `+259 (0) 256 215` — `2043 S 3rd Dr, Phoenix` — Map: `33.42854695330698, -112.07816039976409` — `/images/LCCMMGLq0ltGKumFa9u0MHb5o.jpg` (`2121×1414`)
  6. `StrongX New Mexico` — `+259 (0) 256 215` — `HC 77 Box 1A, Budville` — Map: `35.06990608292031, -107.52570950715341` — `/images/PGAbUTA6vfEEZzEnxTdQDESoOU.png` (`1500×1000`)
  7. `StrongX Colorado` — `+259 (0) 256 215` — `1050 W Hampden Ave Ste 100` — Map: `39.650485508418164, -104.99957328866677` — `/images/DOzktr1SJvtZ2JWlN1robGanA.jpg` (`2121×1414`)
  8. `StrongX Texas` — `+259 (0) 256 215` — `V368+53 Las Colinas, Irving` — Map: `32.86059319890799, -96.93484022269477` — `/images/HJRDzDi84uefoHHZYsokhFiak.png` (`1920×1170`)
- **Map Embed**: `<iframe src="https://maps.google.com/maps?q=${encodeURIComponent(coords)}&z=15&output=embed" loading="lazy" ... />` (light-style default Google Maps embed matching reference).


---

## Hero & Header 4-Element Audit Measurements (Live Reference vs Prompt)
Measured directly from `https://strongx.framer.website/` via Headless Chrome CDP & Framer JS bundles:
1. **"Try for FREE" button (Header)**: `128×36px`, `border-radius: 8px` (`--radius-md`), `padding: 8px 8px 8px 12px`, `background-color: rgb(239, 217, 21)`, `color: rgb(18, 18, 18)`, `16px` Space Grotesk `700`, `line-height: 28.8px`. Hover lightens background to `rgb(240, 221, 53)` (`stiffness: 500, damping: 60`). Enters immediately with Header.
2. **"Trusted by 100k+ clients" badge**: Outer `234.8×48px` (`padding: 4px`, `border-radius: 40px`, `rgba(255, 255, 255, 0.1)`, subtle `box-shadow`, animated `conic-gradient` shimmer border, `border: 0px none`); Inner `226.8×40px` (`padding: 0 18px`, `border-radius: 40px`, `linear-gradient(180deg, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.8) 100%)`, `border: 0px none`); Text `16px` Space Grotesk `700`, `rgb(18, 18, 18)`. Static (no hover state). Entrance: `y: 104 -> 0`, `opacity: 0.001 -> 1`, spring `stiffness: 100, damping: 30, delay: 0.1s`.
3. **Hero Social Rail**: 4 icons (`X`, `Instagram`, `LinkedIn`, `YouTube`), `32×32px` each, `gap: 12px`, rotated `90deg` on bottom-left (`left: 16px`), visible on desktop, tablet, and mobile (`390×844`). Hover transitions glyph into white-square / black-glyph (`#ffffff` bg / `#000000` glyph, `0.2s`), no scaling.
4. **"See more →" button**: `152×48px`, `border-radius: 8px`, `padding: 8px 8px 8px 12px`, `gap: 8px`, `background-color: rgb(239, 217, 21)`, `16px` Space Grotesk `700`, `20×20px` arrow. Hover lightens background to `rgb(240, 221, 53)` and fades arrow to `opacity: 0` while centering label. Entrance: `y: 104 -> 0`, `opacity: 0.001 -> 1`, spring `stiffness: 100, damping: 30, delay: 0.6s`.

---

## Part 3 — Sections 11 to 16 (Extracted Specification)

### Section 11 — "WHAT PEOPLE SAY" (`TestimonialsSection`)
- **Background**: `/images/yttWCBVmkuYjgs1AdJTHGUhN1Ho.png` (`2560×1704`) under `#000000` `opacity: 0.8` overlay.
- **Heading**: Centered **WHITE** (`#ffffff`) Orbitron H3 (`36px` desktop/tablet, `28px` mobile): `"WHAT PEOPLE SAY"`.
- **Marquee**: Infinite horizontal marquee moving left (`speed: 50` px/s, linear, seamless loop, clipped horizontally with `overflow: hidden` on section).
- **3 Testimonial Cards** (`688×296px` desktop, `border-radius: 16px`, `overflow: hidden`, left portrait `256px` wide, right panel `#1a1a1a` with 5 yellow `32×32` stars, quote, bold white name, muted `— Role`, subtle quote mark watermark):
  1. `Angelia Jolie` — `Model` — `"Amazing gym! Knowledgeable trainers, top-notch facilities, fun classes. I've seen great results and love the strongX community."` — `/images/gz8DYuXQJkafhmkIKWE5O78LIW4.png` (`1024×786`) or `/images/KSrnaluwROLXwx2D1UTBl9R0.jpg` (`1608×1030`)
  2. `Michael Field` — `Software engineer` — `"Overcame gym intimidation with strongX's friendly atmosphere. Personalized training plan helped me reach my fitness goals. Feeling stronger and more confident!"` — `/images/JeJN77ttZoOUDbe5pEfbUU9Vsi0.png` (`1590×1706`)
  3. `David Leo` — `Designer` — `"Tried many diets and workouts, but nothing worked like strongX. Finally in the shape I've always wanted to be!"` — `/images/YLe9Kg9K38qGqirQAuXQXBV6Xs.png` (`980×1233`)

### Section 12 — "PRICING" (`PricingSection`)
- **Background**: `#000000` with giant faint olive `$` watermarks (`#3e3909`, `opacity: 0.35`).
- **Heading**: Centered yellow Orbitron H3 `"PRICING"`.
- **Controls**:
  - `"Choose service:"` + dark dropdown (`#1a1a1a`, `border-radius: 8px`, chevron) listing `Gym`, `Yoga`, `Kickfit`, `Group-X`, `Swimming` (default `Gym`). Absolute menu (`#1a1a1a`) does not shift layout.
  - `"Monthly billing"` + pill toggle switch (yellow track `#efd915`, white knob, default **Annual Billing** ON) + `"Annual Billing"` + dark-olive badge `"Save 20%"` (`#363105`, `#efd915` text).
- **Extracted Pricing Matrix (Service × Billing)**:
  - **Gym**: Annual `$24/mo` | Monthly `$30/mo` | Personal Trainer `$20+/session`
  - **Yoga**: Annual `$20/mo` | Monthly `$25/mo` | Personal Trainer `$18+/session`
  - **Kickfit**: Annual `$24/mo` | Monthly `$30/mo` | Personal Trainer `$16+/session`
  - **Group-X**: Annual `$16/mo` | Monthly `$20/mo` | Personal Trainer `$20+/session`
  - **Swimming**: Annual `$15/mo` | Monthly `$20/mo` | Personal Trainer `$16+/session`
  - **Full Services (Center Card)**: Annual `$48/mo` | Monthly `$64/mo` (all services)
- **Links**: Plan buttons -> `https://stripe.com/`, Book a call -> `https://calendly.com/hello-truonghuy/personal-trainer-at-strongx`.
- **Card Styling**: `border-radius: 18px`, side cards `#121212` with subtle yellow bottom/side accent border, center card solid `#efd915` with `#121212` text and dark button (`#1a1a1a`, `#ffffff` text), side card buttons dark olive (`#363105`, `#efd915` text) with text-roll hover.

### Section 13 — "OUR LATEST BLOGS" (`LatestBlogsSection`)
- **Grid**: Left large card (`65%` width, `530px` height) + Right stack (`35%` width, two `249px` cards, `32px` gap). `border-radius: 16px`, bottom dark gradient overlay, image zoom on hover.
- **Cards**:
  1. `"Excersice"` (`rgb(224, 45, 45)`) — `"CONQUERING CONSISTENCY: HOW TO MAKE EXERCISE A HABIT YOU LOVE"` — `Jun 28, 2024` — `Benjamin` (`/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg`) — Cover `/images/M5XUWRiN6b0DnOOtZSIYrDN5TQ.jpg` — `/blog/conquering-consistency-how-to-make-exercise-a-habit-you-love`
  2. `"Weight loss"` (`rgb(227, 103, 14)`) — `"WEIGHT LOSS: A SUSTAINABLE APPROACH FOR A HEALTHIER YOU"` — `Jun 26, 2024` — `Jessica` (`/images/G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg`) — Cover `/images/1truMc5QP39C9H84qQJEuMaH3M.jpg` — `/blog/weight-loss-a-sustainable-approach-for-a-healthier-you`
  3. `"Nutrition"` (`rgb(42, 153, 11)`) — `"FUEL YOUR FITNESS: A GUIDE TO NUTRITION FOR PEAK PERFORMANCE"` — `Jun 23, 2024` — `David` (`/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg`) — Cover `/images/AwxeZHpMMezuJ65PAsOHYslnNg.jpg` — `/blog/fuel-your-fitness-a-guide-to-nutrition-for-peak-performance`

### Section 14 — "FREQUENTLY ASKED QUESTIONS" (`FaqSection`)
- **Background**: Solid `#efd915` with large faint darker-yellow (`rgb(232, 213, 44)`) StrongX watermark on right.
- **Heading**: Black (`#1c1c1c`) Orbitron H3: `"FREQUENTLY"` / `"ASKED QUESTIONS"`.
- **Accordion**: `max-width: 696px`, 5 items, `gap: 16px`, transparent bg, `1px solid rgba(28, 28, 28, 0.4)` border, `border-radius: 12px`, `+` rotates `45deg` into `×` when open, single-open accordion (opening one closes others).

### Section 15 — "FREE 7-DAY TRIAL SIGNUP" (`TrialSignupSection`)
- **Background**: `/images/kmAvjr5zErm9krQKCtONNEZmxI4.png` (`2000×1333`) with dark translucent centered card (`rgba(0, 0, 0, 0.78)`, `backdrop-filter: blur(12px)`, `border-radius: 16px`).
- **Left Column**: `"FREE 7-DAY TRIAL"` / `"SIGNUP"` (yellow Orbitron), `"Sign up for free 7-day trial with us and experience all of our services for free at StrongX."`, thin divider + yellow StrongX logo.
- **Right Column**: `"Name"` (`"William Henry"`), `"Phone number"` (`"12024561414"`), `"Email"` (`"william@gmail.com"`), `"Sevices"` select (`Gym`, `Yoga`, `Kickfit`, `Group-X`, `Swimming`), `"Branch"` select (`New York`, `Washington`, `California`, `Montana`, `Arizona`, `New Mexico`, `Colorado`, `Texas`), full-width yellow `"Submit"` button -> loading spinner -> dark olive circle with yellow check + `"Thank you for submit!"` + `"We'll reach out soon."`.

### Section 16 — `Footer`
- **4 Columns**: Brand logo + `"We are a leading fitness system in the United State, with 10 years of experience in the fitness industry and trusted by over 100.000 customers."`, `Support` (`Terms of service` `/terms-of-service`, `Privacy policy` `/privacy-policy`, `Refund policy` `/refund-policy`), `Contact` (`+259 (0) 256 215`, `contact@strongx.com`, `123 Main Street, Cityville, Stateville, ZIP Code`), `Social media` (4 white square buttons with black X, Instagram, LinkedIn, YouTube icons).
- **Bottom Bar**: `"© Copyright 2024. All rights Reserved"` (left), `"Created by Truong Huy in Framer"` (right, with links).

---

## Page: `/about-us`

Reuses existing design tokens (`#000000`, `#efd915`, `#efefef`, `#dcdcdc`, Orbitron display, Space Grotesk / Plus Jakarta Sans body) and shared components (`Header`, `DoubleTicker`, `TestimonialsSection`, `Footer`).

### Section Inventory (top to bottom)
1. **`Header`** (reused sticky + in-page header)
2. **`AboutHeroSection`** (`height: 400px` desktop, `300px` tablet/mobile):
   - Full-width bg `/images/rYtirwccU4e7Jn2v7jhncPKF668.png` (`1440×667`), dark overlay `rgba(0,0,0,0.55)`.
   - Centered white Orbitron `900` `56px` (`36px` mobile) heading `"ABOUT US"`.
3. **`AboutStatsVideoSection`**:
   - Reuses the exact `"LET'S US TRANSFORM YOUR FITNESS JOURNEY"` + 4 animated counters (`+100K` Clients, `80` Expert trainers, `8` Branchs, `10` Year of experience) layout, followed by a `1120×630` (16:9) video player (`/images/about-video-poster.webp` poster + YouTube embed `64slDGodb3M` on click).
4. **`DoubleTicker`** (reused crossing marquee ribbons)
5. **`AboutBranchesMapSection`**:
   - Centered yellow heading `"ALL BRANCHS"`, white subtext `"We are the leading fitness system in the United States with 8 fitness centers to help you easily choose the right one for you."`
   - Dotted US map `/images/w7mvBMur7SwicQrVQAWzF5enAl8.png` (`1120×701`).
6. **`OurMissionSection`**:
   - Dark gym bg `/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg` (`1440×960`) with `rgba(0,0,0,0.82)` overlay.
   - Top 2-column row (`max-width: 1120px`): Left `"OUR MISSION"` (`36px` yellow Orbitron) + 2 paragraphs; Right `576×322` vertical-crossfade slideshow of 5 gym/yoga/kickfit/group-x/swimming images (`/images/uN6mczPo2gabHReMmO5cKBhbU.png`, `/images/QCoTSMtHpimr9lp2CmaQOtriXU.png`, `/images/g6miVJN8rT1ZehSYPVkuGNXTck.png`, `/images/Nwpxc7wyCpWIf8SpIOerBWlWAuE.png`, `/images/tPwLBM9InE21A02iH6qGPQahPM.png`).
   - Bottom 3-column feature row: olive `56×56` rounded-8px icon boxes + white text:
     1. `"Empowering a life of physical and mental well-being"`
     2. `"Personalized training programs with expert guidance"`
     3. `"Thriving online communities foster individual empowerment"`
7. **`OurTeamSection`**:
   - Centered yellow `"OUR TEAM"` + subtext `"Meet our passionate team, who have been with StrongX since the very beginning."`
   - 3 portrait cards (`352×508`, `gap: 32px`, `max-width: 1120px`) with bottom gradient overlay, vertical yellow accent bar + yellow Orbitron name + white role, and 3 white `32×32` social buttons (X, Instagram, LinkedIn) top-right:
     1. `WILLIAM JOHNSON` — `CEO of StrongX` (`/images/NSDeulniGqV0nsLyk9I88UaCMA.jpg`)
     2. `JAMES SMITH` — `Head Coach of StrongX` (`/images/Cgo78Yi2ZzQ3JfFQbErHQ8hH7Uc.jpg`)
     3. `EMMA DAVIS` — `Nutritionist of StrongX` (`/images/dNbhdQBOx4OhHvAFb6UW99xBRQU.jpg`)
8. **`TestimonialsSection`** (reused `"WHAT PEOPLE SAY"`)
9. **`Footer`** (reused)

---

## Part 4: Service Pages (`/gym`, `/yoga`, `/kickfit`, `/group-x`, `/swimming`)

Extracted directly from `https://strongx.framer.website/{gym,yoga,kickfit,group-x,swimming}` via Headless Chrome CDP.

### Section Order Differences
- **`/gym`**: Hero -> Intro & Carousel -> **DoubleTicker** -> Pillars + Brand Marquee -> Workout Areas Grid -> Benefits -> Body Transformations Slider -> Amenities -> FAQ (Gym) -> Trial Form (`kmAvjr5zErm9krQKCtONNEZmxI4.png`) -> Footer
- **`/yoga`**: Hero -> Intro & Carousel -> Pillars -> **DoubleTicker** -> Yoga Classes Grid -> Benefits -> **Yoga Class Schedule (8 branches)** -> Amenities -> FAQ (Yoga) -> Trial Form (`3139ydJyQfsLJEuR5JY4GHEdxc.png`) -> Footer
- **`/kickfit`**: Hero -> Intro & Carousel -> Pillars -> **DoubleTicker** -> Kickfit Exercises Grid -> Benefits -> Amenities -> FAQ (Kickfit) -> Trial Form (`AtsurXOyzElMbwhKYyWPSXWopFg.png`) -> Footer
- **`/group-x`**: Hero -> Intro & Carousel -> Pillars -> **DoubleTicker** -> Group-X Exercises Grid -> Benefits -> **Group-X Class Schedule (8 branches)** -> Amenities -> FAQ (Group-X) -> Trial Form (`4cJHcsyQXAiVvG6UNsaeHWbg4Ss.jpg`) -> Footer
- **`/swimming`**: Hero -> Intro & Carousel -> Pillars -> **DoubleTicker** -> Swimming Classes Grid -> Benefits -> Amenities -> FAQ (Swimming) -> Trial Form (`3NQ2hTKw8x848o2BXtnEqeKOFt8.jpg`) -> Footer

### Schedule Table Tokens (`/yoga` & `/group-x`)
- **Date subtitle**: `"From Jun 24, 2024 to Jun 30, 2024"`
- **Branch selector**: `"Choose branch:"` + custom dark dropdown (`#1a1a1a` bg, `8px` radius, `1px solid #1a1a1a` border). Options: `New York`, `Washington`, `California`, `Montana`, `Arizona`, `New Mexico`, `Colorado`, `Texas`.
- **Header row**: Empty time header cell + `Monday`, `Tuesday`, `wednesday` (verbatim lowercase), `Thursday`, `Friday`, `Saturday`, `Sunday` over olive-yellow `#5c5409` → `#6e640b` bar.
- **Time rows**: 6 slots (`5:00 - 6:00`, `6:00 - 7:00`, `13:00 - 14:00`, `14:00 - 15:00`, `17:00 - 18:00`, `18:00 - 19:00`).
- **Branch switching**: Swaps the entire schedule matrix (classes, instructors, and left bar colors) for the selected branch.

---

## Part 5: Blog, Contact Us & Support Pages

Extracted directly from `https://strongx.framer.website/{blog,blog/*,contact-us,support/*}` via Headless Chrome CDP.

### `/blog` & `/blog/[slug]`
- **Hero image**: `/images/XYhhdydDWNLISWdBY9PbjRcsjU.png`, title `"BLOG"`.
- **Total posts**: 12 posts (4 `Excersice` `#e02d2d`, 4 `Weight loss` `#e3670e`, 4 `Nutrition` `#2a990b`).
- **Load More**: Initially shows 8 posts (3 featured in `OUR LATEST BLOGS` + 5 rows in `ALL BLOGS`). One click on `"Load More"` reveals the remaining 4 rows (`8 -> 12`), and the button hides once all 12 posts are visible.
- **Related Blogs**: Shows the other 3 posts in the same category as the current article, in chronological order.

### `/contact-us`
- **Hero image**: `/images/XYhhdydDWNLISWdBY9PbjRcsjU.png`, title `"CONTACT US"`.
- **Form**:
  - `Name` (`text`, required, placeholder `"Johnathan Michael"`)
  - `Email` (`email`, required, placeholder `"Johnathan@gmail.com"`)
  - `Message` (`textarea`, required, placeholder `"Enter your messages"`)
  - Submit button: `"Send message"`, `#efd915` background, `#000000` text, `8px` radius.
- **Contact Cards**: Phone (`+259 (0) 256 215`), `Email adress` (`contact@strongx.com`), `Adress` (`123 Main Street, Cityville, Stateville, ZIP Code`).
- **FIND US ON MAP**: `https://maps.google.com/maps?q=40.652886%2C%20-73.831144&z=15&output=embed` (Howard Beach, NY).
- **ALL BRANCHS**: Reuses [`AllBranchesSection`](file:///home/antigravity/src/components/AllBranchesSection.tsx).

### `/support/terms-of-service`, `/support/privacy-policy`, `/support/refund-policy`
- **Hero images**:
  - Terms of Service: `/images/LCCMMGLq0ltGKumFa9u0MHb5o.jpg` (`"TERMS OF SERVICE"`)
  - Privacy Policy: `/images/W1L5fI4RpqurtydbmGY5crv0ItM.jpg` (`"PRIVACY POLICY"`)
  - Refund Policy: `/images/1sh79MINUSAwLetWnCEDJw2Ukk.jpg` (`"REFUND POLICY"`)
- **Effective dates**: `MARCH 20, 2020` (Terms), `MAR 20, 2020` (Privacy & Refund).
