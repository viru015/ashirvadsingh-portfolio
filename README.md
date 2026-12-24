# Ashirvad Singh — Developer Portfolio

Personal developer portfolio of **Ashirvad Kumar Singh** (`viru015`), Computer Science & Engineering student at Siksha 'O' Anusandhan (ITER), Bhubaneswar, Odisha, India.

Built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, and an interactive Canvas 2D animated winter garden environment driven by a shared wind controller (`prefers-reduced-motion` aware).

## Sections

- **Hero & Editorial Navigation:** Full-width frosted navigation and translucent introduction cards.
- **About & Professional Profile:** Academic background, technical focus, expandable cards, and resume download.
- **Technical Toolkit:** Interactive skill pills linking tools to real project usage.
- **Featured Projects:** VIRU Agent (AgentOS), Interview Copilot, Elyqor, Diskey, DocBack, and CivicFix with image galleries, architecture breakdowns, and live/repo links.
- **Project Milestones:** Filterable engineering timeline with retrospective details.
- **Hackathons & Learning:** Participation history and current areas of study.
- **Contact:** GitHub, LinkedIn, Email, and resume download.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run lint
npm run build
```

Production build outputs static assets to `dist/` via `tsc -b && vite build`.

## Hosting & Deployment

Configured for **Cloudflare Pages** (`ashirvadsingh.pages.dev`) via GitHub Actions (`.github/workflows/deploy.yml`):

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`
- **Preview deployments:** Automatically created on pull requests targeting `main`

To enable automated deployments from GitHub Actions, add these Repository Secrets (`Settings → Secrets and variables → Actions`):

- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with **Account → Cloudflare Pages → Edit** permission
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID for the `ashirvadsingh` Pages project

