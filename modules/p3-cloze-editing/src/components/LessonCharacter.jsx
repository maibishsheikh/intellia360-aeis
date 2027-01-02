import React from 'react';

const CHARACTER_CAST = [
  { name: 'MEI LIN', skin: '#fcd5b5', hair: '#3b2314', hairStyle: 'buns', shirt: '#6a3cf0', overalls: '#38bdf8', prop: 'magnifier' },
  { name: 'ARJUN', skin: '#d89b72', hair: '#1e1b2e', hairStyle: 'curly', shirt: '#0f766e', overalls: '#f59e0b', prop: 'star' },
  { name: 'PRIYA', skin: '#c68863', hair: '#1c1917', hairStyle: 'ponytail', shirt: '#ec4899', overalls: '#6366f1', prop: 'book' },
  { name: 'AIDEN', skin: '#fde0c6', hair: '#4a2e1b', hairStyle: 'spiky', shirt: '#0284c7', overalls: '#10b981', prop: 'star' },
  { name: 'CHLOE', skin: '#fcd5b5', hair: '#5c3317', hairStyle: 'bob', shirt: '#f59e0b', overalls: '#6a3cf0', prop: 'book' },
  { name: 'ETHAN', skin: '#f5cba7', hair: '#2c1e16', hairStyle: 'cap', shirt: '#0369a1', overalls: '#3b82f6', prop: 'magnifier' },
  { name: 'DANIEL', skin: '#fbd3b0', hair: '#3f2718', hairStyle: 'sidepart', shirt: '#0d9488', overalls: '#f97316', prop: 'star' },
  { name: 'SARAH', skin: '#ffe0c4', hair: '#7c3f1d', hairStyle: 'long', shirt: '#be185d', overalls: '#14b8a6', prop: 'book' },
  { name: 'PIPER', skin: '#fcd5b5', hair: '#4b2c20', hairStyle: 'buns', shirt: '#4338ca', overalls: '#ffc83d', prop: 'pencil' },
  { name: 'MEI LIN', skin: '#fcd5b5', hair: '#3b2314', hairStyle: 'ponytail', shirt: '#6a3cf0', overalls: '#0f766e', prop: 'checklist' },
];

export function getLessonCharacter(lessonNum = 1) {
  return CHARACTER_CAST[(Math.max(1, lessonNum) - 1) % CHARACTER_CAST.length];
}

/**
 * Crisp scalable vector character guide (zero raster blur) matching the clean standing Maya-style layout.
 */
export default function LessonCharacter({ lessonNum = 1, celebrate = false, height = 216 }) {
  const c = getLessonCharacter(lessonNum);

  return (
    <svg
      width={Math.round((height * 180) / 220)}
      height={height}
      viewBox="0 0 180 220"
      role="img"
      aria-label={`${c.name} cheerful cartoon guide`}
      style={{ display: 'block', margin: '0 auto', overflow: 'visible' }}
    >
      {/* Soft shadow under shoes */}
      <ellipse cx="90" cy="206" rx="46" ry="8" fill="#e6e0f5" />

      {/* Legs & cute sneakers */}
      <rect x="66" y="156" width="16" height="36" rx="7" fill={c.skin} />
      <rect x="98" y="156" width="16" height="36" rx="7" fill={c.skin} />
      <ellipse cx="73" cy="195" rx="15" ry="9" fill="#f97316" />
      <ellipse cx="107" cy="195" rx="15" ry="9" fill="#f97316" />
      <rect x="62" y="195" width="22" height="4" rx="2" fill="#ffffff" />
      <rect x="96" y="195" width="22" height="4" rx="2" fill="#ffffff" />

      {/* Skirt / Overalls */}
      <path d="M54 114 L126 114 L132 162 L48 162 Z" fill={c.overalls} />
      <rect x="62" y="96" width="56" height="26" rx="10" fill={c.shirt} />
      <rect x="67" y="96" width="9" height="22" rx="4" fill={c.overalls} />
      <rect x="104" y="96" width="9" height="22" rx="4" fill={c.overalls} />
      <circle cx="71.5" cy="116" r="3" fill="#ffc83d" />
      <circle cx="108.5" cy="116" r="3" fill="#ffc83d" />

      {/* Arms */}
      <path
        d={celebrate ? 'M60 104 Q34 86 38 66' : 'M60 104 Q44 126 58 138'}
        stroke={c.skin}
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={celebrate ? 'M120 104 Q146 86 142 66' : 'M120 104 Q138 124 126 138'}
        stroke={c.skin}
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />

      {/* Prop */}
      {c.prop === 'book' || c.prop === 'checklist' ? (
        <g transform="translate(56, 122)">
          <rect x="0" y="0" width="68" height="38" rx="6" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <path d="M34 3 L34 35" stroke="#ffffff" strokeWidth="2" />
          <rect x="6" y="6" width="24" height="24" rx="2" fill="#fffbeb" />
          <rect x="38" y="6" width="24" height="24" rx="2" fill="#fffbeb" />
        </g>
      ) : c.prop === 'magnifier' ? (
        <g transform="translate(120, 108)">
          <circle cx="16" cy="16" r="15" fill="#e0f2fe" stroke="#2563eb" strokeWidth="4" />
          <line x1="27" y1="27" x2="40" y2="40" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        </g>
      ) : c.prop === 'pencil' ? (
        <g transform="translate(122, 100) rotate(22)">
          <rect x="0" y="0" width="12" height="42" rx="3" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
          <polygon points="0,42 12,42 6,54" fill="#fde68a" />
          <polygon points="4,49 8,49 6,54" fill="#1f2937" />
        </g>
      ) : (
        <g transform="translate(120, 114)">
          <polygon points="16,0 21,11 33,12 24,20 26,32 16,26 6,32 8,20 -1,12 11,11" fill="#ffc83d" stroke="#d97706" strokeWidth="2" />
        </g>
      )}

      {/* Back Hair */}
      {c.hairStyle === 'bob' || c.hairStyle === 'long' ? (
        <path d="M44 48 Q40 94 56 100 L124 100 Q140 94 136 48 Z" fill={c.hair} />
      ) : c.hairStyle === 'buns' ? (
        <>
          <circle cx="46" cy="40" r="16" fill={c.hair} />
          <circle cx="134" cy="40" r="16" fill={c.hair} />
          <circle cx="52" cy="46" r="5" fill="#f43f5e" />
          <circle cx="128" cy="46" r="5" fill="#f43f5e" />
        </>
      ) : c.hairStyle === 'ponytail' ? (
        <path d="M126 36 Q156 44 146 86 Q134 78 128 58 Z" fill={c.hair} />
      ) : null}

      {/* Ears */}
      <circle cx="48" cy="64" r="9" fill={c.skin} />
      <circle cx="132" cy="64" r="9" fill={c.skin} />

      {/* Face */}
      <ellipse cx="90" cy="60" rx="40" ry="37" fill={c.skin} />

      {/* Top Hair & Fringe */}
      <path d="M48 56 Q52 16 90 16 Q128 16 132 56 Q116 34 90 36 Q64 34 48 56 Z" fill={c.hair} />
      {c.hairStyle === 'cap' && (
        <g>
          <path d="M50 38 Q90 10 130 38 Z" fill="#2563eb" />
          <path d="M88 34 L142 39 Q124 46 88 41 Z" fill="#1d4ed8" />
        </g>
      )}
      {c.hairStyle === 'curly' && (
        <g fill={c.hair}>
          <circle cx="62" cy="28" r="12" />
          <circle cx="80" cy="22" r="13" />
          <circle cx="100" cy="22" r="13" />
          <circle cx="118" cy="28" r="12" />
        </g>
      )}

      {/* Glossy Eyes */}
      <ellipse cx="74" cy="59" rx="7.5" ry="9" fill="#ffffff" />
      <ellipse cx="106" cy="59" rx="7.5" ry="9" fill="#ffffff" />
      <circle cx="75" cy="60" r="5" fill="#2b1708" />
      <circle cx="105" cy="60" r="5" fill="#2b1708" />
      <circle cx="77" cy="57.5" r="2" fill="#ffffff" />
      <circle cx="107" cy="57.5" r="2" fill="#ffffff" />

      {/* Rosy Cheeks & Smile */}
      <ellipse cx="61" cy="70" rx="7" ry="4" fill="#fca5a5" opacity="0.7" />
      <ellipse cx="119" cy="70" rx="7" ry="4" fill="#fca5a5" opacity="0.7" />
      <path d="M76 76 Q90 90 104 76 Z" fill="#ef4444" />
      <path d="M78 76 Q90 80 102 76 Z" fill="#ffffff" />
    </svg>
  );
}
