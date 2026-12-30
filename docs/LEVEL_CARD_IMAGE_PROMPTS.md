# Level Card Image Prompts

The homepage catalogue (`LevelsCatalogue`) shows one visual card per AEIS
level. Each card has a **hero illustration band** at the top — if a PNG is
present at the listed path, it is shown; otherwise a themed SVG fallback
takes its place so the card always looks finished.

## Where the files go

Place the generated PNGs in:

```
public/images/levels/
```

File names are referenced from `src/data/catalogue/levelVisuals.ts` and must
match exactly. Recommended output: **transparent background PNG,
1600 × 960 (5:3), ~200 KB each after optimisation**. The card itself
renders at 5:3 aspect ratio and the image is cropped with `object-cover`.

## Shared style guide (use for all seven prompts)

Keep every prompt true to the Intellia360 brand:

- **Style:** flat vector illustration, soft gradients, gentle drop
  shadows, chunky rounded shapes, no outlines except where it adds
  playfulness; think modern children's app (Khan Academy Kids, Prodigy)
- **Mood:** warm, curious, confident — never busy
- **Lighting:** diffuse, soft
- **Palette lock-in:** the dominant tints must stay in the gradient range
  of the card (listed per prompt) so the PNG blends into the hero band
- **Characters:** generic cartoon mascots (star, owl, fox, bear). **Never
  copyrighted characters.** No logos, no real people, no text in the
  illustration (the UI adds the text)
- **Composition:** the subject sits roughly centre-right so the top-left
  code sticker (P2, P3, etc.) overlays cleanly; leave ~15% breathing room
  on the top-left and top-right
- **Transparent background** so the gradient shows through

## Per-level prompts

> Copy each prompt verbatim into your image generator of choice (Midjourney,
> SDXL, Imagen, DALL·E, etc.). After the main description, append:
> `--ar 5:3 --style flat-vector --transparent-background` (adapt the flags
> to your tool).

---

### 1 · `p2.png` — Primary 2 (Available)

**Gradient on card:** peach `#ffd3a8` → rose `#ff7fa3`

> Flat-vector cartoon scene: a cheerful round-nosed rocket with a smiling
> face on its porthole, blasting up from a nest of three fluffy pastel
> clouds. A friendly five-point star mascot with tiny eyes and a grin
> floats to the right of the rocket. Warm palette: peach, coral, soft
> pink, cream, with a lemon-yellow flame. Chunky rounded shapes, no
> outlines, soft diffuse lighting, transparent background. Composition
> centre-right of the frame, 1600×960, 5:3, friendly children's-app
> style, no text.

---

### 2 · `p3.png` — Primary 3 (Coming soon)

**Gradient on card:** sky `#bfe4ff` → blue `#4a8bff`

> Flat-vector cartoon scene: an open storybook floating in mid-air with
> pastel pages fanning out, surrounded by tiny white and yellow alphabet
> stars. A chubby cartoon owl mascot wearing round spectacles perches
> playfully on the top edge of the book. Palette locked to sky blue,
> periwinkle, soft cream and a touch of marigold. Chunky rounded shapes,
> no outlines, warm diffuse lighting, transparent background. Subject
> centre-right, 1600×960, 5:3, friendly children's-app style, no text.

---

### 3 · `p4.png` — Primary 4 (Coming soon)

**Gradient on card:** mint `#b9efdc` → teal `#2fb493`

> Flat-vector cartoon scene: three playful geometric shapes — a soft-edged
> cube, a cheerful sphere with a face, and a rounded pyramid — orbiting a
> glowing golden nucleus, like a friendly child's atom. Thin white
> curved orbit lines in the background. Palette locked to mint, aqua,
> teal, white and warm gold. Chunky rounded shapes, no outlines, diffuse
> lighting, transparent background. Subject centre-right, 1600×960, 5:3,
> friendly children's-app style, no text.

---

### 4 · `p5.png` — Primary 5 (Planned)

**Gradient on card:** lavender `#d8c9ff` → royal `#8a6bff`

> Flat-vector cartoon scene: a classic artist's palette with five neatly
> arranged blobs of pastel paint (rose, royal purple, teal, marigold,
> coral), two crossed chunky pencils with rounded erasers behind it,
> and a small curious cartoon fox mascot peeking around the right edge.
> Palette locked to lavender, royal purple, white and warm accents. Soft
> gradients, no outlines, diffuse lighting, transparent background.
> Subject centre-right, 1600×960, 5:3, friendly children's-app style,
> no text.

---

### 5 · `sec-1.png` — Secondary 1 (Planned)

**Gradient on card:** blush `#ffd0e6` → fuchsia `#e467b0`

> Flat-vector cartoon scene: a chunky draftsman's compass and a wooden
> ruler crossed over a light sheet of graph paper floating in the frame,
> with a confident teenage avatar silhouette (no facial features) tipping
> an imaginary graduation cap to the viewer. Palette locked to blush
> pink, fuchsia, white and a touch of cream. Soft gradients, no
> outlines, diffuse lighting, transparent background. Subject
> centre-right, 1600×960, 5:3, friendly students-app style, no text.

---

### 6 · `sec-2.png` — Secondary 2 (Planned)

**Gradient on card:** honey `#ffe08a` → amber `#f29b22`

> Flat-vector cartoon scene: a round-bottomed science beaker gently
> bubbling with pastel liquid, two bright sparkle shapes above it, and
> a small test tube tucked beside it. Palette locked to honey yellow,
> amber, cream and a touch of royal purple for the liquid. Chunky
> rounded shapes, no outlines, diffuse lighting, transparent
> background. Subject centre-right, 1600×960, 5:3, friendly
> students-app style, no text.

---

### 7 · `sec-3.png` — Secondary 3 (Planned)

**Gradient on card:** lilac `#d2b8ff` → violet `#a076f5`

> Flat-vector cartoon scene: an unfurled parchment scroll with two gold
> end-caps, a tall quill resting across it, and two laurel sparkles
> above — scholarly but still friendly, not stiff. Palette locked to
> lilac, violet, warm gold and cream. Chunky rounded shapes, no
> outlines, diffuse lighting, transparent background. Subject
> centre-right, 1600×960, 5:3, friendly students-app style, no text.

---

## Optional: dark-mode variants

Not required. The site is light-themed; the gradient band supplies the
colour the illustration needs to sit against.

## Verifying a generated image

1. Drop the file in `public/images/levels/` at the exact name above.
2. Run `npm run dev` and visit `/`.
3. The card should show your PNG. If it still shows the SVG fallback,
   the file is missing or has a typo in its name.
4. Check the top-left and top-right of the card — nothing important
   should sit there, because the **code sticker** (P2, P3, …) and the
   **availability pill** overlay those corners.
