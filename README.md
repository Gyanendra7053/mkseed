# M&K SEED GLOBAL (Mk Seed Solutions)

A modern, high-performance web platform for **M&K Seed Global** (Mk Seed Solutions) — an Alternative Legal Services Provider (ALSP) delivering scalable solutions across **Contract Lifecycle Management (CLM)**, **Legal Operations & Analytics**, **Compliance & Risk Governance**, and **Applied Legal AI**.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## 🌟 Overview & Key Features

- **Branded Design System**: Styled in Deep Navy (`#032635`), Warm Ivory (`#f4efe2`), and Light Sky Blue (`#b4dff7`), reflecting trust, professionalism, and modern global excellence.
- **Enterprise Legal Capabilities**: Comprehensive coverage of contract review, CLM platform adoption, multi-jurisdiction litigation support, regulatory compliance, and private equity deal automation.
- **Interactive Tools**:
  - **NDA Cost Savings Calculator** with real-time sliders for estimated annual agreements, cost reductions, and attorney hours saved.
  - **Interactive Solution & Service Pillar Tabs** demonstrating capabilities, SLAs, and deliverables.
  - **Interactive Career Philosophies & FAQs** with responsive accordion expanders.
- **Full Static Prerendering**: Optimized static page generation for lightning-fast delivery and SEO readiness.

---

## 🧭 Page Routes & Navigation Structure

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Full overview with architectural hero, 4 value pillars, service cards, measurable expectation metrics, technology ecosystem partners, and FAQs. |
| `/services` | **Services** | Deep dive into 4 core pillars (CLM, Legal Ops, Compliance, Applied Legal AI) and the 4-step delivery methodology. |
| `/industries` | **Industries** | Specialized solutions across 6 key sectors: Automotive, Private Equity, Technology & SaaS, Healthcare, Banking, and Energy. |
| `/insights` | **Insights** | Thought leadership briefings, category-filtered articles, and the interactive NDA Cost Savings Calculator. |
| `/careers` | **Careers** | Life at Mk Seed, core values & philosophy (Trust, Clarity, Integrity, Responsiveness, Empowerment), and talent inquiries. |
| `/contact` | **Contact** | Inquiry form, consultation requests, global locations, and practice direct lines. |

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Core Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with dedicated automated build compiler (`scripts/compile-css.js`)
- **Icons**: Handcrafted accessible inline SVG iconography
- **Bundler**: Webpack / Turbopack compatible

---

## 📁 Project Structure

```text
mkseed/
├── public/                       # Static public assets
│   ├── images/                   # Cropped visual images (hero, team, logo)
│   │   ├── hero-building.jpg     # Architectural hero banner
│   │   ├── hero-woman.jpg        # Professional visual banner
│   │   └── careers-team.jpg      # Careers team photo
│   └── Logo.jpg                  # M&K Seed Global brand logo
├── scripts/
│   └── compile-css.js            # Standalone Tailwind CSS v4 compiler script
├── src/
│   ├── app/                      # Next.js App Router routes & layouts
│   │   ├── layout.tsx            # Global RootLayout (Navbar + Footer)
│   │   ├── page.tsx              # Homepage
│   │   ├── services/page.tsx     # Services Page
│   │   ├── industries/page.tsx   # Industries Page
│   │   ├── insights/page.tsx     # Insights Page
│   │   ├── careers/page.tsx      # Careers Page
│   │   ├── contact/page.tsx      # Contact Page
│   │   ├── products/page.tsx     # Products redirect to /#products
│   │   ├── globals.css           # Global Tailwind & design variables
│   │   └── compiled-tailwind.css # Production-compiled Tailwind CSS
│   └── components/
│       ├── layout/               # Global navigation & footer
│       │   ├── Navbar.tsx        # Sticky responsive header with cyan pill CTA
│       │   └── Footer.tsx        # Comprehensive 4-column footer
│       ├── home/                 # Homepage sections
│       │   ├── Hero.tsx
│       │   ├── OverviewServices.tsx
│       │   ├── Expect.tsx
│       │   ├── Solution.tsx
│       │   ├── Differentiators.tsx
│       │   ├── Help.tsx
│       │   ├── Partners.tsx
│       │   ├── Testimonials.tsx
│       │   ├── NewsAndBlogs.tsx
│       │   └── Faqs.tsx
│       ├── services/             # Services page components
│       │   ├── ServicesHero.tsx
│       │   ├── ServicesPillars.tsx
│       │   └── ServicesDeliveryModel.tsx
│       ├── industries/           # Industries page components
│       │   ├── IndustriesHero.tsx
│       │   ├── IndustriesGrid.tsx
│       │   └── IndustriesCaseStudies.tsx
│       ├── insights/             # Insights page components
│       │   ├── InsightsHero.tsx
│       │   ├── InsightsFeed.tsx
│       │   └── InsightsCalculatorCta.tsx
│       ├── careers/              # Careers page components
│       │   ├── CareersHero.tsx
│       │   ├── CareersWhy.tsx
│       │   ├── CareersValues.tsx
│       │   ├── CareersFaq.tsx
│       │   └── CareersCta.tsx
│       └── contact/              # Contact page components
│           ├── ContactSection.tsx
│           ├── ContactTestimonials.tsx
│           └── ContactCareersBanner.tsx
├── package.json                  # Scripts and dependencies
├── next.config.ts                # Next.js configuration
├── tsconfig.json                 # TypeScript compiler options
└── README.md                     # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.18.0 or higher
- **npm**: v9.0.0 or higher

### Installation

Clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd mkseed
npm install
```

### Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

Compile Tailwind CSS and create an optimized production build:

```bash
npm run build
```

To run the built production server locally:

```bash
npm run start
```

---

## 🎨 Branding & Theme Guidelines

- **Primary Color 01 – Deep Navy**: `#032635` (RGB: 3, 38, 58) — trust, confidence, professionalism, and stability
- **Primary Color 02 – Warm Ivory**: `#f4efe2` (RGB: 244, 239, 226) — elegance, clarity, and sophistication
- **Secondary Color – Light Sky Blue**: `#b4dff7` (RGB: 180, 223, 247) — clarity, freshness, and modern highlights
- **Surface Contrast**: `#ffffff` crisp white cards and `#021b26` deep navy footer/accents

---

## 📄 License

Proprietary — All rights reserved © M&K SEED GLOBAL (Mk Seed Solutions).
