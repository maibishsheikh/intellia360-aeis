# Intellia360 AEIS — 3D immersive layer

A depth treatment for the landing page. Copy, sections and their order are untouched:
every change is a wrapper, a class name or a decorative layer that sits behind the content.

Proof: the rendered page text was captured from the original build and from this build and
diffed — identical, 9,196 bytes both ways.

## Run it

```
npm install      # adds one dependency: three
npm run dev      # http://localhost:3000
```

Production build verified on the repo's own Next 15.5.29:

```
npm run build
npm start
```

## What's new

- `src/components/three/DepthScene.ts` — the WebGL layer, plain three.js (no extra React renderer).
  - hero: the logo's 360 orbit rebuilt as three light rings and a volumetric glow behind the photo,
    six beveled glass plates hanging at different depths, an 1,100-point dust field, and a camera rig
    that drifts with the cursor and dollies back as the hero scrolls away.
  - journey: a shader grid floor that only exists in the strip below the step row, and a wireframe orb
    in the top-right corner. No glass and no dust in this section: the five step columns fill the width,
    so anything else would sit on copy.
- `src/components/three/DepthStage.tsx` — mounts the layer only when it can add something: motion is
  allowed, WebGL exists, and the section is within 260px of the viewport. Pauses offscreen, disposes on
  unmount. It also paints a canvas mask from the section's real layout: the layer is erased, with a soft
  30px falloff, over every heading, paragraph, link, button and list item, so the 3D can only ever appear
  in the gaps around the content. The mask is rebuilt on resize and after fonts load.
- `src/components/ui/Tilt3D.tsx` + `globals.css` — cards lean toward the cursor (up to 7°) and lift
  16px on the Z axis on hover. Off on touch devices and for reduced motion.
- `src/components/ui/Reveal.tsx` — content settles in from 8° of rotateX, so sections rise out of depth.
- Wired into: Hero (depth layer + tilted programme card), LearningJourney (depth layer), WhyChooseUs,
  WhatIsAEIS, LevelsCatalogue and TargetStudents (tilt wrappers).

## Accessibility and safety

- Text always wins: the depth layer is masked out wherever the section holds words (see DepthStage above),
  so no ring, plate, glow or particle can cross a headline, a paragraph, a button or a nav item.
- `prefers-reduced-motion: reduce`: no canvas is created at all; the page is the original flat design.
- No layout shift: the canvas is absolutely positioned and never in flow; card wrappers occupy the same box.
- Decorative layers are `aria-hidden` and `pointer-events-none`.
- Text contrast is unchanged: nothing is drawn above content, and the glass and glow opacities are tuned
  to stay behind the copy.

## Files

- `aeis-3d-layer.patch` — `git apply` in the repo root.
- `aeis-3d-layer.zip` — the same files, ready to drop in.
