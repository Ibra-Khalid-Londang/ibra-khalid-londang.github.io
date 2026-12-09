# Ibra Khalid Londang | 3D Developer Portfolio

Personal 3D developer portfolio live at **[ibrakhalid.dev](https://ibrakhalid.dev)**, built with **Next.js 15 (Static Export)**, **TypeScript**, **Three.js**, **Framer Motion**, and **Tailwind CSS v4**.

## Highlights

- **Interactive Vector Display Typography:** Dual-line autonomous vector selection sweep (`IBRA KHALID` / `LONDANG`) with live glyph pixel readouts, corner anchor handles, and cursor-tracking spring physics (`src/components/InteractiveDisplayTitle.tsx`).
- **Custom Three.js WebGL 3D Stage:** Interactive 3D wireframe icosahedron, intersecting gyroscopic orbital rings, and depth-layered particles orbiting behind a transparent HD portrait cutout (`src/components/Hero3D.tsx`), with automatic pause when off-screen or tab-hidden and full `prefers-reduced-motion` support.
- **Responsive Scroll Choreography:** Mobile-first `100dvh` hero intro that reveals the portrait smoothly on scroll, paired with a top reading progress bar and kinetic specialty marquee.
- **3D Tilt Project Showcase:** Filterable project grid (`Web & Mobile`, `AI & Vision`, `UI/UX & Product`, `Infrastructure`) with spring-based 3D perspective tilt cards, expandable view, and `Escape`-closable detail modals (`src/components/ProjectsSection.tsx`).
- **Achievements, Stack Explorer & Contact:** Highlighted competition/publication milestones, interactive stack tabs (`Web`, `Mobile`, `AI / Vision`, `Infra & Design`), 3D `WarpFieldBackground` contact section, one-click email copy, and direct CV PDF download.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 15 (App Router, `output: "export"`) |
| Language | TypeScript, React 19 |
| 3D / WebGL | Three.js, `@designcodeio/threeui` (`WarpFieldBackground`) |
| Styling & Motion | Tailwind CSS v4, Framer Motion, Lucide React |
| Deployment | GitHub Actions to GitHub Pages (`ibrakhalid.dev`) |

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/
│   ├── CV_Ibra_Khalid_Londang.pdf # Downloadable resume
│   ├── ibra-portrait.png          # Transparent HD hero portrait
│   └── projects/                  # Project screenshots (LumaBooth, Gestura, RuangKita)
├── src/
│   ├── app/
│   │   ├── globals.css            # Obsidian palette tokens, portrait mask, marquee
│   │   ├── layout.tsx             # Metadata, OpenGraph, root layout
│   │   └── page.tsx               # Main page composition & achievements
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky navigation + scroll progress bar
│   │   ├── Hero.tsx               # Mobile-first hero, scroll-linked portrait, marquee
│   │   ├── Hero3D.tsx             # Custom Three.js 3D gyroscope scene
│   │   ├── InteractiveDisplayTitle.tsx
│   │   ├── ProjectsSection.tsx    # 3D tilt cards, filters, detail modal
│   │   ├── AboutHighlights.tsx    # Interactive stack tabs & milestones
│   │   └── ContactSection.tsx     # 3D WarpField backdrop, copy email, links
│   └── data/
│       └── portfolio.ts           # Single source of truth for profile, projects & achievements
├── next.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node.js 24)
- npm 10+

### Run Locally

```bash
git clone https://github.com/Ibra-Khalid-Londang/ibra-khalid-londang.github.io.git
cd ibra-khalid-londang.github.io
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Build Static Export

```bash
npm run build
```

Generates the production static site inside the `out/` directory.

## Customization

- **Content & Links:** Update profile info, projects, links (`liveUrl`, `repoUrl`), and achievements in `src/data/portfolio.ts`.
- **Resume PDF:** Replace `public/CV_Ibra_Khalid_Londang.pdf` to update the downloadable CV.
- **Project Images:** Add or replace screenshots inside `public/projects/` and reference them in `src/data/portfolio.ts`.

## Deployment

Every push to the `main` branch triggers `.github/workflows/deploy.yml`, which runs `npm ci`, `npm run build`, adds `out/.nojekyll`, and publishes `out/` to GitHub Pages at **[https://ibrakhalid.dev](https://ibrakhalid.dev)**.

## Contact

- **Website:** [ibrakhalid.dev](https://ibrakhalid.dev)
- **LinkedIn:** [linkedin.com/in/ibra-khalid-londang](https://linkedin.com/in/ibra-khalid-londang)
- **GitHub:** [github.com/ibra-khalid-londang](https://github.com/ibra-khalid-londang)
- **Email:** `ibrakhalidlondang06@gmail.com`
