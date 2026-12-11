# CLAUDE.md: yzwebsite (yannzakpa.space)

This file holds the project-specific rules for AI agents working in this
repository. The two inherited `CLAUDE.md` files (one in `~`, one in
`Meta Dev Projects/`) set the general engineering standards: SOLID, DRY,
security and testing. This file covers what is true **here**: things that are
not obvious from a quick look, and that cost a broken build or a wrong
diagnosis if you guess. The current build plan and its status live in
[`plan.md`](plan.md).

---

## 1. Project and stack

The site is a single-page portfolio for Yann Zakpa, with a first-party
analytics pipeline and a contact API behind it. The page is an exploration of
one purple alien planet. Scrolling turns the planet to reveal seven
**territories**, one per portfolio section.

| Layer | What |
|---|---|
| Backend | **Django 6** + DRF, `django-cors-headers`. Apps: `api/` (contact), `analytics/` (first-party pipeline, see ADR 0001), `yzwebsiteproject/` (settings, urls) |
| Database | SQLite locally (gitignored). **Postgres on Render** in production |
| Serving | Gunicorn + WhiteNoise. Render, with Cloudflare in front |
| Frontend | **React 19 + TypeScript (strict) + Vite 8**, in `frontend/` |
| Animation | **Motion for React** (`motion/react`). CSS keyframes only for cheap decoration (star twinkle) |

The repo is **not** a Node application, despite the `express` entry in the root
`package.json`; that entry is incidental. The root `package.json` only proxies
to `frontend/`. The Django admin is the only admin: it lives at the path set in
`DJANGO_ADMIN_URL`, never `/admin/`, and the React app contains no admin pages.

## 2. Non-negotiables from the brief

- **Strictly 2D.** No Three.js, React Three Fiber, WebGL, WebGPU, Babylon,
  3D models, or the Spline runtime (it renders through WebGL). No `rotateY`
  or other 3D transforms on the planet. Spline AI is allowed **only as an
  offline image generator**: its exported images ship, its runtime never does.
- **No GSAP and no ScrollTrigger.** Motion is the animation system.
- Import from **`motion/react`**, never `framer-motion`.
- **No sun.** No solar disk and no sun-like glowing body.
- **No moon.** The brief asked for a white moon, but the owner removed it
  (2026-12-11). Don't reintroduce one without asking.
- **Purple dominates.** Cyan (`--rgb-signal`) and blue are accents only: active
  states, hairlines, city lights. They are never a surface fill and never body
  text.
- **One continuous planet.** Every planetary view shows the same geography.
  Never generate seven unrelated planets.
- **Never invent personal data**: no dates, roles, achievements, contact
  details, or live URLs that aren't on record. `plan.md` §3 lists the sources.
- **Never publish or deploy without explicit authorization.** That covers
  `git push`, Render, and the Framer project.

## 3. Build and deploy facts

```bash
cd frontend
npm run dev        # Vite dev server (proxies /api to Django on :8000)
npm run typecheck  # tsc -b
npm run lint       # ESLint, keep it clean
npm test           # Vitest
npm run build      # tsc -b && vite build. REQUIRED before every frontend commit

python manage.py runserver   # backend, from the repo root
```

- **`frontend/dist/` is committed on purpose.** Render's build stage has
  Python but no Node, so it cannot compile the bundle. A source change that
  isn't followed by `npm run build` and a committed `dist` does nothing in
  production.
- `frontend/dist/index.html` is rendered by the **Django template engine**.
  Never let `{{` or `}}` appear adjacently in `frontend/index.html`, whether
  in markup, inline CSS or inline JS.
- `vite.config.ts` keeps `resolve.dedupe: ['react', 'react-dom']`. The repo
  root has its own `package.json` with a different React version, so two
  copies exist on disk. Removing the dedupe brings back "Invalid hook call".
- Migrations run from `startCommand` in `render.yaml`, not during the build.
- Only `VITE_`-prefixed environment variables reach the browser.
  `VITE_API_BASE_URL` sets the API origin; it is empty when the frontend is
  served from the same origin.

## 4. Frontend rules

- **TypeScript strict.** No `any`; use `unknown` and narrow it. Write
  `type Props` and destructure in the parameter list. No `React.FC`. Use
  string-literal unions, not `enum`. Use `import type` for type-only imports.
- **Every user-facing string goes through `translate()`** (from
  `useLanguage()`), with a French entry in `src/data/translations.ts`. The map
  is keyed by the **literal English string**: if you reword copy, change its
  key too, or the French silently disappears.
- **Use tokens only.** Colors, spacing, radius, z-index and type scale come
  from `src/styles/variables.css`. Colors are RGB *triplets*
  (`rgba(var(--rgb-accent), 0.4)`) so the translucent washes can be
  re-tinted. Motion durations, easings and springs live in
  `src/animations/transitionPresets.ts`. Components contain no inline numbers
  for timing.
- **Animate transform and opacity only.** Never animate width, height, top,
  left or margin. Keep blur at 8px or less, only on small surfaces, and only
  as a one-shot.
- **Never setState once per frame.** Drive continuous values with
  MotionValues (`useScroll`, `useTransform`, `useSpring`). Update React state
  only when a discrete value changes, such as the active territory index.
- **Reduced motion is a first-class mode.** When `useReducedMotion()` is
  true: no springs, parallax or loops; opacity fades of 0.2s or less only;
  navigation still works.
- **Pause infinite animations** (marker pings, drift) when they are off-screen or
  when `document.visibilityState === 'hidden'`.
- **Wrap conditional UI in `AnimatePresence`** with a `key` and an `exit`.
  Dialogs use native `<dialog>`, which handles the focus trap and Escape;
  return focus to the trigger when one closes.
- **Accessibility (WCAG 2.2 AA).** Contrast is at least 4.5:1 for text and
  3:1 for UI. Touch targets are at least 44px. Focus is always visible. Use
  semantic elements, not clickable `div`s. Icon-only buttons get an
  `aria-label`. Decorative images get `alt=""` and `aria-hidden`. The active
  nav item gets `aria-current`. Provide a skip link.
- **Section-keyed data has one home**: `src/data/territories.ts`. Navigation,
  scroll-spy, the dot rail and the planet all read from it, so they cannot
  drift apart.

## 5. The planet contract

The planet is a **single seamless equirectangular panorama**: one 2:1 image of
the whole world. It moves with `translateX` inside a circular mask, as a strip
holding two copies of the tile, and its lights layer moves in step. There is
no sphere and no camera.

| Name | Role |
|---|---|
| Projection | 2:1 equirectangular, east-positive, 0° at the left edge of the image |
| `TERRITORIES[].longitude` | Where that territory's landmark sits on the artwork, in degrees |
| `usePlanetScroll` | The **only** writer of rotation. It goes from `scrollY` through `useTransform` (section offsets to longitudes) to `useSpring` |

These rules cause real bugs when broken:

- **The shading layer is load-bearing.** Without terminator and limb
  darkening, a flat image moving behind a circle reads as a porthole over a
  moving map, not as a turning globe.
- **Scroll is the only writer of rotation.** Navigation clicks only call
  `scrollIntoView`. A second writer shows up as jitter.
- **Artwork and longitudes move together.** If you regenerate the panorama
  without re-checking the longitudes, the landmarks no longer match their
  labels. Nothing errors; you only see it by eye. Update the longitude table
  in `plan.md` §1 whenever the panorama changes.
- **The panorama must wrap seamlessly.** Fix a visible seam in the image
  itself (the optimize script cross-fades the edges). Never hide it by
  limiting the rotation range.

## 6. Asset pipeline

1. Generate or edit the image with **Spline AI** (2D / Hana tools). Record the
   exact prompt in `docs/art-prompts.md`.
2. Place the raw export in `frontend/assets-src/`.
3. Run `node frontend/scripts/optimize-assets.mjs`. It writes WebP files
   (plus mobile sizes) to `frontend/public/assets/<group>/`, fixes the
   panorama seam, and regenerates `src/data/assetManifest.ts` with sizes, so
   there is no layout shift (CLS).
4. Never replace a genuinely generated image with an arbitrary placeholder.
   Never claim an image was generated or exported when it wasn't.

Framer is used for **UI design references only**. Its MCP has no
image-generation API. The Framer project is a workspace, never the production
site, and it is never published.

## 7. ECC skills: which one to consult for what

`ECC/` is the "everything-claude-code" bundle. It is gitignored and stays
local only. Skills are in `ECC/skills/<name>/SKILL.md`; rules are in
`ECC/rules/{web,react,typescript}/`.

| Concern | Skills |
|---|---|
| Motion | `motion-foundations` (tokens, reduced motion), `motion-patterns` (presence, stagger, `whileInView`), `motion-advanced` (MotionValues, gestures, loops), `fixing-motion-performance` |
| Design and polish | `frontend-design-direction`, `make-interfaces-feel-better`, `baseline-ui`, `design-system` |
| Accessibility | `accessibility`, `fixing-accessibility`, `frontend-a11y` |
| React, TS and build | `react-patterns`, `react-performance`, `vite-patterns`, `ECC/rules/react`, `ECC/rules/typescript` |
| QA | `browser-qa` (375/768/1440, console, keyboard), `react-testing` (role queries, no animated snapshots) |

**Deliberate exceptions to ECC:**

- `baseline-ui` and `design-system` flag purple gradients and glow. The brief
  overrides them: purple is a deliberate token palette. Glow may decorate but
  is never the **only** affordance. Every interactive state also changes
  border, contrast or position.
- Ignore any GSAP snippets in ECC (`ui-ux-pro-max --motion`,
  `rules/web/performance.md`).
- Ignore any `framer-motion` import in ECC examples and use `motion/react`
  instead.
- `ECC/.claude/rules` and `ECC/CLAUDE.md` describe how to develop ECC itself.
  They do not apply to this site.

## 8. Operational facts worth not relearning

- **Diagnose production against Render Postgres, not local SQLite.** The two
  diverge.
- **Analytics deliberately excludes admin pages.** Admin browsing that
  produces no rows is correct behavior, not a broken beacon.
- **Never kill node by image name** (`taskkill /im node.exe`, `pkill node`).
  It takes down the developer's running dev server. Target a specific PID.
- `DJANGO_TRUSTED_PROXY_COUNT=2` is load-bearing: Cloudflare plus Render
  means two forwarding hops.
- Secrets live in `.env.local` and in Render environment variables, and
  `.env*` is gitignored. Never inline a credential.
- **Heredocs have destroyed a file here.** Write long Markdown with the
  file-writing tool, not `bash <<'EOF'`.

## 9. Conventions

- **Commits:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`,
  `chore:`, `test:`).
- **ADRs:** put major decisions in `docs/adr/000N-title.md` with Context,
  Decision and Consequences sections. ADR 0002 covers the 2D panorama and
  ADR 0003 covers the Motion/TypeScript rebuild.
- **Comments explain *why*, not *what*.** Match the reasoning register of
  the existing comments, and don't add noise.
