# 3. Rebuild the frontend in TypeScript with Motion for React

Date: 2026-12-11

Status: **Accepted**. Supersedes the *mechanism* of ADR 0002 (GSAP
ScrollTrigger writing `--planet-rot`). ADR 0002's core idea is kept: one
seamless equirectangular panorama behind a circular mask, with static shading
supplying the curvature.

## Context

The owner asked for a completely new frontend design. The visual direction
comes from `Cosmic Portfolio Landing Page.png`, and the build follows a
detailed brief. These constraints changed relative to ADR 0002:

- **Motion for React is mandatory.** GSAP and ScrollTrigger are explicitly
  forbidden, so `usePlanetRotation` cannot stay.
- **TypeScript.** The previous app was plain JSX.
- **Real artwork.** The earlier procedural planet art fell far short of the
  reference. The owner chose **Spline AI** for image generation and **Framer**
  for UI design references. The Framer MCP has no image-generation API.
- The site stays strictly 2D: no WebGL, no Spline runtime, no 3D transforms on
  the planet.

## Decision

- **Stack:** React 19, TypeScript in strict mode, and Vite 8. Tests use Vitest
  and Testing Library. Animation uses `motion/react` only.
- **Scroll → rotation:**
  - `PlanetProvider` measures section offsets. It re-measures through a
    ResizeObserver, never per frame.
  - From those offsets it builds piecewise-linear keyframes: hold on each
    territory, turn between territories.
  - `useScroll` feeds `transform` to produce the target rotation, and a
    heavily damped `useSpring` follows it.
  - Rotation is the only writer of the planet. Navigation scrolls.
  - React state holds only the active territory index.
- **Rendering:**
  - The planet is a strip of two panorama tiles moved with `translateX`.
    Using a transform instead of animating `background-position` means a GPU
    composite rather than a repaint.
  - A city-lights layer follows the same offset in `screen` blend mode.
  - Markers use the same linear mapping as the texture (`lib/planetMath.ts`,
    unit-tested), so they stay attached to their landmarks.
  - The planet glides between seven per-territory placements, using spring
    animation on transform and opacity.
  - The territory card cross-fades seven landmark close-ups. These are the
    brief's "coordinated views" of the same world.
- **Reduced motion:** the planet snaps territory to territory. There are no
  springs, parallax or loops; content and navigation are unaffected.
- **Image pipeline:**
  - Spline generates or edits each image.
  - `extract-spline-image.mjs` decodes the image from an inline-image export.
    Spline offers no download URL.
  - `optimize-assets.mjs` produces WebP files, fixes the panorama seam, builds
    the lights layer, and writes a size manifest. The moon from the brief was
    later removed at the owner's request.
  - Prompts are recorded in `docs/art-prompts.md`.
- **Framer:** a private design-reference project ("Purple Planet — Design
  References") holds the token, type and component boards. It is never
  published, and it is not the production site.
- **Content:**
  - The site has seven territories.
  - Resume and Cover letter are folded into NEXUS, Education into ARCHIVIA, and
    Social into CONTACTUS.
  - Nothing is invented. Experience shows only the role the owner confirmed.

## Consequences

**Benefits**

- One animation library, and no GSAP in the bundle.
- Motion values keep scroll handling off React's render path.
- The geometry that makes the illusion work is pure and tested.
- The artwork finally matches the reference.
- Asset sizes come from a generated manifest, so images never cause layout
  shift (CLS).

**Costs**

- **The surface came from an image edit.** Text-to-image prompts for a
  "world map" kept producing Earth. The geography is therefore anchored to the
  old procedural map, and the edit model returns a square image that must be
  stretched back to 2:1, so detail is about 1024 px across 360°.
- **Spline's daily MCP quota (100 calls on the Hobby plan) shapes the
  workflow.** Generating art takes batches, and the project covers were still
  pending export when this ADR was written.
- **Longitudes are read by eye.** They still depend on the artwork (CLAUDE.md
  §5).
- **The consent banner was dropped.** It existed but was disabled. It can
  return if analytics consent becomes a requirement.
