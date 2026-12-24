# StrongX Design System & Extraction Specification

Extracted from `https://strongx.framer.website` via live HTML/CSS/JS bundle inspection and Headless Chrome CDP visual verification at Desktop (`1440x900`), Tablet (`1024x900` / `768x1024`), and Mobile (`390x844`).

---

## 1. Design Tokens

### Color Palette (`:root`)
| Token | Hex | RGB | Role |
|---|---|---|---|
| `--color-yellow-bright` | `#f0dd35` | `rgb(240, 221, 53)` | Button hover state, FAQ section background |
| `--color-yellow` | `#efd915` | `rgb(239, 217, 21)` | Primary brand accent (logo, hero highlight line, section headings, CTA buttons, icons) |
| `--color-yellow-hover` | `#dec912` | `rgb(222, 201, 18)` | Accent hover/pressed state |
| `--color-yellow-dark` | `#bfad0d` | `rgb(191, 173, 13)` | Deep accent |
| `--color-yellow-tint` | `#363105` | `rgb(54, 49, 5)` | Translucent/dark olive-yellow highlight surface |
| `--color-white` | `#ffffff` | `rgb(255, 255, 255)` | Primary display headlines, link hover, social icons |
| `--color-off-white` | `#efefef` | `rgb(239, 239, 239)` | Primary body copy & headings |
| `--color-gray-100` | `#dcdcdc` | `rgb(220, 220, 220)` | Utility contact links |
| `--color-gray-200` | `#bdbdbd` | `rgb(189, 189, 189)` | Navigation links default |
| `--color-gray-300` | `#989898` | `rgb(152, 152, 152)` | Hamburger bars (`#999999`), secondary text |
| `--color-gray-400` | `#7c7c7c` | `rgb(124, 124, 124)` | Subtle labels |
| `--color-gray-500` | `#656565` | `rgb(101, 101, 101)` | Muted metadata |
| `--color-surface` | `#1a1a1a` | `rgb(26, 26, 26)` | Dividers (`#1a1a1a` / `rgb(38, 38, 38)`), card borders |
| `--color-surface-dark` | `#121212` | `rgb(18, 18, 18)` | Dark text on yellow CTA buttons, dark section backgrounds (Testimonials), dropdown `rgb(17,17,17)` |
| `--color-black` | `#000000` | `rgb(0, 0, 0)` | Page canvas background, header background |

### Typography
- **Display Font:** `Orbitron` (weights `800`, `900`), uppercase
- **Body / UI Font:** `Space Grotesk` (weights `400`, `700`), fallback `Inter` / `sans-serif`

#### Type Scale Presets
| Preset | Element | Font | Weight | Desktop | Tablet (`810–1199px`) | Mobile (`<=809px`) | Line Height | Letter Spacing | Transform |
|---|---|---|---|---|---|---|---|---|---|
| `h1` (`laqdr6`) | Hero Headline | Orbitron | 900 | `100px` | `84px` | `37px` (`-0.1px` ls) | `100%` (`115%` mobile) | `0px` | `uppercase` |
| `h2` (`1iu8ivl`) | Section Headings | Orbitron | 900 | `48px` | `48px` | `48px` (or scaled) | `120%` | `0px` | `uppercase` |
| `h3` (`1vyy6oe`) | Sub-section Headings | Orbitron | 900 | `36px` | `36px` | `36px` | `130%` | `0px` | `uppercase` |
| `h4` (`perucc`) | Card / Feature Titles | Orbitron | 900 | `28px` | `28px` | `28px` | `120%` | `0px` | `uppercase` |
| `h6-display` (`1nw1yf5`) | Service Titles | Orbitron | 900 | `24px` | `24px` | `24px` | `140%` | `0em` | `uppercase` |
| `h6-sm` (`v0qeok`) | Small Labels | Orbitron | 900 | `16px` | `16px` | `16px` | `140%` | `0em` | `uppercase` |
| `h6-body` (`xvr0ef`) | UI Subhead | Space Grotesk | 700 | `24px` | `24px` | `24px` | `140%` | `0em` | `none` |
| `body-lg` (`vj460o`) | Hero Lead Copy | Space Grotesk | 400 | `20px` | `20px` | `16px` (`lcwvc7`) | `160%` | `0em` | `none` |
| `body-lg-bold` (`s5dt0r`) | Bold Lead | Space Grotesk | 700 | `20px` | `20px` | `20px` | `160%` | `0em` | `none` |
| `body-md` (`1aii666`) | Feature Copy | Space Grotesk | 400 | `18px` | `18px` | `18px` | `160%` | `0em` | `none` |
| `body-md-bold` (`1kx0m6f`) | Strong UI Text | Space Grotesk | 700 | `18px` | `18px` | `18px` | `160%` | `0em` | `none` |
| `body-base` (`lcwvc7`) | Default Copy | Space Grotesk | 400 | `16px` | `16px` | `16px` | `180%` | `0em` | `none` |
| `nav-link` (`19q2a3f`) | Nav & CTA Label | Space Grotesk | 700 | `16px` | `16px` | `16px` | `180%` | `0em` | `none` |
| `body-sm` (`1bs7zyd`) | Topbar Utility | Space Grotesk | 400 | `14px` | `14px` | `14px` | `180%` | `0em` | `none` |
| `body-sm-bold` (`r3skd8`) | Badge / Meta Bold | Space Grotesk | 700 | `14px` | `14px` | `14px` | `180%` | `0em` | `none` |
| `logo` | Brand Wordmark | Orbitron | 800 | `22px` | `22px` | `22px` | `120%` (`26.4px`) | `0.02em` (`0.44px`) | `none` (`StrongX`) |

### Breakpoints & Containers
- **Desktop**: `@media (min-width: 1200px)` — Max content width `1400px` (in-hero header) / `1280px` (sticky header & main sections), horizontal padding `40px`.
- **Tablet**: `@media (min-width: 810px) and (max-width: 1199px)` — Switches header to Mobile/Tablet compact drawer header (`56px`), horizontal padding `32px`.
- **Mobile**: `@media (max-width: 809px)` — Compact drawer header (`56px`), horizontal padding `16px`.

### Radii, Borders & Shadows
- **Buttons**: `border-radius: 8px`
- **Dropdown Menu**: `border-radius: 8px`, `border: 1px solid rgb(34, 34, 34)`, `background: rgb(17, 17, 17)`, padding `5px`
- **Hero Trust Badge**: Outer shell `border-radius: 40px`, `background: rgba(255, 255, 255, 0.1)`, `border: 0.5px solid rgba(255, 255, 255, 0.2)`, `box-shadow: 0px 0.6px 1.08px -0.83px rgba(0,0,0,0.05), 0px 2.29px 4.12px -1.67px rgba(0,0,0,0.05), 0px 10px 18px -2.5px rgba(0,0,0,0.05)`; Inner pill `border-radius: 40px`, `background: linear-gradient(180deg, rgb(255,255,255) 0%, rgba(255,255,255,0.8) 100%)`, `border: 1px solid rgba(255,255,255,0.5)`

---

## 2. Section-by-Section Structure (Top to Bottom)

0. **Sticky Floating Header (`Desktop 2` / `Mobile`)**:
   - `position: fixed; top: 0; left: 50%; transform: translateX(-50%); width: 100%; z-index: 3;`
   - Desktop (`>= 1200px`): `height: 60px`, `background: #000`, `border-bottom: 1px solid #1a1a1a`, `max-width: 1280px` inner container, `padding: 0 40px`. Contains Logo (`StrongX`), Nav links (`Home`, `About us`, `Services ▾`, `Blog`, `Contact us`), and `Try for FREE` CTA (`128px x 36px`). Initially covered by the Hero's `z-index: 4` top header at `scrollY === 0`, then stays pinned once scrolled.
   - Tablet/Mobile (`<= 1199px`): `height: 56px`, `padding: 0 4px 0 12px`, Logo (`34x29` icon + `StrongX`) + `44x44` animated 2-bar toggle opening full-viewport (`100vh`) mobile menu with links (`Home`, `About us`, `Services` expandable/list: `Gym`, `Yoga`, `Kickfit`, `Group-X`, `Swimming`, `Blog`, `Contact us`), `Try for FREE`, and info card (`Open time`, `Email`, `Phone number`).
1. **Hero Section (`#hero-section`, `100vh`)**:
   - **In-Hero Desktop Header (`110px` height, `z-index: 4`, `background: #000`)**: Left `StrongX` logo (`37x32` SVG + Orbitron 800 `22px` `#efd915`), `1px` `60deg` diagonal divider (`rgb(38, 38, 38)`), right 2-row stack: top utility bar (`6 a.m - 9 p.m (Mon - Sun)` with `clock`, `+259 (0) 256 215` with `phone`, `contact@strongx.com` with `mail` in `#efd915`), horizontal `1px` divider (`rgb(38, 38, 38)`), and main nav bar (`Home`, `About us`, `Services ▾` dropdown with `Gym`, `Yoga`, `Kickfit`, `Group-X`, `Swimming`, `Blog`, `Contact us`, and `Try for FREE` `#efd915` button).
   - **Hero Stage (`flex: 1`)**: Full-bleed responsive gym athlete photo (`mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg` desktop, `TnJyQlSTxUuWAUUwGnecriw03Bg.jpg` tablet, `hrhQ5vHOEaOzdKWVZoBXgfZzvv0.jpg` mobile) + `#000000` `opacity: 0.6` overlay (`z-index: 1`).
   - **Centered Content (`z-index: 2`, `gap: 28px` / `20px` mobile)**:
     - Rotating shimmer border pill badge: `"Trusted by 100k+ clients"`
     - 3-line display `<h1>`: `TRANSFORM` (`#fff`) / `BODY AND MIND` (`#efd915`) / `AT STRONGX` (`#fff`)
     - Centered description (`max-width: 540px` / `288px` mobile): `"With ten years of experience in the health and wellness industry, our fitness solution continues to be a top option throughout the U.S."`
     - `See more →` `#efd915` CTA button (`152x48px` / `44px` mobile) linking to `#our-services`.
   - **Bottom-Left Vertical Social Rail (`z-index: 2`)**: Rotated `90deg` rail (`bottom: 235px; left: -195px` desktop; `bottom: 189px; left: -157px` tablet; `bottom: 82px; left: -54px` mobile) with `80px x 1px` hairlines (`opacity: 0.5`), `"Follow us:"` label, and 4 upright (`rotate: -90deg`) `32x32` SVG icons (`X`, `Instagram`, `LinkedIn`, `YouTube`).
2. **Double Ticker (`#double-ticker`, `216px` height)**: Two crossing angled marquee ribbons (white `#fff` + yellow `#efd915`) scrolling `"GYM • YOGA • KICKFIT • GROUP-X • SWIMMING"` continuously.
3. **Our Services (`#our-services`)**: `"OUR SERVICES"` heading + 5 interactive vertical photo cards (`GYM`, `YOGA`, `KICKFIT`, `GROUP-X`, `SWIMMING`) that expand/reveal on hover.
4. **Feature 1 (`#feature-1`)**: `"LET'S GO TRANSFORM YOUR FITNESS JOURNEY"` + 4 counters (`+100K Clients`, `80 Expert trainers`, `8 Branchs`, `10 Year of experience`) + horizontal gym photo slideshow with prev/next arrows.
5. **Feature 2 (`#feature-2`)**: `"5-STAR PREMIUM FITNESS CENTER"` + 3 icon feature rows (Equipment, Showers/Sauna/Smart Locker, Security) + facility photo.
6. **Body Transformation (`#body-transform-desktop` / `tablet` / `mobile`)**: `"LET'S SEE OUR STUDENTS HAVE TRANSFORMED"` carousel (David 32 / 9 weeks 84kg→75kg / 27%→15%, plus 2 more slides) with rotating circular `"TRAINED BY STRONGX"` emblem, prev/next arrows, and pagination dots.
7. **Expert Trainers (`#expert-trainers`)**: `"EXPERT TRAINERS"` staggered 2-column portrait grid (Alex, Sarah, etc.) with social links overlay.
8. **All Branches (`#all-branchs`)**: `"ALL BRANCHS"` split panel with scrollable 8-branch list on left (StrongX New York, Washington, California, Montana, etc.) and interactive Google Map embed on right.
9. **Testimonials (`#testimonials`, `#121212` bg)**: `"WHAT PEOPLE SAY"` 5-star cards slider (`Angelia Jolie - Model`, `Michael Field - Software engineer`, etc.).
10. **Pricing (`#pricing`)**: `"PRICING"` with service selector (`Gym ▾`), Monthly/Annual toggle (`Save 20%`), and 3 plan cards (`GYM $24/month`, highlighted yellow `FULL SERVICES $48/month`, `PERSONAL TRAINER $20+/session`).
11. **Blog (`#blog`)**: `"OUR LATEST BLOGS"` 1 featured large left card + 2 stacked right cards with category badges (`Excersice`, `Weight loss`, `Nutrition`), dates, and authors.
12. **FAQ (`#faq`, `#f0dd35` bg)**: `"FREQUENTLY ASKED QUESTIONS"` 5 expandable accordion rows with watermark StrongX emblem behind.
13. **Sign Up (`#sign-up`)**: `"FREE 7-DAY TRIAL SIGNUP"` full-bleed dark overlay card with 2-column form (`Name`, `Phone number`, `Email`, `Sevices`, `Branch`, `Submit`).
14. **Footer**: 4-column layout (`StrongX` summary, `Support`, `Contact`, `Social media`) + bottom copyright bar.

---

## 3. Motion Inventory

| Element / Trigger | Effect | Initial | Target / Active | Transition / Physics |
|---|---|---|---|---|
| **Hero Badge** (On mount) | Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.1)` |
| **Hero Badge Shimmer Border** (Continuous) | Rotating conic highlight | `conic-gradient` 4-corner loop | 360° perimeter sweep | `duration: 4s, repeat: Infinity, ease: linear` |
| **Hero H1 Line 1** (`TRANSFORM`) | Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.2)` |
| **Hero H1 Line 2** (`BODY AND MIND`) | Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.3)` |
| **Hero H1 Line 3** (`AT STRONGX`) | Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.4)` |
| **Hero Subtitle** (On mount) | Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.5)` |
| **Hero CTA (`See more →`)** (On mount) | Rise + Fade | `opacity: 0.001, y: 104` | `opacity: 1, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.6)` |
| **Primary Button Hover** | Brighten & center label | `bg: #efd915`, arrow `opacity: 1` | `bg: #f0dd35`, arrow `opacity: 0` | `spring(stiffness: 500, damping: 60, mass: 1)` |
| **Header Nav Links Hover** | Color brighten | `#bdbdbd` / `#dcdcdc` | `#ffffff` | `color 0.3s cubic-bezier(0.44, 0, 0.56, 1)` |
| **Services Dropdown Popover** | Scale + Fade | `opacity: 0, scale: 0.9` | `opacity: 1, scale: 1` | `spring(stiffness: 400, damping: 30, mass: 1)` |
| **Services Dropdown Item Hover** | Subtle surface highlight | `transparent` | `rgba(255, 255, 255, 0.05)` | `duration: 0.15s, ease: [0.44, 0, 0.56, 1]` |
| **Mobile Hamburger Icon** | Morph to `X` | Two bars `38.6%` & `61.4%`, `rotate: 0` | Center `50%`, `rotate: ±45deg` | `spring(stiffness: 500, damping: 60, mass: 1)` |
| **Hero Social Icons Hover** | Color / opacity hover | `opacity: 1` | Hover gesture state | `spring(stiffness: 800, damping: 60, mass: 1)` |
| **Scroll-Triggered Sections** (`whileInView`, `once: true`) | Rise / Slide-in | `opacity: 0, y: 104` or `x: -64` | `opacity: 1, x: 0, y: 0` | `spring(stiffness: 100, damping: 30, mass: 1, delay: 0.1–0.7)` |
| **Double Ticker** (Continuous) | Infinite marquee | `x: 0%` | `x: -50%` | `tween(duration: 16s, ease: linear, repeat: Infinity)` |
| **Trained By StrongX Badge** (Continuous) | Slow rotation | `rotate: 0deg` | `rotate: 360deg` | `tween(duration: 16s, ease: linear, repeat: Infinity)` |

---

## 4. Local Asset Inventory (`public/`)

### Icons (`public/icons/`)
- `/icons/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg` — `40x40` (Carousel Back Arrow)
- `/icons/11KSGbIZoRSg4pjdnUoif6MKHI.svg` — `40x40` (Carousel Next Arrow)
- `/icons/pGiXYozQ3mE4cilNOItfe2L2fUA.svg` — `20x20` (UI Check/Icon)

### Header & Hero Assets (`public/images/`)
- `/images/Xn9VaEkukYNoKAQuRodrlpNMwK4.png` — `72x64` (Favicon / Logo Mark)
- `/images/ghfyMwj84RI86feLdodTbUvJ6tw.jpg` — `1200x630` (OpenGraph Social Image)
- `/images/mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg` — `3028x2010` (Hero Background — Desktop `>= 1200px`)
- `/images/TnJyQlSTxUuWAUUwGnecriw03Bg.jpg` — `1964x2010` (Hero Background — Tablet `810–1199px`)
- `/images/hrhQ5vHOEaOzdKWVZoBXgfZzvv0.jpg` — `1945x2010` (Hero Background — Mobile `<= 809px`)

### Remaining Home Page Assets (`public/images/`, downloaded for Phase 2 sections)
- **Our Services**: `QCoTSMtHpimr9lp2CmaQOtriXU.png` (`2000x1334`), `LqURARtPkDasnz8xNZRw6V7LVc.png` (`989x1033`), `ZiSz1ONCwWlZSSTVgpW4sZm1hI.png` (`714x1200`), `H2mFADPlDeJZEZVhsqozg6Yc0.jpg` (`836x865`), `JrDw3jtgKjcQOYfgKW5tggM5U.jpg` (`1902x3000`)
- **Feature 1 & 2**: `8pjYdTm9Om62CflNUsF8dHqkrlQ.png` (`1620x1334`), `xi1UY2Vgw6DC8jegvqw9EfQio.png` (`3876x2792`), `jkmyDBHwY4QKHAcbt9zzaXIFQA.png` (`2000x1333`), `2AmDHmcEtUuynT8pV9nsBLAMYeU.png` (`4000x1854`), `ZRkgdTk7bfC1Hb0kDHPt7vPLqOk.png` (`1280x853`), `LBvpiw960P7eEQsfPGn4gM6p5s.png` (`1440x1080`), `hhJrVbRqcHPwU6qm1bxtCr1NuXY.png` (`3000x2250`), `EL4yThdzsxP7vQqRvu9qxol0bjA.png` (`1558x1854`), `i6uKTIBELHVGJq1QWiJqLSVgy1Q.png` (`1705x1854`)
- **Body Transformation & Emblem**: `jlRguip3qAe2yg8vOCeqQaSjXWM.png` (`1184x1576`), `rOPdffQI3VMdwiimRxvGU2cF2oc.png` (`1184x1576`), `5kkBdwI23n9LYVUgusefmERsHU.png` (`3228x2848`), `C1L73jv5kSygRY7CLsvDz5CD8.png` (`1536x1536`), `6SCzegXOUU039IxoWekc8Npd0A.png` (`1536x1536`), `62A7xQmdViJaqb0zdQf0alCGBgE.png` (`1453x1536`), `DfZVAWUharKP1TLVdrdGLWV1Y.png` (`1536x1536`), `1Qo2J0STBFnLSCmgXzgjSyQTF4.png` (`1384x1536`), `BmR2bK2QlcPCdG2Y7zi5uwQweIo.png` (`1424x1536`)
- **Trainers & Testimonials**: `A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg` (`1707x2560`), `0cLxYA4WrWZauEbVxzvhnZnEeMA.jpg` (`2000x3000`), `CjTKhc1hqRGghfDwFauIOmxorlk.jpg` (`2000x3000`), `BkUA7IDTw1F9XeejipAbrAOqMU.jpg` (`928x1111`), `jzrHysSekMuteP7XfXiBXwbPvBI.png` (`1652x1500`), `JeJN77ttZoOUDbe5pEfbUU9Vsi0.png` (`1590x1706`), `YLe9Kg9K38qGqirQAuXQXBV6Xs.png` (`980x1233`), `yttWCBVmkuYjgs1AdJTHGUhN1Ho.png` (`2560x1704`), `gz8DYuXQJkafhmkIKWE5O78LIW4.png` (`1024x786`), `KSrnaluwROLXwx2D1UTBl9R0.jpg` (`1608x1030`), `B37muhzdGV2HvdHQiQNYNUrqU.jpg` (`2303x2021`), `kmAvjr5zErm9krQKCtONNEZmxI4.png` (`2000x1333`), `MtoElK2exgWNp9dzR0JkQYBjE.png` (`1024x1184`)
- **Branches & Blog & Sign-up**: `W1L5fI4RpqurtydbmGY5crv0ItM.jpg` (`2500x1666`), `LsEJrnNgbBAk08pLHwNcDRF4oLo.jpeg` (`2000x1334`), `LMf0H8b1MNKO0RwpkoYqfCtUaOg.jpeg` (`2750x1833`), `64IsefqJykeOf5kk2ETV1gkGQ.jpg` (`1000x667`), `LCCMMGLq0ltGKumFa9u0MHb5o.jpg` (`2121x1414`), `PGAbUTA6vfEEZzEnxTdQDESoOU.png` (`1500x1000`), `DOzktr1SJvtZ2JWlN1robGanA.jpg` (`2121x1414`), `HJRDzDi84uefoHHZYsokhFiak.png` (`1920x1170`), `HH8KrojyxZx6X20z1r13CSwiiWE.jpg` (`3648x3648`), `M5XUWRiN6b0DnOOtZSIYrDN5TQ.jpg` (`3000x2088`), `5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg` (`3744x5616`), `1truMc5QP39C9H84qQJEuMaH3M.jpg` (`2048x1152`), `G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg` (`3023x3023`), `AwxeZHpMMezuJ65PAsOHYslnNg.jpg` (`2048x1536`)
