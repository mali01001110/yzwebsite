# yannzakpa.space

This is the portfolio site of Yann Zakpa. Visitors explore one purple alien
planet: scrolling turns the planet through seven territories, and each
territory is a portfolio section. The site is strictly 2D, made with React,
TypeScript and Motion for React, and backed by a small Django API.

- **Frontend:** `frontend/`. React 19, TypeScript, Vite 8, Motion
  (`motion/react`), Vitest.
- **Backend:** Django 6 + DRF. `api/` handles the contact form, `analytics/`
  holds the first-party analytics pipeline, and `yzwebsiteproject/` holds the
  settings.
- **Hosting:** Render, with Cloudflare in front. The admin lives at the path
  set in `DJANGO_ADMIN_URL`.

Read [`CLAUDE.md`](CLAUDE.md) before changing anything. It holds the project
rules. [`plan.md`](plan.md) has the build plan and current status.

## Prerequisites

- Node 20 or later, and npm
- Python 3.12 or later

## Setup

```bash
# Backend
python -m venv .venv
.venv/Scripts/activate            # Windows. Use `source .venv/bin/activate` elsewhere.
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver        # http://127.0.0.1:8000

# Frontend (second terminal)
cd frontend
npm install
npm run dev                       # http://localhost:5173. Proxies /api to Django.
```

## Frontend commands

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run typecheck` | `tsc -b` (strict) |
| `npm run lint` | ESLint |
| `npm test` | Vitest: unit and component tests |
| `npm run build` | Typecheck, then a production build into `frontend/dist` |
| `npm run assets` | Rebuild `public/assets` and the size manifest from `assets-src/` |

## Deploying: `frontend/dist` is committed

Render's build stage has no Node toolchain, so Django serves the
**committed** `frontend/dist`. After any frontend change, run
`npm run build` and commit `frontend/dist` together with the source.
`dist/index.html` is rendered as a Django template, so never put two curly
braces next to each other in `frontend/index.html`.

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | frontend build | API origin. Leave it empty when Django serves the frontend (same origin). |
| `DJANGO_ADMIN_URL`, `DJANGO_SECRET_KEY`, `DATABASE_URL`, … | Render / `.env.local` | Backend configuration. See `render.yaml` and `yzwebsiteproject/settings.py`. |

Secrets go in `.env.local` locally and in Render environment variables in
production. Both are gitignored. Never commit them.

## Artwork

Spline AI generated every image on the site. The prompts and the
export-and-optimise pipeline are in [`docs/art-prompts.md`](docs/art-prompts.md).
Architecture decisions are recorded in [`docs/adr/`](docs/adr/).
