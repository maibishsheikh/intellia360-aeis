/**
 * Decorative SVG fallbacks for each level card hero band.
 *
 * Renders a single, playful, flat illustration themed to the level.
 * These are deliberately SVG (not emoji, not raster) so they look crisp at
 * any card size and inherit colours from the hero gradient underneath.
 *
 * All glyphs are generic shapes (rocket, book, atom, palette, compass,
 * beaker, scroll) — no copyrighted characters.
 */

type Props = {
  scene: "rocket" | "books" | "atoms" | "paint" | "compass" | "lab" | "scroll";
  className?: string;
};

export default function LevelHeroScene({ scene, className }: Props) {
  // Common decorative sparkles/dots in the background
  const sparkles = (
    <g opacity="0.85">
      <circle cx="40" cy="50" r="4" fill="white" opacity="0.6" />
      <circle cx="320" cy="40" r="3" fill="white" opacity="0.6" />
      <circle cx="360" cy="120" r="5" fill="white" opacity="0.5" />
      <circle cx="30" cy="200" r="3" fill="white" opacity="0.5" />
      <path d="M380 220 l4 -4 l1 1 l-4 4 z" fill="white" opacity="0.7" />
      <path d="M60 110 l4 -4 l1 1 l-4 4 z" fill="white" opacity="0.7" />
      <path d="M200 20 l3 3 l-3 3 l-3 -3 z" fill="white" opacity="0.55" />
    </g>
  );

  switch (scene) {
    case "rocket":
      return (
        <svg
          viewBox="0 0 400 260"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden
        >
          {sparkles}
          {/* clouds */}
          <ellipse cx="90" cy="210" rx="70" ry="22" fill="white" opacity="0.55" />
          <ellipse cx="315" cy="220" rx="80" ry="22" fill="white" opacity="0.55" />
          {/* trail */}
          <path d="M160 230 Q190 260 220 230" stroke="white" strokeWidth="6" strokeLinecap="round" opacity="0.65" fill="none" />
          {/* rocket body */}
          <g transform="translate(160 55)">
            <path d="M40 0 C60 20 70 60 70 120 L10 120 C10 60 20 20 40 0 Z" fill="white" />
            <circle cx="40" cy="55" r="16" fill="#6a3cf0" />
            <circle cx="40" cy="55" r="9" fill="#ffd3a8" />
            {/* fins */}
            <path d="M10 95 L-10 135 L10 135 Z" fill="#6a3cf0" />
            <path d="M70 95 L90 135 L70 135 Z" fill="#6a3cf0" />
            {/* flame */}
            <path d="M25 135 Q30 160 40 180 Q50 160 55 135 Z" fill="#ffd34a" />
            <path d="M32 135 Q36 152 40 168 Q44 152 48 135 Z" fill="#ff8c3a" />
          </g>
          {/* smiling star */}
          <g transform="translate(300 60)">
            <path d="M20 0 L25 15 L40 15 L28 25 L33 40 L20 31 L7 40 L12 25 L0 15 L15 15 Z" fill="#fff2a8" stroke="#ffb400" strokeWidth="1.5" />
            <circle cx="15" cy="20" r="1.4" fill="#2a0f63" />
            <circle cx="25" cy="20" r="1.4" fill="#2a0f63" />
            <path d="M15 26 Q20 30 25 26" stroke="#2a0f63" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );

    case "books":
      return (
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
          {sparkles}
          {/* open book */}
          <g transform="translate(90 70)">
            <path d="M0 20 Q50 0 110 20 L110 130 Q50 110 0 130 Z" fill="white" />
            <path d="M110 20 Q170 0 220 20 L220 130 Q170 110 110 130 Z" fill="white" />
            <path d="M110 20 L110 130" stroke="#d6cefb" strokeWidth="2" />
            <g stroke="#9c8fe6" strokeWidth="3" strokeLinecap="round">
              <line x1="20" y1="45" x2="90" y2="45" />
              <line x1="20" y1="65" x2="90" y2="65" />
              <line x1="20" y1="85" x2="70" y2="85" />
              <line x1="130" y1="45" x2="200" y2="45" />
              <line x1="130" y1="65" x2="200" y2="65" />
              <line x1="130" y1="85" x2="180" y2="85" />
            </g>
          </g>
          {/* owl */}
          <g transform="translate(305 40)">
            <circle cx="30" cy="35" r="28" fill="white" />
            <circle cx="20" cy="30" r="8" fill="#2a0f63" />
            <circle cx="40" cy="30" r="8" fill="#2a0f63" />
            <circle cx="20" cy="30" r="3" fill="white" />
            <circle cx="40" cy="30" r="3" fill="white" />
            <path d="M28 40 L30 44 L32 40 Z" fill="#ffb400" />
            <path d="M5 20 L15 15 L15 25 Z" fill="white" />
            <path d="M55 20 L45 15 L45 25 Z" fill="white" />
          </g>
        </svg>
      );

    case "atoms":
      return (
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
          {sparkles}
          {/* orbits */}
          <g transform="translate(200 130)" fill="none" stroke="white" strokeWidth="3" opacity="0.85">
            <ellipse cx="0" cy="0" rx="110" ry="40" />
            <ellipse cx="0" cy="0" rx="110" ry="40" transform="rotate(60)" />
            <ellipse cx="0" cy="0" rx="110" ry="40" transform="rotate(-60)" />
          </g>
          {/* nucleus */}
          <circle cx="200" cy="130" r="22" fill="white" />
          <circle cx="200" cy="130" r="12" fill="#ffd34a" />
          {/* orbiting shapes */}
          <circle cx="90" cy="130" r="10" fill="white" />
          <rect x="300" y="120" width="20" height="20" fill="white" transform="rotate(20 310 130)" />
          <path d="M200 50 l12 0 l-6 10 z" fill="white" />
        </svg>
      );

    case "paint":
      return (
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
          {sparkles}
          {/* palette */}
          <g transform="translate(70 60)">
            <path d="M80 0 C130 0 170 35 170 80 C170 100 155 115 135 115 C120 115 115 125 115 135 C115 155 90 170 70 170 C30 170 0 140 0 100 C0 50 35 0 80 0 Z" fill="white" />
            <circle cx="40" cy="60" r="12" fill="#ff7fa3" />
            <circle cx="80" cy="35" r="12" fill="#6a3cf0" />
            <circle cx="125" cy="55" r="12" fill="#2fb493" />
            <circle cx="60" cy="110" r="12" fill="#ffb400" />
            <circle cx="105" cy="100" r="12" fill="#ff4f87" />
          </g>
          {/* pencils */}
          <g transform="translate(260 60) rotate(15)">
            <rect x="0" y="0" width="14" height="110" fill="#ffd34a" />
            <polygon points="0,110 14,110 7,130" fill="#2a0f63" />
            <rect x="0" y="0" width="14" height="14" fill="#6a3cf0" />
          </g>
          <g transform="translate(300 55) rotate(-10)">
            <rect x="0" y="0" width="14" height="110" fill="#ff7fa3" />
            <polygon points="0,110 14,110 7,130" fill="#2a0f63" />
            <rect x="0" y="0" width="14" height="14" fill="#2fb493" />
          </g>
        </svg>
      );

    case "compass":
      return (
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
          {sparkles}
          {/* grid */}
          <g stroke="white" strokeWidth="1.5" opacity="0.4">
            <line x1="0" y1="60" x2="400" y2="60" />
            <line x1="0" y1="120" x2="400" y2="120" />
            <line x1="0" y1="180" x2="400" y2="180" />
            <line x1="100" y1="0" x2="100" y2="260" />
            <line x1="200" y1="0" x2="200" y2="260" />
            <line x1="300" y1="0" x2="300" y2="260" />
          </g>
          {/* ruler */}
          <g transform="translate(60 150) rotate(-18)">
            <rect x="0" y="0" width="240" height="26" fill="white" rx="4" />
            <g fill="#2a0f63">
              {Array.from({ length: 11 }).map((_, i) => (
                <rect key={i} x={10 + i * 22} y="0" width="2" height={i % 2 === 0 ? 14 : 8} />
              ))}
            </g>
          </g>
          {/* compass */}
          <g transform="translate(250 60)">
            <path d="M20 0 L0 120 L10 120 L20 50 L30 120 L40 120 Z" fill="white" />
            <circle cx="20" cy="10" r="8" fill="#ffd34a" stroke="white" strokeWidth="2" />
          </g>
        </svg>
      );

    case "lab":
      return (
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
          {sparkles}
          {/* beaker */}
          <g transform="translate(140 50)">
            <path d="M30 0 L30 50 L0 160 Q60 180 120 160 L90 50 L90 0 Z" fill="white" opacity="0.95" />
            <rect x="15" y="0" width="90" height="10" fill="white" rx="3" />
            <path d="M10 125 Q60 105 110 125 L110 160 Q60 180 10 160 Z" fill="#6a3cf0" opacity="0.65" />
            {/* bubbles */}
            <circle cx="40" cy="140" r="6" fill="white" />
            <circle cx="70" cy="155" r="4" fill="white" />
            <circle cx="85" cy="130" r="5" fill="white" />
          </g>
          {/* spark */}
          <g transform="translate(290 70)">
            <path d="M20 0 L26 14 L40 20 L26 26 L20 40 L14 26 L0 20 L14 14 Z" fill="#ffd34a" />
          </g>
        </svg>
      );

    case "scroll":
      return (
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
          {sparkles}
          {/* scroll */}
          <g transform="translate(70 60)">
            <rect x="20" y="20" width="220" height="120" fill="white" rx="6" />
            <rect x="0" y="10" width="40" height="140" fill="#ffd34a" rx="8" />
            <rect x="220" y="10" width="40" height="140" fill="#ffd34a" rx="8" />
            <g stroke="#9c8fe6" strokeWidth="3" strokeLinecap="round">
              <line x1="50" y1="50" x2="210" y2="50" />
              <line x1="50" y1="75" x2="210" y2="75" />
              <line x1="50" y1="100" x2="170" y2="100" />
            </g>
          </g>
          {/* quill */}
          <g transform="translate(275 40) rotate(25)">
            <path d="M0 0 Q30 40 50 100 L55 110 L45 115 Q25 60 -5 10 Z" fill="white" />
            <circle cx="55" cy="112" r="4" fill="#2a0f63" />
          </g>
        </svg>
      );
  }
}
