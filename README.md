# Varun Raj Dasa — Portfolio

Interactive, monochrome **Black & White** multi-page developer portfolio themed around **3D musical instruments (Guitar & Grand Piano)**, built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, **Framer Motion**, and **Three.js / React Three Fiber**.

## Pages & Features

- **Home (`/`):** Kinetic typography, interactive monochrome-to-color **Lens / Scan / Color** portrait showcase, interactive **3D Cutaway Guitar** (6 pluckable strings + Web Audio synthesis), and **CC0 3D Grand Piano** (`public/models/grand-piano.glb`).
- **Work (`/work`):** Shared-layout `layoutId` filtering, instant search, and expandable case-study dialogs covering open-source repository studies and original web builds.
- **Lab (`/lab`):** Playable **3D Grand Keybed** (`A–L` / sharps or click), 3D Guitar studio, API request pipeline visualizer, spring physics playground, and interactive dev shell.
- **Experience (`/experience`):** Scroll-linked timeline beam, Anurag University B.Tech CSE track, verified **NVIDIA / Anthropic / OpenAI / Microsoft** certifications, and animated skill gauges.
- **Contact (`/contact`):** Multi-step inquiry composer with SVG checkmark path animation, live IST clock, and direct email/phone/GitHub/LinkedIn links.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Includes `vercel.json` with SPA rewrites so all client-side routes (`/work`, `/lab`, `/experience`, `/contact`) work cleanly on direct loads and refreshes.
