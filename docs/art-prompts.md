# Art prompts and asset provenance

All artwork on the site was generated with **Spline AI** (Hana 2D tools,
NanoBanana renders) in the Spline file *Purple Planet — Artwork*. Spline is
used only as an image generator; its runtime never ships. Raw exports live in
`frontend/assets-src/` (gitignored if large) and are processed by
`frontend/scripts/optimize-assets.mjs` into `frontend/public/assets/`.

**Getting pixels out of Spline.** Spline's MCP exposes no download URL. Export
the image's frame with `2d_export_html({ frame_id, inline_images: true })`;
the harness saves the result to a JSON file; then run:

```bash
node frontend/scripts/extract-spline-image.mjs <tool-result.json> <group>/<name>
```

Spline's Hobby plan allows 100 MCP tool calls per day. A full asset batch
(generate + review + export) costs about 3 calls per image.

---

## Planet surface — `planet/surface-*.webp`, `planet/lights-2048.webp`

Text-to-image prompts for a "world map" (including the word
*equirectangular*) produced a **recoloured Earth** twice — rejected, the brief
forbids a realistic Earth. The accepted surface is an **image edit** of the
earlier procedural map (`tools/generate_planet_art.py`, recovered from the WIP
stash), which has invented coastlines and a landmass at each territory
longitude. The edit restyles it while keeping the geography:

> Repaint this flat map as a highly detailed cinematic satellite view of an
> alien planet surface. Keep every coastline, continent shape, island and their
> exact positions unchanged. Landmasses: deep purple and dark violet terrain
> with lavender mountain ridges, violet canyons and crystalline highlands.
> Oceans: royal purple and indigo with subtle electric blue reflections and
> depth gradients. Add glowing cyan city lights and illuminated infrastructure
> networks clustered at the existing bright city spots and along coasts. Add
> faint wispy lavender clouds. Purple dominant palette, no green, no brown, no
> text, keep the flat 2:1 map projection and full image extent.

The edit model returns 1024×1024; the optimiser stretches it back to 2:1,
cross-fades the wrap seam and extracts the cyan city lights into their own
layer. Longitudes were then read off the result by eye (plan.md §1).

## Moon (removed)

The site briefly had a white moon. It was generated with the prompt below,
then made pearly and shiny in post at the owner's request. On 2026-12-11 the
owner removed it from the site. The raw render stays in
`assets-src/moon/moon-raw.png` (local only). Ask before bringing a moon back.

> a single white and silver moon seen from space, full disc, highly detailed
> craters and maria, soft white illumination from upper left, subtle grey
> shadows, crisp edge, isolated centered on pure black background, 2D digital
> illustration, cinematic, no color tint, no purple, no blue

## Nebulae — `nebula/nebula-a.webp`, `nebula/nebula-b.webp`

- **A:** deep space nebula clouds in purple violet and magenta, wispy cosmic
  dust, dark midnight blue to black background, scattered faint white and
  lavender stars, nebula concentrated at the left and right edges with dark
  empty center, cinematic astrophotography style digital painting, no planets,
  no sun, no bright light source
- **B:** soft faint violet and indigo nebula haze drifting across a near black
  starfield, subtle electric blue accents, delicate cosmic dust filaments, very
  dark overall, low contrast atmospheric space background, no planets, no sun,
  no bright star

## Territory landmarks — `territories/<id>.webp` (1200×800)

Shared suffix: *cinematic sci-fi digital painting, purple dominant palette, no sun*.

| Territory | Prompt |
|---|---|
| ORIGIN | alien purple coastal city at night on a violet ocean shore, futuristic spires and towers with glowing cyan lights, distant lavender mountains, white moon in purple starry sky |
| NEXUS | alien purple mountain ranges with deep illuminated valleys, mysterious violet rock formations and arches, glowing cyan rivers winding below, lavender mist, starry purple night sky |
| CYBERIA | futuristic alien cyberpunk metropolis of illuminated purple skyscrapers and tall communication towers with cyan beacons, dense glowing infrastructure and skybridges, violet haze |
| PROJECTIA | aerial view of illuminated purple alien metropolitan districts, grids of glowing violet buildings and cyan light trails, holographic construction cranes building new towers |
| NEXORA | alien industrial technological region at night, giant communication towers and radio dishes, illuminated purple factories and power facilities with cyan lights, violet smoke and haze |
| ARCHIVIA | crystalline purple alien highlands, huge luminous violet and lavender crystal formations rising from mountains, glowing cyan inner light, an ancient archive structure among the crystals, starry purple sky |
| CONTACTUS | remote alien communication station on a purple coastal cliff, large satellite dish array and antenna mast with cyan signal beams into the starry violet sky, calm purple ocean, white moon |

NEXORA was first shipped as a 768×512 crop of the sheet's review render (the
daily quota ran out mid-export); it was re-exported at full resolution from
frame *Territory landmarks sheet → nexora* on 2026-12-12.

## Project covers — `projects/<slug>.webp`

Generated in frame *Project covers sheet* of the Spline file and exported on
2026-12-12. A cover missing from the manifest falls back to the PROJECTIA
landmark (`COVER_FALLBACK`).
Each is a stylised illustration, never a fake screenshot.

| Slug | Prompt |
|---|---|
| ovg-library | abstract illustration of a video game discovery library, floating holographic game cartridges and controller silhouettes arranged on glowing shelves, monochrome purple and violet with cyan highlights, sleek sci-fi digital art, no text, no logos |
| pc-paradis | abstract illustration of a PC hardware marketplace, floating glowing graphics card, CPU chip and motherboard circuits in a futuristic purple showroom, cyan accent lighting, sleek sci-fi digital art, no text, no logos |
| smartonedl | abstract illustration of a download manager, streams of glowing data packets flowing down into a crystalline purple container, cyan progress light trails, sleek sci-fi digital art, no text, no logos |
| smartonenote | abstract illustration of a minimalist text editor, floating translucent purple document pages with glowing cyan lines of writing and a cursor, sleek sci-fi digital art, no readable text, no logos |
| servo-jeu-web | playful abstract illustration of a whack-a-mole arcade game, glowing purple holes in a neon grid with a cartoon mole popping out and a cyan hammer arc, sleek sci-fi digital art, no text, no logos |
| portfolio-y2k | abstract illustration of a retro Y2K computer desktop reimagined in purple, translucent pixel windows, chunky retro icons and a glowing CRT monitor, cyan accents, nostalgic sci-fi digital art, no readable text, no logos |
| yzwebsite | abstract illustration of a personal portfolio website as a glowing purple planet with orbiting interface panels and code brackets, cyan accents, sleek sci-fi digital art, no text, no logos |
| aetherium-celeste | cinematic atlas of a fictional planetary system, several stylized purple and lavender planets on elegant orbital rings with star charts and cyan coordinate lines, sleek sci-fi digital art, no text, no sun |
| lyons-gallery | abstract illustration of a family photo gallery, floating polaroid photo frames glowing in warm violet light arranged in a mosaic wall, cyan accents, sleek digital art, no faces, no text |

## Social share image — `assets/og/og-image.jpg`

Not generated: a 1200×630 headless-Chrome screenshot of the live hero (dev
server, 2026-12-12), saved as JPEG. It is not produced by the optimiser.
Recapture it whenever the hero changes visibly.
