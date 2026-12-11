# 2. Build the planetary portfolio in 2D, not WebGL

Date: 2026-12-11

Status: **Accepted** — supersedes the Spline direction recorded in the previous
`plan.md` (`space-3d-redesign`).

## Context

The frontend is being rebuilt around a single idea: the site is an exploration
of one purple alien planet, and scrolling rotates that planet to bring each
portfolio section's territory into view. The planet is simultaneously the visual
identity, the geographical map and the navigation mechanism.

Work had already started on this with **Spline**. A scene was authored and
published, `@splinetool/react-spline` and `@splinetool/runtime` were added to
both `package.json` files, and `SplineScene.jsx` + `useSplineScene.js` drove
`MainPlanet.rotation.y` from scroll. An object-name contract between the Spline
editor and the React code was documented in `agent.md` §7.

Two things then forced a reconsideration.

- **The brief rules out 3D entirely.** Three.js, React Three Fiber, Babylon,
  WebGL and WebGPU are all excluded. Spline's runtime renders through WebGL, so
  it is inside the exclusion regardless of how the authoring tool is described.
  There is no partial compliance available.
- **The cost was disproportionate.** `@splinetool/runtime` ships a physics
  engine, a navmesh solver, an audio engine, a font engine and a Gaussian-splat
  decoder as WASM and JS chunks. A production build placed roughly **166 files**
  into `frontend/dist/assets/` — a directory that is *committed to this
  repository* (see `agent.md` §4) — to render one rotating sphere.

The hard problem either approach has to solve is the same: a flat image of a
sphere cannot show its far side, so "rotate the planet" needs a source of
surface data wider than a single view.

## Decision

Render the planet in 2D, from **one seamless equirectangular panorama**.

- The surface is a single 2:1 image of the entire world, scrolled horizontally
  (`background-position-x`) inside a circular mask, with aligned night-lights
  and cloud layers scrolled in step.
- A **static radial shading layer** supplies the curvature. This is the part
  that makes the illusion work: scrolling a flat image behind a circle reads as
  a porthole over a moving map, and the sphere shading plus limb falloff is what
  converts the same motion into rotation.
- Scroll position is the only input. `usePlanetRotation` creates one GSAP
  ScrollTrigger with `scrub` and writes a single CSS custom property,
  `--planet-rot`. Navigation clicks call `scrollIntoView` and let the scrub
  follow.
- Each territory owns a `longitude` in `src/data/territories.js`. The artwork
  places that territory's landmark at that longitude.
- Spline is removed completely: two components, one hook, one data file, one
  stylesheet and two dependencies from two `package.json` files.

The rejected 2D alternative was **seven separately generated views, crossfaded**.
It is easier to art-direct, but nothing holds the geography still between
frames — continents would shift from section to section and the site would read
as seven different planets, which is precisely what the brief forbids. With one
panorama, geographical continuity is a property of the data structure rather
than something to be policed.

## Consequences

**Good.**

- The constraint is satisfied structurally, not by configuration. There is no
  3D code path to accidentally re-enable.
- The bundle loses ~166 chunks including several WASM binaries, and the
  committed `dist` directory shrinks accordingly.
- Geographical continuity is guaranteed by construction. A landmark cannot drift
  between territories, because there is only one image.
- The whole effect degrades cleanly. Under `prefers-reduced-motion` the
  ScrollTrigger is never created and the planet simply parks at the active
  territory's longitude — the page keeps its subject instead of becoming a dark
  rectangle. On mobile, layers are dropped individually rather than the scene
  being withheld wholesale, which is what the Spline version had to do.
- Everything is themeable through the existing token system, because the
  non-image layers are CSS gradients over `rgba(var(--rgb-*), α)`.

**Bad, or at least the price.**

- **The panorama must wrap, and generators do not reliably produce wrapping
  images.** A visible seam at the 0°/360° boundary is the expected failure. It
  is fixed in the image — cross-fading the trailing strip over the leading one —
  and the fallback of mirroring the panorama buys seamlessness at the cost of a
  symmetric world. It must not be worked around by limiting the rotation range.
- **Artwork and longitudes are coupled, and the coupling is silent.**
  Regenerating the surface without re-checking `TERRITORIES[].longitude` yields
  a planet whose landmarks no longer match its labels. Nothing throws; it is
  only visible by eye.
- Lighting is fixed. A static shading layer means the terminator cannot move,
  so there is no day/night cycle and no dynamic rim response. This is acceptable
  because the composition is a fixed exterior shot.
- The published Spline scene is orphaned. It still exists at Spline's end;
  nothing in this repository points at it, and the object-name contract that
  documented it has been deleted from `agent.md`.
- A new runtime dependency, **GSAP**, replaces two heavier ones. `framer-motion`
  is also removed — it was used in a single file and its `whileInView` was
  already documented as non-functional in v13.
