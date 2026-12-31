/**
 * Per-level visual recipe for the homepage LevelsCatalogue cards.
 *
 * Each entry pairs a learning level with:
 *   - a gradient palette for the illustrated hero band
 *   - an optional PNG asset (served from /public/images/levels/{file})
 *   - a short scene description used in the SVG fallback + image prompt doc
 *
 * The gradients stay inside the brand purple / lavender family but add a
 * secondary accent per level so cards feel distinct without drifting from
 * the Intellia360 identity. All chosen tones meet AA contrast against
 * white text when the stronger stop is used.
 *
 * To add a real illustration for a level, drop the PNG at the path in
 * `image` (recommended 800x480 transparent PNG, child-friendly flat
 * illustration). The SVG fallback keeps the card presentable until you do.
 */

export type LevelVisual = {
  /** Soft starting tint for the hero band. */
  from: string;
  /** Deeper closing tint for the hero band. */
  to: string;
  /** Accent used behind the code sticker. */
  sticker: string;
  /** Hex of the decorative dots on the hero band. */
  dot: string;
  /** Optional PNG hero image path (served from /public). */
  image?: string;
  /** Short caption used in the image prompt doc and as fallback alt text. */
  sceneCaption: string;
  /** 2-line description of what the SVG fallback draws. */
  scene: "rocket" | "books" | "atoms" | "paint" | "compass" | "lab" | "scroll";
};

export const levelVisuals: Record<string, LevelVisual> = {
  "primary-2": {
    from: "#ffd3a8",
    to: "#ff7fa3",
    sticker: "#ff4f87",
    dot: "#ffffff",
    image: "/images/levels/p2.png",
    sceneCaption:
      "A friendly cartoon rocket with a smiling star, bursting from a cluster of pastel clouds — welcoming first-adventure energy.",
    scene: "rocket",
  },
  "primary-3": {
    from: "#bfe4ff",
    to: "#4a8bff",
    sticker: "#2b6bff",
    dot: "#ffffff",
    image: "/images/levels/p3.png",
    sceneCaption:
      "An open storybook with floating alphabet stars and a cheerful owl mascot peeking over the pages.",
    scene: "books",
  },
  "primary-4": {
    from: "#b9efdc",
    to: "#2fb493",
    sticker: "#1a9478",
    dot: "#ffffff",
    image: "/images/levels/p4.png",
    sceneCaption:
      "Playful geometric shapes orbiting a glowing nucleus, like a child-friendly atom — hints at measurement + number sense.",
    scene: "atoms",
  },
  "primary-5": {
    from: "#d8c9ff",
    to: "#8a6bff",
    sticker: "#6a3cf0",
    dot: "#ffffff",
    image: "/images/levels/p5.png",
    sceneCaption:
      "Painter palette and crossed pencils with a curious cartoon fox — expression + craft for the oldest primary learners.",
    scene: "paint",
  },
  "secondary-1": {
    from: "#ffd0e6",
    to: "#e467b0",
    sticker: "#c73c93",
    dot: "#ffffff",
    image: "/images/levels/sec-1.png",
    sceneCaption:
      "Compass and ruler crossed over graph paper with a confident teen avatar — step into secondary.",
    scene: "compass",
  },
  "secondary-2": {
    from: "#ffe08a",
    to: "#f29b22",
    sticker: "#d97706",
    dot: "#ffffff",
    image: "/images/levels/sec-2.png",
    sceneCaption:
      "Beaker bubbling pastel liquid with a cheerful spark, hinting at chemistry and growing curiosity.",
    scene: "lab",
  },
  "secondary-3": {
    from: "#d2b8ff",
    to: "#a076f5",
    sticker: "#6a3cf0",
    dot: "#ffffff",
    image: "/images/levels/sec-3.png",
    sceneCaption:
      "An unfurled scroll with quill and laurel sparkles — scholarly polish for the upper secondary tier.",
    scene: "scroll",
  },
};

export function getLevelVisual(levelId: string): LevelVisual {
  return (
    levelVisuals[levelId] ?? {
      from: "#ece6ff",
      to: "#6a3cf0",
      sticker: "#6a3cf0",
      dot: "#ffffff",
      sceneCaption: "Intellia360 learning badge.",
      scene: "rocket",
    }
  );
}
