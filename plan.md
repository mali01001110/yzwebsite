# plan.md: PURPLE PLANET frontend rebuild

Living project document. Tick boxes as phases complete. Rules agents must follow
live in [`CLAUDE.md`](CLAUDE.md); this file records *what* is being built and
*where it stands*.

- **Branch:** `purple-planet`, cut from `main`. The previous GSAP attempt was
  stashed as `wip: gsap 2d planet attempt`.
- **Visual reference:** `Cosmic Portfolio Landing Page.png`, at the repo root (local only, gitignored).
- **Stack:** React 19, TypeScript and Vite 8. Animation is Motion for React
  (`motion/react`). Rendering is strictly 2D.
- **Backend:** Django, unchanged by this work.

---

## 1. Concept

Visitors explore one enormous purple alien planet. Scrolling turns the planet
to bring one of seven geographical **territories** into view, and each
territory is one portfolio section. The planet is the visual identity, the
map, and the navigation all at once. There is no moon (the owner removed it). The
background is stars and purple nebulae. **There is no sun.**

### Territory table

| # | Territory | Section anchor | Content | Geography / landmark | Folded-in extras |
|---|---|---|---|---|---|
| 01 | ORIGIN | `#origin` | Home / hero | Illuminated purple coastal city, oceans | — |
| 02 | NEXUS | `#nexus` | About | Purple mountain ranges, lit valleys, rock formations | Resume, Cover Letter |
| 03 | CYBERIA | `#cyberia` | Technical skills | Tech metropolis, skyscrapers, comm towers | — |
| 04 | PROJECTIA | `#projectia` | Projects | Illuminated purple metropolitan districts | — |
| 05 | NEXORA | `#nexora` | Experience | Industrial region, towers, lit facilities | — |
| 06 | ARCHIVIA | `#archivia` | Certifications | Crystalline purple highlands | Education |
| 07 | CONTACTUS | `#contactus` | Contact | Remote coastal communication station | Social links |

### Longitude table (artwork ↔ data contract)

The panorama is 2:1 equirectangular, east-positive, with 0° at its left edge.
Each `TERRITORIES[].longitude` must sit on that territory's landmark in
`public/assets/planet/surface-2048.webp`. The values started evenly spaced at
360°/7, scaled by the 6% seam cross-fade, and were checked by eye with
markers drawn on the processed panorama. **Re-check them whenever the
panorama is regenerated.**

| Territory | Longitude | Latitude | Verified against artwork |
|---|---|---|---|
| ORIGIN | 2° | 14° | [x] mountainous coast |
| NEXUS | 54.7° | −28° | [x] volcanic range |
| CYBERIA | 109.4° | 8° | [x] lit metropolis |
| PROJECTIA | 164.1° | −12° | [x] city districts |
| NEXORA | 218.8° | 34° | [x] northern industrial land |
| ARCHIVIA | 273.5° | −40° | [x] southern highlands |
| CONTACTUS | 328.3° | 22° | [x] coastal region |

---

## 2. Key decisions

- **Planet technique.** One seamless equirectangular panorama sits in a circular
  mask and moves with `translateX`, as a strip holding two copies of the tile.
  A static shading layer (terminator plus limb darkening) turns that motion
  into the look of a turning globe. The lights and clouds layers move in step
  with it. The 7 landmark close-ups crossfade in the territory card, which
  supplies the brief's "coordinated views". There is no `rotateY` and no 3D.
  See ADR 0002 and ADR 0003.
- **Scroll to rotation.** `useScroll` feeds `useTransform(scrollY,
  sectionOffsets, longitudes)` and then `useSpring`. Scroll is the only thing
  that sets rotation. Navigation clicks only scroll.
- **Images.** Spline AI generates and edits all artwork. Its WebGL runtime is
  never shipped. Framer is used for the UI design references only, because the
  Framer MCP has no image-generation API.
- **Content.** The site has 7 nav items. The extra sections (Resume, Cover
  Letter, Education, Social) are folded into territories, as in the table
  above.
- **Fonts.** Orbitron for display, Inter for body and UI. Two families only.

---

## 3. Content sources (never invent)

| Data | Source |
|---|---|
| Hero copy | Headline is the owner's name, "Yann Zakpa" (owner change, replaced "Building Digital Worlds."). The brief: "Full-Stack Web Developer & IT Professional." / intro / CTAs |
| About | Existing About lines and profile rows (old `pages/AboutMe.jsx`) |
| Resume / Cover letter | `src/assets/resume.jpg`, existing cover-letter text |
| Skills | The brief's lists (authoritative), plus real extras from the old `pages/Skills.jsx` |
| Projects | The 9 existing projects (old `pages/MyProjects.jsx`). No live URLs on record |
| Experience | **Software Developer + IT Technician, Artworks International, Cocody, Dec 2026 – Present** (supplied by the user). Freelance Web Developer (Sept 2026 – present), Bluetek CI (Jul 2026), NGSER (May – Jun 2026, internship) and Concentrix (Dec 2024 – Jan 2025), transcribed from the résumé `src/assets/resume.webp` |
| Certifications | CS50x, CS50P (Harvard Online, 2026), CNFDI Information Security Certificate (2024) |
| Education | Baccalaureate, CSM Cocody 2007; Undergraduate Degree in Law, UA 2010 |
| Contact | Email, phone, WhatsApp, LinkedIn, GitHub, Facebook, Instagram, TikTok, YouTube (old `data/social.js`, `pages/Contact.jsx`) |
| Contact API | `POST /api/contact/` `{name,email,message}`. Limits 80/120/2000. Returns 201 `{detail}`. Throttled to 10/h |

---

## 4. Asset manifest (`frontend/public/assets/`)

| File | Method (Spline AI) | Status |
|---|---|---|
| `planet/surface-2048.webp` (+ `-1024`) | edit of the procedural map (text-to-image produced Earth twice) | [x] |
| `planet/lights-2048.webp` | extracted from the surface by the optimiser (cyan pixels) | [x] |
| `planet/clouds` | dropped: clouds are painted into the surface | n/a |
| `moon/*` | generated and made pearly and shiny, then **removed from the site** at the owner's request | removed |
| `nebula/nebula-a.webp`, `nebula-b.webp` (+ `-sm`) | generated | [x] |
| `territories/<id>.webp` ×7 (+ `-sm`) | generated. NEXORA re-exported at full resolution 2026-12-12 | [x] |
| `projects/<slug>.webp` ×9 | generated and exported 2026-12-12 | [x] |

All prompts are recorded in `docs/art-prompts.md`. Images are processed by
`frontend/scripts/optimize-assets.mjs`, which converts to WebP, fixes the
panorama seam, and writes the size manifest.

---

## 5. Phase checklist

- [x] **0.** Create `plan.md` and `CLAUDE.md`; reduce `agent.md` to a pointer
- [x] **1.** Stash the WIP, create branch `purple-planet` from `main`, ignore `ECC/`, set up dependencies, TS, ESLint and Vitest
- [x] **2.** Capability spike. The Spline generation, edit and export path works (see `docs/art-prompts.md`). Framer project created
- [x] **3.** Framer design-reference board: tokens, text styles, components, territory atlas. The image tiles render empty in Framer's screenshot API; check them in the editor
- [x] **4.** Artwork generation, optimisation, longitude verification
- [x] **5.** Design system and architecture (tokens, presets, data, i18n port)
- [x] **6.** Space environment and planet (stars, nebula, planet layers, scroll→rotation, markers)
- [x] **7.** The seven territory sections with real content
- [x] **8.** Navigation (top bar, dot rail, docked territory card, mobile pill nav and sheet)
- [x] **9.** Responsive: desktop, tablet and mobile checked with headless-Chrome screenshots
- [x] **10.** Tests (219 passing), ADR 0003, README, build, commit
- [x] **11.** Project covers exported and checked at 1440 / 390; NEXORA at full resolution

## 6. Definition of done

- `npm run typecheck && npm run lint && npm test && npm run build` all pass.
- `dist/` has no Spline or WASM chunks.
- No console errors.
- Scrolling turns **one continuous** purple planet through all 7 territories, and the nav and dot rail stay in sync.
- The contact form works against Django: success, validation and throttle states.
- Reduced motion, keyboard-only use and the 375 / 768 / 1440 layouts all work.
- There is no sun and no moon. Purple dominates.

## 7. Open items

- [x] **Project covers**: exported from the Spline frame *Project covers sheet* (2026-12-12).
- [x] **NEXORA landmark**: re-exported at full resolution (1264×848 source).
- [x] **Orange Côte d'Ivoire** role: excluded at the owner's request (2026-12-12).
- [x] **Favicon / brand mark**: replaced the "Smartone Metaware" quill with the site's own brand mark (`BrandMark.tsx` geometry on a void tile), at the owner's request (2026-12-12).
- [ ] **Framer board images**: the reference and atlas image tiles render empty in Framer's screenshot API. Check them in the editor.
- [x] **Touch targets**: the project title buttons now meet the 44px minimum. An audit of every focusable element at 1440 and 390 found none under 44×44.
- [x] **Social share image**: `og:image` and `twitter:image` pointed at an SVG, which most platforms don't render. They now use a 1200×630 JPEG (`/assets/og/og-image.jpg`) with a large-image Twitter card.
- [ ] Nothing is pushed, deployed, or published (including the Framer project) without explicit authorization.

## 8. Owner changes during the build

- Experience: Software Developer + IT Technician at Artworks International, Dec 2026 – present.
- Skills:
  - Backend: removed Flask, C and FastAPI.
  - Frontend: added React Native.
  - Databases: added Supabase.
  - Additional: added Framer, Figma, Claude, ChatGPT, Zsh, Expo, Android Studio, MCP Servers, WSL2 and Virtualisation (the last two moved from IT Support); removed the IT Support item; moved Networking and Cybersecurity to IT Support; removed Computer Networking; added PC Assembly to IT Support (Hardware Maintenance added, then removed).
- Social: TikTok is now @mali01001110 and Instagram is now mali01001110.
- Moon: first made pearly white and shiny, then removed entirely.
- Hero headline: "Building Digital Worlds." replaced by "Yann" (white) and "Zakpa" (the gradient accent "Worlds." used).
- Page scrollbar tinted violet on a void track.
- Favicon: the Smartone Metaware quill replaced by the site's brand mark.
- Experience: the Orange Côte d'Ivoire role from the brief is excluded.
- Experience: the four résumé roles added (freelance, Bluetek CI, NGSER, Concentrix), with locations and the résumé's one-line summaries; periods and employers now translate.
- Pointer: the mouse arrow is replaced by a round blue star (glowing orb with four slowly spinning glint rays) that leaves a long sparkle trail. Mouse and trackpad only; the native cursor returns over text fields and open dialogs; reduced motion keeps a static orb with no trail.

## 9. Verification log

- 2026-12-11: contact form tested end to end against local Django via the Vite proxy. An empty submit flags all fields and focuses Name. A valid submit returned 201, showed the success message and cleared the form.
- 2026-12-11: reduced motion (emulated). Navigation jumps instantly, aria-current and heading focus move, the hash updates and the planet snaps to the territory.
- 2026-12-11: headless-Chrome screenshots at 1440 / 820 / 390 px for all territories. No horizontal overflow and no console errors (the analytics beacon only 502s when Django is down).
- Local-only finding, resolved 2026-12-12: the local SQLite database was missing analytics migration 0005 (`analytics_session.import_source`). Applied with `manage.py migrate analytics` after a backup. Production applies it from `startCommand`.
- 2026-12-12: contact form throttle verified locally. The 11th POST within an hour returned 429 and the form showed the "Too many messages" message.
- 2026-12-12: keyboard-only pass in headless Chrome. The skip link is the first stop and moves focus to `<main>`. All of the first 45 stops show the cyan focus ring and are on screen. Project title buttons are 24px tall: they meet WCAG 2.2 AA (24px) but not this project's 44px target.
- 2026-12-12: 9 project covers and the full-resolution NEXORA exported from Spline and optimised. All covers load at 1440 / 390 with no console errors.
- 2026-12-12: touch-target audit at 1440 and 390: no focusable element is under 44×44 px. Share image is in `dist/assets/og/` and served by WhiteNoise from the dist root.
