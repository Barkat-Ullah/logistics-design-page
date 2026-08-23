<div align="center">
  <img src="public/images/logo.png" alt="Payload Logistics Logo" width="220" />
  
  # Payload — Worldwide Goods Shipping & Logistics Platform

  <p align="center">
    A state-of-the-art landing page for modern freight forwarding, container shipping telemetry, and end-to-end logistics solutions.
  </p>

  <p align="center">
    <a href="https://logistics-barkat.vercel.app/">
      <img src="https://img.shields.io/badge/Live%20Demo-logistics--barkat.vercel.app-F0501C?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
    </a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js%2016-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React%2019-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript%205-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS%20v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&logo=vercel" alt="Vercel" />
  </p>
</div>

---

## 🌐 Live Demo

Explore the live production deployment: **[https://logistics-barkat.vercel.app/](https://logistics-barkat.vercel.app/)**

---

## ✨ Features & Highlights

- 🚚 **Dynamic Hero Section**: High-impact display typography, Iveco Stralis Hi-Way showcase with live specification chips (*Payload: 3.125 lbs*, *Load Volume: 463 in*, *Load Length: 318 in*), and partner logo showcase (*Netflix, Tibco, Spotify, Zoom, T-Mobile*).
- 🛡️ **3-Tier Service Grid**: Detailed service cards (*Easy Shipment*, *Cheap Price*, *Secure Delivery*) with custom orange icon badges and interactive micro-animations.
- 📱 **Transport & Telemetry Interface**: Featured driver statistics mobile mockup, live AI dispatch tracking card with interactive status badges, and courier connectivity actions.
- 🏆 **Recognition & Metrics**: Large transparent container showcase with floating waypoint badge and 4 key business achievements (*#5 Global SaaS Leader, 14 Years, 30K+ Customers, 4.9/5 Score*).
- ❓ **Animated FAQ Accordion**: Smooth height and opacity transitions via Framer Motion with active accent styling.
- 📩 **Contact & Inquiry Form**: Responsive form with field validation, instant feedback state, and fleet truck visual.
- 🚫 **Themed 404 Not Found Page**: Custom error page styled with logistics coordinates, re-route telemetry card, and quick return actions.
- 📱 **100% Responsive**: Tested across viewports from **320px mobile screens** up to ultra-wide desktop monitors with zero layout shift or overflow.

---

## 🎨 Design System & Color Palette

| Token | Hex / Value | Description |
| :--- | :--- | :--- |
| **Primary Orange** | `#F0501C` | CTA buttons, active accents, icon badges |
| **Dark Black** | `#17140F` | Footer background, callout cards, contrast pill buttons |
| **Page Canvas** | `#F7F3EE` | Main inner cream background |
| **Outer Frame** | `#F3DFD3` | Warm soft peach framing border |
| **Card Surface** | `#FFFFFF` | Feature cards, floating tracking badges |
| **Border Light** | `#E7E1D9` | Subtle dividers and card outlines |
| **Typography** | `DM Serif Display` & `Plus Jakarta Sans` | High-contrast editorial display & modern sans |

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router with Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📁 Project Structure

```bash
logistics-landing-page/
├── public/
│   ├── images/
│   │   └── logo.png              # Payload sunburst logo
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── (layout)/
│   │   │   ├── layout.tsx        # Outer framing & layout wrapper
│   │   │   └── page.tsx          # Main entry route
│   │   ├── components/
│   │   │   ├── pages/
│   │   │   │   ├── HeroPage.tsx          # Hero showcase & partner logos
│   │   │   │   ├── ServiceSection.tsx    # 3-column service grid
│   │   │   │   ├── Transport.tsx         # Mobile mockup & telemetry card
│   │   │   │   ├── RecognitionStat.tsx   # Accomplishments & metrics
│   │   │   │   ├── Faq.tsx               # Animated accordion
│   │   │   │   └── Contact.tsx           # Contact form & fleet truck
│   │   │   ├── shared/
│   │   │   │   ├── Navbar.tsx            # Header with mobile drawer
│   │   │   │   └── Footer.tsx            # Dark footer & newsletter
│   │   │   └── HomeSection.tsx   # Section orchestrator
│   │   ├── globals.css           # Tailwind v4 theme & CSS tokens
│   │   ├── layout.tsx            # Root metadata & Google Fonts
│   │   └── not-found.tsx         # Themed 404 Not Found route
│   ├── assets/                   # High-res transparent PNGs
│   └── lib/
│       └── utils.ts              # cn class merging utility
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Barkat-Ullah/logistics-design-page.git
cd logistics-design-page
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for production

```bash
npm run build
```

---

## 👨‍💻 Author

**Barkat Ullah**
- GitHub: [@Barkat-Ullah](https://github.com/Barkat-Ullah)
- Live App: [logistics-barkat.vercel.app](https://logistics-barkat.vercel.app/)

---

## 📄 License

This project is licensed under the MIT License.
