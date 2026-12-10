# Mai Xuân Sinh — Developer Portfolio (V5)

Live: **https://xuansinh-portfolio.web.app**

Personal portfolio built with **React 19, TypeScript and Vite**:

- **Swiss-style square grid**: warm paper background, ink type and a single signal-orange accent (#FF4F00), with a dark mode.
- **Bilingual (EN / VI)**, with language and theme remembered between visits.
- **Projects synced with GitHub**: MoMo MIRA, Nexus Sports Center, GoWithBae, Dev Tech Radar and Van Gogh: Starry Night, each with a case-study dialog (problem → build → engineering decisions → lessons), screenshot gallery, live demo and repo links.
- **Downloadable CV** (`public/Mai_Xuan_Sinh_CV.pdf`).

All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Run locally

```bash
npm install
npm run dev     # http://localhost:5177
npm test
npm run build
```

## Deploy

Every push to `main` builds and deploys to Firebase Hosting through GitHub Actions (`.github/workflows/firebase-hosting-merge.yml`).
