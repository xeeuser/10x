# Auxano Studio — Website v2.0

**Premium Full Stack Web & App Development Studio**  
Delhi, India · Founded by Pratik Sharma · Est. 2019

---

## 📁 File Structure

```
auxano-studio/
├── index.html   — Full HTML structure (all sections)
├── style.css    — Complete CSS (design, animations, responsive)
├── app.js       — All JavaScript (Three.js, interactions, logic)
└── readme.md    — This file
```

---

## 🚀 What's New in v2.0 (10X Upgrade)

### Design
- **Neural Three.js hero** — multi-layer wireframe sphere, orbit rings, floating nodes, 700+ particles with mouse parallax
- **Animated grid background** — subtle CSS grid overlay with radial mask on hero
- **Hero floating tech cards** — glassmorphism cards showing React, Next.js, Flutter, AI badges
- **Dual-row marquee** — two marquee strips running in opposite directions
- **Featured Case Study section** — full-width FinTrack Pro spotlight with live dashboard mockup
- **Glassmorphism 2.0** — improved depth, blur, border-lighting on all cards
- **Scroll progress bar** — glowing cyan bar at the top of the viewport
- **Noise texture overlay** — subtle grain for depth and premium feel

### Functionality
- **Magnetic buttons** — cursor attraction effect on all CTA buttons
- **Card tilt on hover** — 3D perspective tilt on service, why-us, and team cards
- **Portfolio glow** — radial glow that follows cursor on portfolio cards
- **Pricing toggle** — switch between Monthly Retainer and Per-Project pricing
- **Testimonials auto-play** — auto-advancing slider with touch/swipe support
- **FAQ accordion** — smooth max-height transitions, keyboard accessible
- **Form validation** — real-time field validation with clear error messages
- **Animated counters** — IntersectionObserver-triggered number count-up
- **Typewriter effect** — cycles through: Digital Excellence, Web Experiences, Mobile Apps, AI Solutions, SaaS Products
- **Process line** — animated connector line reveals on scroll entry
- **Page visibility API** — pauses animations when tab is hidden

### New Sections
- **Hero tech cards** — floating glassmorphism badges (React, Next.js, Flutter, AI/ML)
- **Dual-row marquee** — technologies + services scrolling in opposite directions
- **Featured Case Study** — FinTrack Pro deep dive with metrics and tech stack
- **Why Choose Us** — 6-card grid with animated icons
- **Response Guarantee** — contact section trust badge
- **WhatsApp quick link** — direct WhatsApp contact button

### Performance & Accessibility
- Custom cursor hides on touch devices (`hover:none`)
- `prefers-reduced-motion` respected for parallax
- ARIA labels on all interactive elements
- `aria-expanded` on hamburger and FAQ buttons
- `tabindex` on pricing toggle for keyboard access
- `IntersectionObserver` fallback for older browsers
- Safari 100vh CSS variable fix
- Passive event listeners throughout

---

## 🧩 Sections

| # | Section | ID |
|---|---------|-----|
| 1 | Hero | `#home` |
| 2 | Services | `#services` |
| 3 | Stats Band | *(inline)* |
| 4 | About | `#about` |
| 5 | Process | `#process` |
| 6 | Portfolio | `#portfolio` |
| 7 | Featured Case Study | `#showcase` |
| 8 | Tech Stack | `#tech` |
| 9 | Why Choose Us | `#why-us` |
| 10 | Team | `#team` |
| 11 | Testimonials | `#testimonials` |
| 12 | Pricing | `#pricing` |
| 13 | FAQ | `#faq` |
| 14 | Contact | `#contact` |
| 15 | Footer | *(inline)* |

---

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--c-bg` | `#010815` | Page background |
| `--c-bg2` | `#020d20` | Section alternation |
| `--c-primary` | `#2a6be8` | Primary blue |
| `--c-accent` | `#00d4ff` | Cyan accent / glow |
| `--c-bright` | `#6bbaec` | Tags, secondary text |
| `--c-text` | `#b8cfe8` | Body text |
| `--c-muted` | `#6b8aad` | Subdued text |

### Typography
- **Headings** — Syne (Google Fonts) — weights 400–800
- **Body** — DM Sans (Google Fonts) — weights 300–600
- **Code / Labels** — Space Mono (Google Fonts) — weights 400, 700

### Glassmorphism
```css
background: rgba(255,255,255,0.04);
backdrop-filter: blur(12px);
border: 1px solid rgba(107,186,236,0.14);
```

---

## ⚙️ Dependencies

| Library | Version | Source |
|---------|---------|--------|
| Three.js | r128 | cdnjs |
| Font Awesome | 6.5.0 | cdnjs |
| Google Fonts | — | fonts.googleapis.com |

No npm, no build tool. Pure HTML + CSS + JS — open `index.html` directly.

---

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|-----------|--------|
| `> 1100px` | Full desktop layout |
| `≤ 1100px` | Stack about/showcase grids |
| `≤ 900px` | Mobile nav, single-column testimonials |
| `≤ 700px` | Full mobile — stacked everything |
| `≤ 480px` | Compact spacing, 1-column team/tech |

---

## ✏️ Customisation

### Update contact details
In `index.html`, search and replace:
- `hello.auxano@gmail.com` → your email
- `+91 99999 99999` → your phone
- `https://wa.me/919999999999` → your WhatsApp link
- `6 Marg, Delhi, India – 110001` → your address

### Add real social links
Search for `href="#"` within `.footer-socials`, `.contact-socials`, `.tc-social` and replace `#` with actual URLs.

### Change typewriter words
In `app.js`, find `initTypewriter()` and edit the `words` array.

### Add a real form backend
In `app.js`, find `initContactForm()` and replace the `setTimeout` mock with a real fetch to your API endpoint or Formspree/EmailJS.

---

## 🧑‍💻 Team

| Name | Role |
|------|------|
| Pratik Sharma | Founder & Lead Full Stack Architect |
| Ananya Kapoor | UI/UX Design Lead |
| Rahul Verma | Backend Architect |
| Priya Joshi | DevOps & Cloud Engineer |
| Arjun Singh | Mobile App Lead |

---

## 📄 License

© 2026 Auxano Studio. All rights reserved.  
Built with ♥ in Delhi, India.
