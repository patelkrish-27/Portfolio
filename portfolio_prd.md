# Project Requirement Document (PRD): Krish Patel's Portfolio Website

## 1. Project Overview

**Objective:** Develop a modern, highly interactive personal portfolio website for **Krish Patel**, cloning the design aesthetics, layout, section structure, typography, and interaction patterns of `https://kelvin-site.vercel.app/`. All content is populated exclusively from Krish Patel's resume and personal information.

**Reference Site:** https://kelvin-site.vercel.app/
**Owner:** Krish Patel
**Type:** Single-Page Application (SPA) with smooth anchor-scroll navigation

---

## 2. Design & Aesthetics Requirements

### 2.1 Color Palette

| Token | Value | Usage |
|---|---|---|
| Background Primary | `#080808` | Main page background |
| Background Secondary | `#0a0f0c` / `#0d1210` | Section alternates / card bg |
| Accent Green | `#1db954` | Buttons, glows, highlights, icons |
| Accent Green Dark | `#17a349` | Hover states |
| Text Primary | `#ffffff` | Headings, key content |
| Text Secondary | `#a0a0a0` | Body text, labels, muted info |
| Border Subtle | `rgba(255,255,255,0.08)` | Card borders, dividers |
| Glass Fill | `rgba(255,255,255,0.04)` | Glassmorphism card backgrounds |

### 2.2 Typography

- **Single Font Family:** `Space Grotesk` (Google Fonts) — used for **all text** (headings, body, labels, buttons).
- **Font Weights:** 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold).
- **Heading sizes:** `text-5xl` / `text-6xl` for section titles, `text-3xl`–`text-4xl` for sub-headings.
- **Load strategy:** Google Fonts CDN with `display=swap` for performance.

### 2.3 Background & Texture

- Global background: `#080808` solid.
- Layered on top: a **repeating circular/dot-grid SVG pattern** at very low opacity (`opacity-[0.04]`), creating a subtle tech texture across the entire page.
- Hero and certain sections add a **radial-gradient spotlight** behind the main content to create depth.

### 2.4 Glassmorphism UI

- Cards: `background: rgba(255,255,255,0.04)`, `border: 1px solid rgba(255,255,255,0.08)`, `backdrop-filter: blur(12px)`.
- Hover state: `box-shadow: 0 0 24px rgba(29,185,84,0.25)` (green glow) + `transform: translateY(-4px)` (physical lift).
- Transition: `all 0.3s ease`.

### 2.5 Iconography

- **Library:** Lucide React.
- Key icons: `Mail`, `Phone`, `MapPin`, `Github`, `Linkedin`, `AppWindow`, `Rocket`, `Code2`, `Cpu`, `Wrench`, `ChevronUp`, `ArrowRight`, `ExternalLink`.

### 2.6 Logo / Monogram

- Header logo: **"KP"** monogram in `Space Grotesk Bold`, colored `#1db954`.
- Or a stylized single letter — finalize before build.

---

## 3. Site Architecture — Single Page Application

All sections are on a **single scrollable page**. Navigation links use `#anchor` smooth-scroll. No separate routes/pages.

### Section Order (top to bottom)

1. Header / Navbar (sticky)
2. Hero
3. About Me
4. Services / Skills
5. Development Process (Workflow Timeline)
6. Featured Projects
7. Career & Academic Path (Timeline)
8. Contact
9. Footer

---

## 4. Section Specifications

### 4.1 Header / Navbar

**Layout:** Full-width sticky top bar. Stays fixed on scroll. Glassmorphism background (`backdrop-blur-md bg-black/40 border-b border-white/5`).

**Left:** Logo — "KP" monogram in green.

**Center:** Navigation links:
- `Home` → `#hero`
- `About` → `#about`
- `Services` → `#services`
- `Skills` → `#skills`
- `Portfolio` → `#projects`
- `Contact` → `#contact`

**Right:** A solid green CTA button — **"Hire Me"** — which scrolls to or opens the contact section.

**Active State:** The currently-visible section's nav link is highlighted in `#1db954`.

**Mobile:** Hamburger menu that opens a full-screen or slide-in drawer with the same links.

---

### 4.2 Hero Section

**Background:** `#080808` + dot-grid overlay + centered radial green glow (very subtle, `rgba(29,185,84,0.08)`).

**Content (vertically centered, text left-aligned):**

```
Hi, I'm
Krish Patel.
[Typewriter: "Full-Stack Developer" / "React Native Developer" / "IoT Enthusiast" / "Problem Solver"]
```

- **Headline styled as:** Large bold white text with the name "Krish Patel" in `#1db954` green.
- **Typewriter sub-headline:** Cycles through 2–3 short role strings with a blinking green cursor.
- **Sub-tagline (static, below typewriter):** _"Transforming ideas into scalable, performant digital products."_
- **CTA Buttons (side by side):**
  - Primary (solid green): **"View Projects"** → scrolls to `#projects`
  - Secondary (outline): **"Download CV"** → links to `resume.pdf` (opens/downloads)

---

### 4.3 About Me Section

**Section Heading:** `About Me.` — white text with a trailing green period.

**Layout:** Two-column grid (`grid-cols-1 md:grid-cols-2 gap-12`).

**Left column — Bio:**
> "Innovative Computer Engineering student with strong programming skills and hands-on experience in mobile app development, web development, and IoT solutions. Seeking opportunities to leverage technical expertise in building impactful digital solutions while expanding knowledge in emerging technologies."

- Selected keywords are highlighted inline in `#1db954`: e.g., `mobile app development`, `web development`, `IoT solutions`.
- Below bio: a **"Download CV"** outline button.
- **Optional:** Add a circular profile photo (`w-48 h-48 rounded-full border-4 border-[#1db954]`) above the bio text. If no photo is available, use an SVG avatar placeholder with initials "KP" on a dark background.

**Right column — Personal Info Cards:**
A list of glassmorphism info items, each with:
- A green Lucide icon on the left
- A label (muted text) and value (white text)

| Icon | Label | Value |
|---|---|---|
| `User` | Name | Krish Patel |
| `Mail` | Email | krishpatel27x@gmail.com |
| `Phone` | Phone | +91-951-214-0159 |
| `MapPin` | Location | Vadodara, Gujarat – 390008 |
| `GraduationCap` | Education | Diploma in Computer Engineering |

---

### 4.4 Services / Skills Section

**Section Heading:** `Services I Offer.`

**Layout:** Responsive grid — `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.

Each card is a glassmorphism card with:
- A top green Lucide icon (large, ~32px)
- A **bold title**
- A short **description** (2–3 sentences)
- Hover: green glow + translateY lift

**Cards for Krish:**

| Icon | Title | Description |
|---|---|---|
| `Smartphone` | Mobile Development | Building cross-platform mobile apps using React Native and Flutter. Delivered consumer apps like Webby and CallMyHero. |
| `Code2` | Web Development | Full-stack MERN (MongoDB, Express, React, Node.js) web apps. From landing pages to complex booking platforms. |
| `Cpu` | IoT & Embedded Systems | ESP32 and Arduino-powered smart systems. Experience in wireless control, automations, and sensor integrations. |
| `LineChart` | Optimization & Modeling | Mathematical modeling and operations research for real-world production and logistics problems (Adani Hackathon). |
| `Wrench` | Dev Tools & Workflows | Proficient in Git, GitHub, Firebase, VS Code, and modern dev tooling for collaborative and scalable development. |
| `AppWindow` | UI/UX & Responsive Design | Designing clean, accessible interfaces that work flawlessly across all screen sizes — from mobile to widescreen desktop. |

---

### 4.5 Development Process Section

**Section Heading:** `How I Work.`

**Layout:** Horizontal stepped timeline — evenly spaced steps connected by a green dashed/solid line. On mobile, collapses to a vertical list.

**Steps:**

| Step | Icon | Title | Description |
|---|---|---|---|
| 01 | `Lightbulb` | Discovery & Ideation | Understanding requirements, research, wireframing, and scoping. |
| 02 | `Code2` | Design & Development | Building with clean code, responsive layouts, and modern frameworks. |
| 03 | `Rocket` | Testing & Deployment | QA, performance checks, and deploying to production (Vercel/Netlify). |
| 04 | `Wrench` | Maintenance & Support | Post-launch monitoring, updates, and continuous improvements. |

Each step has a **numbered circular badge** styled in green.

---

### 4.6 Skills & Technologies Section

**Section Heading:** `Tech Stack.`

**Layout:** Grouped by category. Each tech name is rendered as a **pill/badge tag** (`rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm`). Tags are in a flex-wrap row within each category.

**Categories & Tags:**

- **Mobile:** React Native, Expo, Flutter, Dart
- **Frontend:** React.js, HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js, MongoDB, Firebase
- **IoT / Hardware:** C/C++, Arduino, ESP32, Embedded Systems
- **Optimization:** Python, Mathematical Modeling, Operations Research
- **Tools:** Git, GitHub, VS Code, Figma, Postman

---

### 4.7 Featured Projects Section

**Section Heading:** `Featured Work.`

**Layout:** Large responsive cards — `grid-cols-1 md:grid-cols-2` or alternating full-width cards (matching reference site), each containing:
- Project **screenshot / mockup image** (top of card)
- Project **title** (bold, white)
- Short **description** (1–2 sentences)
- Tech stack as **pill tags** (same pill style as section 4.6)
- Two action buttons: `GitHub` (icon + link) and `Live Demo` (icon + link, if applicable)

**Hover:** Full card glows green, slight lift.

**Footer of section:** A `"View All Projects on GitHub →"` link button pointing to `https://github.com/patelkrish-27?tab=repositories`.

**Projects:**

#### 1. Adani Hack Innovate 2026 — Clinker Optimizer
- **Date:** January 2026
- **Description:** Mathematical optimization model for clinker production and transportation cost reduction. Secured **2nd Prize (₹50,000)** at Adani's national innovation hackathon.
- **Role:** Optimization Model Developer
- **Tech:** Python, Operations Research, Mathematical Modeling
- **GitHub:** `https://github.com/patelkrish-27/clinker-optimizer` _(replace with actual repo URL or mark as private)_
- **Live:** N/A
- **Image:** Screenshot or diagram of the optimizer dashboard / model output

#### 2. Webby — Restaurant Discovery App
- **Date:** Jan 2025 – Apr 2025
- **Description:** Full-stack MERN + React Native mobile app for restaurant discovery and table booking with real-time listings.
- **Tech:** React Native, Expo, Node.js, Express.js, MongoDB, Firebase
- **GitHub:** `https://github.com/patelkrish-27/webby` _(replace with actual repo URL)_
- **Live:** N/A
- **Image:** App mockup screenshot

#### 3. 5starjourney.in — Travel Agency Website
- **Date:** Apr 2025 – May 2025
- **Description:** Freelance live production website for a travel agency — fully responsive, SEO-optimized, and deployed.
- **Tech:** HTML, CSS, JavaScript, React.js
- **GitHub:** `https://github.com/patelkrish-27/5starjourney` _(replace with actual repo URL or mark as private/client)_
- **Live:** https://5starjourney.in
- **Image:** Website screenshot

#### 4. Smart Switches — IoT Home Automation
- **Date:** Jun 2024 – Nov 2024
- **Description:** ESP32 + Arduino-based smart home system with mobile app control over Wi-Fi for switching home appliances remotely.
- **Tech:** C/C++, ESP32, Arduino, React Native
- **GitHub:** `https://github.com/patelkrish-27/smart-switches` _(replace with actual repo URL)_
- **Live:** N/A
- **Image:** Hardware photo or app screenshot

#### 5. CallMyHero — Emergency Assistance App
- **Date:** July 2023
- **Description:** Flutter-based emergency assistance mobile app. Awarded **"Best Application"** at CodeDay Hackathon.
- **Tech:** Flutter, Dart, Firebase
- **GitHub:** `https://github.com/patelkrish-27/callmyhero` _(replace with actual repo URL)_
- **Live:** N/A
- **Image:** App mockup screenshot

---

### 4.8 Career & Academic Path Section

**Section Heading:** `My Journey.`

**Layout:** Vertical timeline — a centered vertical green line with alternating left/right content cards. On mobile: single-column with left-aligned line.

Each timeline entry includes:
- **Year/Date range** badge (green pill)
- **Title** (Role or Degree — bold white)
- **Institution / Organization** (muted text)
- **Description** (1–3 bullet points or sentences)

**Timeline Entries (chronological, newest first):**

| Date | Type | Title | Organization | Notes |
|---|---|---|---|---|
| Jan 2026 | Achievement | 2nd Prize — Adani Hack Innovate | Adani Group | Clinker optimizer; ₹50,000 prize |
| Apr–May 2025 | Freelance | Web Developer | 5starjourney.in | Live travel agency site |
| Jan–Apr 2025 | Project | Full-Stack Developer | Webby App | MERN + React Native |
| Jun–Nov 2024 | Project | IoT Developer | Smart Switches | ESP32/Arduino home automation |
| Jul 2023 | Achievement | Best Application — CodeDay Hackathon | CodeDay | CallMyHero Flutter app |
| 2022–2025 | Education | Diploma in Computer Engineering | MSU Polytechnic, Vadodara | Score: up to 82.3% |
| 2021–2022 | Education | Secondary School Certificate (SSC) | Ambe Vidhyalay | Percentage: 87% |

---

### 4.9 Contact Section

**Section Heading:** `Get In Touch.`

**Layout:** Two-column layout on desktop — contact info cards on the left, contact form on the right.

**Left — Contact Info Cards:**
Each rendered as a glassmorphism info card with icon + label + value:
- `Mail` → krishpatel27x@gmail.com
- `Phone` → +91-951-214-0159
- `MapPin` → Vadodara, Gujarat – 390008
- Social links: GitHub (`https://github.com/patelkrish-27`), LinkedIn (`https://linkedin.com/in/krish-patel-27` — **replace with actual URL**), WhatsApp (`https://wa.me/919512140159`)

**Right — Contact Form:**

Fields:
1. Full Name (text input)
2. Email Address (email input)
3. Phone Number (text input, optional)
4. Subject (text input)
5. Message (textarea, min 4 rows)

Submit Button: Solid green **"Send Message →"** button (full width).

**Form Submission Backend:** Use **EmailJS** (client-side, no backend required) or **Formspree** as the email forwarding service. Configure to send messages to `krishpatel27x@gmail.com`.

**Success State:** Show a green success toast/banner after submission.

---

### 4.10 Footer

**Layout:** Dark background (`#060606`), three-column grid on desktop, stacked on mobile. Separated from main content by a subtle top border.

**Column 1 — Brand:**
- "KP" logo in green
- One-liner: _"Building scalable solutions, one commit at a time."_
- Social icons row: GitHub (`https://github.com/patelkrish-27`), LinkedIn (**replace with actual URL**), WhatsApp (`https://wa.me/919512140159`) — each a circle icon button

**Column 2 — Quick Links (Discover):**
- Home, About, Services, Skills, Portfolio, Contact

**Column 3 — Expertise / Journey:**
- Mobile Development, Web Development, IoT & Embedded, Optimization, Contact

**Bottom bar:** Centered copyright line — `© 2026 Krish Patel. All rights reserved.`

---

## 5. Scroll UX — Back to Top Button

A floating **circular button** fixed at `bottom-8 right-8`. Contains an `ChevronUp` icon. A **green SVG stroke ring** surrounds the button that fills as the user scrolls down (scroll-progress indicator). On click, smoothly scrolls back to `#hero`.

Visible only after the user has scrolled past the hero section.

---

## 6. Animations & Motion

| Element | Animation |
|---|---|
| Section headings | Fade in + slide up on scroll enter (Framer Motion `useInView`) |
| Cards (all types) | Fade in with staggered delay per card |
| Hero headline | Typewriter character-by-character reveal |
| Page transitions | Subtle opacity fade |
| CTA buttons | Scale pulse on first render to draw attention |
| Timeline entries | Slide in from alternating left/right sides |
| Nav active highlight | Smooth color transition on active link |

**Animation Library:** Framer Motion (`framer-motion`).

---

## 7. Responsive Design Breakpoints

| Breakpoint | Behavior |
|---|---|
| `< 640px` (mobile) | Single column, stacked layout, hamburger nav |
| `640px–1024px` (tablet) | 2-col grids, collapsible nav |
| `> 1024px` (desktop) | Full layout as specified per section |

Use Tailwind CSS responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`.

---

## 8. Technical Stack & Guidelines

### 8.1 Core Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 14** (App Router) or **Vite + React** |
| Styling | **Tailwind CSS v3** |
| Animations | **Framer Motion** |
| Icons | **Lucide React** |
| Font | **Google Fonts — Space Grotesk** |
| Form Backend | **EmailJS** or **Formspree** |
| Deployment | **Vercel** (recommended, free tier) |

### 8.2 Performance

- Use `next/image` (if Next.js) or lazy-loading `<img loading="lazy">` for all project images.
- Defer non-critical JS.
- Target Lighthouse score: ≥ 90 Performance, ≥ 90 Accessibility.

### 8.3 SEO

- `<title>Krish Patel | Full-Stack & Mobile Developer</title>`
- Meta description: _"Portfolio of Krish Patel — Computer Engineering student specializing in React Native, MERN Stack, and IoT solutions. Based in Vadodara, Gujarat."_
- Open Graph tags: `og:title`, `og:description`, `og:image` (screenshot of hero), `og:url`.
- `<meta name="robots" content="index, follow">`

### 8.4 Favicon

- Use "KP" monogram generated as a 32×32 SVG favicon in `#1db954` green on dark background.

### 8.5 Smooth Scroll

```css
html {
  scroll-behavior: smooth;
}
```

Or use Framer Motion `<motion.div>` with `whileInView` scroll triggers.

---

## 9. Asset Checklist (Items to Collect Before Build)

- [ ] Resume PDF (`resume.pdf`) for CV download link
- [ ] Profile/avatar photo (for About section — circular, min 400×400px; fallback to "KP" SVG initials avatar)
- [ ] Project screenshots or mockup images (one per project — at least 600×400px)
- [ ] **LinkedIn profile URL** _(currently placeholder — confirm: `https://linkedin.com/in/krish-patel-27` or provide actual)_
- [ ] **Per-project GitHub repository URLs** _(placeholders added — replace each `patelkrish-27/<repo>` with actual repo names, or mark private repos accordingly)_
- [ ] Live URL for 5starjourney.in (confirm current status — currently listed as `https://5starjourney.in`)
- [ ] EmailJS account credentials (Service ID, Template ID, Public Key)
- [ ] Favicon SVG/PNG file (`KP` monogram, 32×32, `#1db954` on dark background)

---

## 10. Out of Scope (For V1)

- Blog or articles section
- CMS integration
- Authentication / dashboard
- Light mode / theme toggle
- Multi-language support
