# Waterfalls

Official landing page for **Waterfalls** — a parent company delivering Machine Learning and Deep Learning business solutions as a service across core enterprise domains.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, configured for static export (`output: 'export'`) with no backend server required.

---

## Features

- **Water-Themed UI & Transitions**: Animated ocean gradients, caustic light overlays, floating drop/bubble particles, multi-layer animated SVG wave dividers, ripple click buttons, and a persistent non-overlapping top navigation bar.
- **10 Problem Domains & ML/DL Solutions**:
  1. Working Capital & Inventory Mechanics
  2. Fulfillment, Logistics & Reverse Supply Chain
  3. Revenue Operations & Customer Lifetime Value (CLTV)
  4. Pricing Strategy & Margin Compression
  5. Asset Utilization & Quality Assurance
  6. Financial Risk, Credit & Fraud Operations
  7. Customer Support & Service Delivery
  8. Marketing Mix & Top-of-Funnel Acquisition
  9. Human Resources, Workforce & Labor Optimization
  10. IT Operations & Cybersecurity (SecOps)
- **Interactive Category Filtering**: Filter solutions by Supply Chain & Assets, Revenue & Pricing, Risk/Credit & SecOps, or Support/Marketing & HR.
- **Delivery Formats & Pricing**:
  - **Report** — `₹20,000`
  - **Dashboard** — `₹60,000`
  - **Pipeline** — `₹1,00,000+`
- **Project Inquiry Form**: Validated client intake form integrated with [Web3Forms](https://web3forms.com/) and pre-fillable directly from any domain card or pricing tier.

---

## Tech Stack

- **Framework**: Next.js 15 (`output: 'export'`)
- **UI**: React 19, Tailwind CSS 3, Lucide React
- **Language**: TypeScript
- **Form Handling**: Web3Forms (client-side submission)
- **Containerization / CI**: Docker Compose (`node:22-alpine`) & GitHub Actions

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build & deploy workflow
├── public/Logo.png                # Company logo
├── src/
│   ├── app/
│   │   ├── globals.css            # Tailwind & water-themed CSS animations
│   │   ├── layout.tsx             # Root layout, Google Inter font, metadata
│   │   └── page.tsx               # Landing page composition
│   ├── components/
│   │   ├── About.tsx              # Who We Are section
│   │   ├── BackToTop.tsx          # Floating scroll-to-top button
│   │   ├── DomainContext.tsx      # Shared filter & form pre-fill state
│   │   ├── DomainIcon.tsx         # Domain icon mapper
│   │   ├── Footer.tsx             # Social handles & contact info
│   │   ├── Hero.tsx               # Hero section with water particles & stats
│   │   ├── Navbar.tsx             # Persistent top navigation bar
│   │   ├── Pricing.tsx            # Report, Dashboard & Pipeline tiers
│   │   ├── ProjectForm.tsx        # Client project intake form (Web3Forms)
│   │   ├── Reveal.tsx             # Scroll-reveal wrapper
│   │   ├── RippleButton.tsx       # Button with click ripple animation
│   │   ├── ScrollContainer.tsx    # Main scroll viewport below navbar
│   │   ├── Services.tsx           # 10 problem domain overview cards
│   │   ├── SocialIcons.tsx        # SVG social media icons
│   │   ├── Solutions.tsx          # Filterable domain problem & ML/DL cards
│   │   └── WaveDivider.tsx        # Animated SVG wave transitions
│   ├── data/siteData.ts           # Domains, pricing tiers, form options & links
│   └── utils/scrollToSection.ts   # Smooth section scrolling helper
├── .env.example                   # Environment variable template
├── docker-compose.yml             # Local Docker dev environment
├── next.config.mjs                # Static export & GitHub Pages basePath config
└── package.json
```

---

## Environment Setup

Copy `.env.example` to `.env.local` and set your Web3Forms access key:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
```

> `.env.local` is ignored by `.gitignore` and is not committed to Git.

---

## Running Locally

### Option 1: Using Docker Compose (Recommended if Node.js is not installed)

```bash
docker compose up -d
```

Open **http://localhost:3000** in your browser.

Useful commands:
- View logs: `docker compose logs -f`
- Stop container: `docker compose down`

### Option 2: Using Node.js (v22+)

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

Available npm scripts:
- `npm run dev` — Start development server
- `npm run build` — Build static export into `out/`
- `npm run lint` — Run ESLint checks

---

## Deploying to GitHub Pages

This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) for automated deployment:

1. In your GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:
   - **Name**: `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
   - **Value**: Your Web3Forms access key
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to the `main` branch (or trigger **Deploy Waterfalls to GitHub Pages** manually from the **Actions** tab).
4. Add your live `github.io` domain to your allowed domains in the Web3Forms dashboard.

---

## Contact & Socials

- **Email**: bywaterfalls.official@gmail.com
- **Location**: Bengaluru, India
- **YouTube**: https://www.youtube.com/@bywaterfalls
- **LinkedIn**: https://www.linkedin.com/company/bywaterfalls/
- **Instagram**: https://www.instagram.com/bywaterfalls/
- **X**: https://x.com/bywaterfalls
- **WhatsApp**: https://wa.me/918500695305

