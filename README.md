# Ibra Khalid Londang — 3D Developer Portfolio

Personal 3D developer portfolio built with **Next.js (Static Export)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **[@designcodeio/threeui](https://github.com/MengTo/threeui)** (`OrbitalSphereBackground`), ready to deploy to `https://ibra-khalid-londang.github.io`.

## Tech Stack

- **Framework:** Next.js 15 (App Router, `output: "export"`)
- **Language:** TypeScript
- **3D / WebGL:** Three.js + `@designcodeio/threeui` (`OrbitalSphereBackground`)
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide Icons
- **CI/CD:** GitHub Actions → GitHub Pages

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Before Publishing

1. **Your CV PDF:** Place or update your latest CV file at `public/CV_Ibra_Khalid_Londang.pdf` so the **Download CV** and **Resume** buttons open/download it directly.
2. **Update project links:** Edit `src/data/portfolio.ts` to add specific repository URLs (`repoUrl`) or live demo URLs (`liveUrl`) for LumaBooth, Gestura, RuangKita, etc.
3. **Optional screenshots:** Add project screenshots inside `public/projects/` and extend `ProjectItem` in `src/data/portfolio.ts` whenever you're ready.

## Deploy to GitHub Pages (`ibra-khalid-londang.github.io`)

1. Create a public GitHub repository named `ibra-khalid-londang.github.io`.
2. In your repository on GitHub, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push this project to the `main` branch:

```bash
git init
git add .
git commit -m "Initial 3D developer portfolio"
git branch -M main
git remote add origin https://github.com/ibra-khalid-londang/ibra-khalid-londang.github.io.git
git push -u origin main
```

GitHub Actions (`.github/workflows/deploy.yml`) will automatically run `npm run build` and publish the `out/` directory to `https://ibra-khalid-londang.github.io`.
