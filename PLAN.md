# Cittel Website — Build Plan

## Company Profile

| Field | Value |
|---|---|
| Legal name | Coppens Computercenter BV |
| Brand name | Cittel |
| Address | Koning Leopoldlaan 20D, 9990 Maldegem |
| Phone | 050 71 94 29 |
| Email | info@cittel.be |
| VAT | BE 0475.096.892 |
| Founded | 2001 (Jan & Filip Coppens) |
| Staff | 5–9 persons |
| Facebook | facebook.com/cittelmaldegem |

## Services

- **Remote support** — TeamViewer-based, Windows & Mac
- **Cloud computing** — reduced infra costs, pay-per-use
- **Repair service** (Hersteldienst) — hardware & software repairs
- **Telenet Center** — authorized reseller/partner
- **Apple Reseller** — Apple products
- **Synology** — NAS/storage partner
- **IT for business** — custom advice, fast interventions, budget transparency

## Opening Hours

| Day | Hours |
|---|---|
| Monday–Friday | 09:00–12:00 / 13:00–18:00 |
| Saturday | 10:00–13:00 |
| Sunday | Closed |

---

## Tech Stack Decision

**Chosen: Vanilla HTML + CSS + JS (static site)**

Reasons:
- No build tooling needed — simple to deploy on GitHub Pages
- Fast, lightweight, maintainable by non-developers
- No framework lock-in

---

## Site Structure

```
rep-cittelbe/
├── index.html          # Home page
├── diensten.html       # Services page
├── contact.html        # Contact page
├── teamviewer.html     # TeamViewer remote support download page
├── css/
│   ├── style.css       # Main styles
│   └── components.css  # Reusable component styles
├── js/
│   └── main.js         # Navigation, mobile menu, interactions
├── img/
│   ├── logo.svg        # Cittel logo (created)
│   ├── hero-bg.webp    # Hero background
│   └── partners/       # Synology, Telenet, Apple logos
├── .github/
│   └── workflows/
│       └── deploy.yml  # GitHub Pages auto-deploy
└── README.md
```

---

## Pages & Content

### 1. Home (`index.html`)
- **Hero**: "Uw lokale IT-partner in Maldegem" — CTA buttons: Diensten / Contact
- **USP strip**: 3 cards — Snelle hulp / Persoonlijk advies / Lokale service
- **Services overview**: Grid of 6 service cards with icons
- **Remote support CTA**: TeamViewer banner with download links
- **Partners strip**: Synology, Telenet, Apple logos
- **Footer**: address, hours, contact, social links

### 2. Diensten (`diensten.html`)
- Detailed service descriptions for each offering
- Icons and short paragraphs per service

### 3. Contact (`contact.html`)
- Address with embedded Google Maps iframe
- Phone, email, hours table
- Contact form (mailto fallback)

### 4. TeamViewer (`teamviewer.html`)
- Explanation of remote support
- Download buttons for Windows & Mac (linking to teamviewer.com)
- Step-by-step instructions

---

## Design System

### Colors
| Token | Value | Usage |
|---|---|---|
| `--primary` | `#0055A4` | Brand blue (tech/trust) |
| `--primary-dark` | `#003D7A` | Hover states |
| `--accent` | `#FF6B00` | CTAs, highlights |
| `--text` | `#1A1A2E` | Body text |
| `--text-muted` | `#6B7280` | Secondary text |
| `--bg` | `#FFFFFF` | Page background |
| `--bg-alt` | `#F5F7FA` | Section alternate bg |
| `--border` | `#E5E7EB` | Dividers |

### Typography
- **Font**: Inter (Google Fonts) — clean, modern, readable
- **Headings**: 700 weight, tight line-height
- **Body**: 400/500 weight, 1.6 line-height

### Layout
- Max content width: 1200px, centered
- 8px grid spacing system
- Mobile-first responsive breakpoints: 640px, 768px, 1024px

---

## Implementation Steps

1. [x] Research & plan
2. [ ] Set up folder structure + git init
3. [ ] Create design tokens in CSS custom properties
4. [ ] Build shared header/footer (copy into each page)
5. [ ] Build `index.html` (home)
6. [ ] Build `diensten.html`
7. [ ] Build `contact.html`
8. [ ] Build `teamviewer.html`
9. [ ] Add JS: mobile nav toggle, smooth scroll, active nav state
10. [ ] Add GitHub Pages workflow
11. [ ] Final review + README
