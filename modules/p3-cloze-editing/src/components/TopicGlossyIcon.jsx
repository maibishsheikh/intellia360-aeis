import React from 'react';
import { getLessonCharacter } from './LessonCharacter.jsx';

export const TOPIC_CANDY_STYLES = {
  1: { border: '#f472b6', ring: '#ec4899', bg: 'linear-gradient(160deg, #ffe4f2 0%, #fbcfe8 100%)', badge: 'linear-gradient(135deg, #f43f5e, #db2777)' },
  2: { border: '#fbbf24', ring: '#f59e0b', bg: 'linear-gradient(160deg, #fff6cc 0%, #fde68a 100%)', badge: 'linear-gradient(135deg, #fb923c, #d97706)' },
  3: { border: '#a855f7', ring: '#9333ea', bg: 'linear-gradient(160deg, #f3e8ff 0%, #ddd6fe 100%)', badge: 'linear-gradient(135deg, #a855f7, #6d28d9)' },
  4: { border: '#34d399', ring: '#10b981', bg: 'linear-gradient(160deg, #dcfce7 0%, #a7f3d0 100%)', badge: 'linear-gradient(135deg, #22c55e, #059669)' },
  5: { border: '#60a5fa', ring: '#3b82f6', bg: 'linear-gradient(160deg, #dbeafe 0%, #bfdbfe 100%)', badge: 'linear-gradient(135deg, #38bdf8, #2563eb)' },
  6: { border: '#c084fc', ring: '#7c3aed', bg: 'linear-gradient(160deg, #f3e8ff 0%, #d8b4fe 100%)', badge: 'linear-gradient(135deg, #8b5cf6, #5b21b6)' },
  7: { border: '#34d399', ring: '#059669', bg: 'linear-gradient(160deg, #d1fae5 0%, #99f6e4 100%)', badge: 'linear-gradient(135deg, #10b981, #047857)' },
  8: { border: '#38bdf8', ring: '#0284c7', bg: 'linear-gradient(160deg, #e0f2fe 0%, #bae6fd 100%)', badge: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' },
  9: { border: '#fbbf24', ring: '#d97706', bg: 'linear-gradient(160deg, #fef3c7 0%, #fde68a 100%)', badge: 'linear-gradient(135deg, #f59e0b, #b45309)' },
  10: { border: '#f472b6', ring: '#e11d48', bg: 'linear-gradient(160deg, #ffe4e6 0%, #fbcfe8 100%)', badge: 'linear-gradient(135deg, #ec4899, #be185d)' },
};

function GlossySceneBackdrop({ c1, c2, waveColor }) {
  return (
    <>
      <defs>
        <linearGradient id={`bg-${c1.replace('#', '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="420" height="200" fill={`url(#bg-${c1.replace('#', '')})`} />
      <circle cx="88" cy="100" r="78" fill="#ffffff" opacity="0.32" />
      <circle cx="315" cy="96" r="88" fill="#ffffff" opacity="0.45" />
      <path d="M0 158 Q110 132 220 154 T420 146 L420 200 L0 200 Z" fill={waveColor} opacity="0.42" />
      <g fill="#fffbeb">
        <path d="M175 26 L178 34 L186 37 L178 40 L175 48 L172 40 L164 37 L172 34 Z" />
        <path d="M40 136 L42 142 L48 144 L42 146 L40 152 L38 146 L32 144 L38 142 Z" />
        <circle cx="206" cy="56" r="4.5" fill="#fde047" />
        <circle cx="28" cy="70" r="4" fill="#ffffff" opacity="0.9" />
      </g>
    </>
  );
}

/**
 * Full-bleed colourful glossy scene pairing the 3D Module F candy symbol with the chibi girl & robot pose!
 */
export default function TopicGlossyIcon({ num = 1 }) {
  const { pose } = getLessonCharacter(num);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <svg
        viewBox="0 0 420 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        {num === 1 && (
          <g>
            <GlossySceneBackdrop c1="#fbcfe8" c2="#ddd6fe" waveColor="#f472b6" />
            <g transform="translate(34, 48) scale(0.92)" style={{ filter: 'drop-shadow(0 8px 12px rgba(42,15,99,0.22))' }}>
              <rect x="0" y="10" width="84" height="106" rx="14" fill="#ffffff" stroke="#a855f7" strokeWidth="4" />
              <rect x="24" y="2" width="36" height="14" rx="7" fill="#7c3aed" />
              <path d="M16 40 l7 7 l14 -14" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="44" y1="40" x2="70" y2="40" stroke="#c4b5fd" strokeWidth="7" strokeLinecap="round" />
              <path d="M16 66 l7 7 l14 -14" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="44" y1="66" x2="70" y2="66" stroke="#c4b5fd" strokeWidth="7" strokeLinecap="round" />
              <path d="M16 92 l7 7 l14 -14" stroke="#22c55e" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="44" y1="92" x2="66" y2="92" stroke="#c4b5fd" strokeWidth="7" strokeLinecap="round" />
              <g transform="translate(88, 12) rotate(24)">
                <rect x="0" y="10" width="20" height="72" rx="5" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
                <rect x="0" y="0" width="20" height="14" rx="5" fill="#fb7185" stroke="#be123c" strokeWidth="2.5" />
                <polygon points="0,82 20,82 10,100" fill="#fef08a" stroke="#b45309" strokeWidth="2.5" />
                <polygon points="6,93 14,93 10,100" fill="#1e293b" />
              </g>
            </g>
          </g>
        )}

        {num === 2 && (
          <g>
            <GlossySceneBackdrop c1="#fde68a" c2="#fed7aa" waveColor="#f59e0b" />
            <g transform="translate(28, 56) scale(0.92)" style={{ filter: 'drop-shadow(0 8px 14px rgba(154,52,18,0.24))' }}>
              <rect x="0" y="8" width="144" height="94" rx="14" fill="#ea580c" stroke="#9a3412" strokeWidth="4" />
              <path d="M9 14 Q40 4 72 14 L72 94 Q40 84 9 94 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.5" />
              <path d="M135 14 Q104 4 72 14 L72 94 Q104 84 135 94 Z" fill="#fffbeb" stroke="#cbd5e1" strokeWidth="2.5" />
              <text x="41" y="68" textAnchor="middle" fontWeight="900" fontSize="42" fill="#4f46e5">A</text>
              <text x="103" y="68" textAnchor="middle" fontWeight="900" fontSize="40" fill="#ec4899">a</text>
            </g>
          </g>
        )}

        {num === 3 && (
          <g>
            <GlossySceneBackdrop c1="#e9d5ff" c2="#c7d2fe" waveColor="#8b5cf6" />
            <g transform="translate(30, 54) scale(0.92)" style={{ filter: 'drop-shadow(0 8px 14px rgba(91,33,182,0.24))' }}>
              <path d="M0 10 L136 2 L128 96 L8 102 Z" fill="#ffffff" stroke="#7c3aed" strokeWidth="4.5" />
              <line x1="20" y1="30" x2="112" y2="25" stroke="#c4b5fd" strokeWidth="8" strokeLinecap="round" />
              <line x1="20" y1="54" x2="54" y2="52" stroke="#c4b5fd" strokeWidth="8" strokeLinecap="round" />
              <rect x="64" y="40" width="52" height="22" rx="8" fill="#fef08a" stroke="#d97706" strokeWidth="3" />
              <line x1="20" y1="78" x2="106" y2="73" stroke="#c4b5fd" strokeWidth="8" strokeLinecap="round" />
            </g>
          </g>
        )}

        {num === 4 && (
          <g>
            <GlossySceneBackdrop c1="#a7f3d0" c2="#bae6fd" waveColor="#10b981" />
            <g transform="translate(22, 62) scale(0.9)" style={{ filter: 'drop-shadow(0 8px 12px rgba(4,120,87,0.24))' }}>
              <g transform="translate(0, 8) rotate(-6)">
                <rect width="50" height="60" rx="12" fill="#f43f5e" stroke="#ffffff" strokeWidth="3.5" />
                <text x="25" y="42" textAnchor="middle" fontWeight="900" fontSize="32" fill="#ffffff">A</text>
              </g>
              <g transform="translate(56, 12)">
                <rect width="50" height="60" rx="12" fill="#3b82f6" stroke="#ffffff" strokeWidth="3.5" />
                <text x="25" y="42" textAnchor="middle" fontWeight="900" fontSize="32" fill="#ffffff">B</text>
              </g>
              <g transform="translate(112, 6) rotate(6)">
                <rect width="50" height="60" rx="12" fill="#f59e0b" stroke="#ffffff" strokeWidth="3.5" />
                <text x="25" y="42" textAnchor="middle" fontWeight="900" fontSize="32" fill="#ffffff">C</text>
              </g>
            </g>
          </g>
        )}

        {num === 5 && (
          <g>
            <GlossySceneBackdrop c1="#bfdbfe" c2="#e0e7ff" waveColor="#3b82f6" />
            <g transform="translate(18, 72) scale(0.9)" style={{ filter: 'drop-shadow(0 8px 12px rgba(37,99,235,0.24))' }}>
              {[
                { ch: 'S', x: 0, y: 10, bg: '#f43f5e', rot: -6 },
                { ch: 'P', x: 37, y: 4, bg: '#f59e0b', rot: 4 },
                { ch: 'E', x: 74, y: 8, bg: '#22c55e', rot: -3 },
                { ch: 'L', x: 111, y: 4, bg: '#3b82f6', rot: 5 },
                { ch: 'L', x: 148, y: 10, bg: '#a855f7', rot: -4 },
              ].map((t, i) => (
                <g key={i} transform={`translate(${t.x}, ${t.y}) rotate(${t.rot})`}>
                  <rect width="36" height="46" rx="9" fill={t.bg} stroke="#ffffff" strokeWidth="3" />
                  <text x="18" y="32" textAnchor="middle" fontWeight="900" fontSize="24" fill="#ffffff">{t.ch}</text>
                </g>
              ))}
            </g>
          </g>
        )}

        {num === 6 && (
          <g>
            <GlossySceneBackdrop c1="#ddd6fe" c2="#fbcfe8" waveColor="#7c3aed" />
            <g transform="translate(32, 54) scale(0.9)" style={{ filter: 'drop-shadow(0 8px 12px rgba(91,33,182,0.24))' }}>
              <circle cx="48" cy="46" r="34" fill="#e0f2fe" stroke="#2563eb" strokeWidth="9" />
              <path d="M34 34 Q46 24 58 30" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
              <line x1="22" y1="72" x2="2" y2="96" stroke="#1e3a8a" strokeWidth="12" strokeLinecap="round" />
              <path d="M102 32 L134 64 M134 32 L102 64" stroke="#e11d48" strokeWidth="13" strokeLinecap="round" />
            </g>
          </g>
        )}

        {num === 7 && (
          <g>
            <GlossySceneBackdrop c1="#99f6e4" c2="#fde68a" waveColor="#0d9488" />
            <g transform="translate(24, 52) scale(0.92)" style={{ filter: 'drop-shadow(0 8px 12px rgba(15,118,110,0.24))' }}>
              <path d="M8 22 H68 V40 C80 40 80 62 68 62 V82 H8 V22 Z" fill="#3b82f6" stroke="#ffffff" strokeWidth="4" />
              <circle cx="38" cy="18" r="12" fill="#3b82f6" stroke="#ffffff" strokeWidth="3.5" />
              <path d="M82 22 H152 V82 H82 V62 C94 62 94 40 82 40 V22 Z" fill="#fbbf24" stroke="#ffffff" strokeWidth="4" />
              <circle cx="117" cy="18" r="12" fill="#fbbf24" stroke="#ffffff" strokeWidth="3.5" />
            </g>
          </g>
        )}

        {num === 8 && (
          <g>
            <GlossySceneBackdrop c1="#bae6fd" c2="#f5d0fe" waveColor="#0284c7" />
            <g transform="translate(24, 52) scale(0.92)" style={{ filter: 'drop-shadow(0 8px 12px rgba(190,24,93,0.24))' }}>
              <path d="M8 24 H70 V42 C82 42 82 64 70 64 V84 H8 V24 Z" fill="#ec4899" stroke="#ffffff" strokeWidth="4" />
              <circle cx="39" cy="20" r="12" fill="#ec4899" stroke="#ffffff" strokeWidth="3.5" />
              <path d="M82 24 H146 V84 H82 V64 C94 64 94 42 82 42 V24 Z" fill="#8b5cf6" stroke="#ffffff" strokeWidth="4" />
              <circle cx="114" cy="20" r="12" fill="#8b5cf6" stroke="#ffffff" strokeWidth="3.5" />
            </g>
          </g>
        )}

        {num === 9 && (
          <g>
            <GlossySceneBackdrop c1="#fde68a" c2="#fbcfe8" waveColor="#f59e0b" />
            <g transform="translate(28, 12)" style={{ filter: 'drop-shadow(0 8px 14px rgba(180,83,9,0.28))' }}>
              <text x="48" y="128" textAnchor="middle" fontWeight="900" fontSize="112" fill="#ef4444" stroke="#ffffff" strokeWidth="5">!</text>
              <text x="112" y="128" textAnchor="middle" fontWeight="900" fontSize="112" fill="#2563eb" stroke="#ffffff" strokeWidth="5">?</text>
            </g>
          </g>
        )}

        {num === 10 && (
          <g>
            <GlossySceneBackdrop c1="#fbcfe8" c2="#bae6fd" waveColor="#ec4899" />
            <g transform="translate(32, 46) scale(0.9)" style={{ filter: 'drop-shadow(0 8px 14px rgba(190,24,93,0.24))' }}>
              <rect x="0" y="6" width="96" height="108" rx="14" fill="#ffffff" stroke="#7c3aed" strokeWidth="4.5" />
              <line x1="18" y1="32" x2="78" y2="32" stroke="#c4b5fd" strokeWidth="8" strokeLinecap="round" />
              <line x1="18" y1="56" x2="78" y2="56" stroke="#c4b5fd" strokeWidth="8" strokeLinecap="round" />
              <line x1="18" y1="80" x2="58" y2="80" stroke="#c4b5fd" strokeWidth="8" strokeLinecap="round" />
              <circle cx="92" cy="86" r="28" fill="#22c55e" stroke="#ffffff" strokeWidth="5" />
              <path d="M80 86 l8 8 l17 -17" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
          </g>
        )}

        {/* Top Specular Glossy Glass Reflection */}
        <ellipse cx="210" cy="-12" rx="235" ry="74" fill="#ffffff" opacity="0.34" />
      </svg>

      {/* Cute Girl & Robot Character Pose Standing Cheerfully on Right */}
      <img
        src={pose}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 10,
          bottom: 4,
          height: 152,
          width: 'auto',
          maxWidth: '48%',
          objectFit: 'contain',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 6px 10px rgba(42, 15, 99, 0.2))',
        }}
      />
    </div>
  );
}
