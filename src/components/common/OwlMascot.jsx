import React from 'react';

/**
 * Cute hand-drawn owl mascot wearing headphones (pure SVG, no external images).
 */
export default function OwlMascot({ className = 'h-28 w-28', animated = true }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} ${animated ? 'animate-float' : ''}`}
      role="img"
      aria-label="Linh vật cú TOEIC đeo tai nghe"
    >
      {/* Ground shadow */}
      <ellipse cx="60" cy="113" rx="30" ry="4.5" fill="#000" opacity="0.18" />

      {/* Feet */}
      <ellipse cx="48" cy="106" rx="7" ry="3.5" fill="#FF9600" />
      <ellipse cx="72" cy="106" rx="7" ry="3.5" fill="#FF9600" />

      {/* Body */}
      <path
        d="M24 62 C24 36 40 22 60 22 C80 22 96 36 96 62 C96 88 82 104 60 104 C38 104 24 88 24 62 Z"
        fill="#58CC02"
      />
      {/* Body shading */}
      <path
        d="M30 74 C34 94 46 104 60 104 C74 104 86 94 90 74 C82 86 72 92 60 92 C48 92 38 86 30 74 Z"
        fill="#46A302"
      />
      {/* Belly */}
      <ellipse cx="60" cy="80" rx="18" ry="15" fill="#89E219" />
      <path d="M52 76 q4 3 8 0 q4 3 8 0" stroke="#58CC02" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M54 84 q3 2.5 6 0 q3 2.5 6 0" stroke="#58CC02" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Wings */}
      <path d="M25 62 C16 70 18 84 28 88 C28 78 29 70 25 62 Z" fill="#46A302" />
      <path d="M95 62 C104 70 102 84 92 88 C92 78 91 70 95 62 Z" fill="#46A302" />

      {/* Ear tufts */}
      <path d="M36 32 L32 16 L46 26 Z" fill="#58CC02" />
      <path d="M84 32 L88 16 L74 26 Z" fill="#58CC02" />

      {/* Headphone band */}
      <path
        d="M22 56 C22 26 40 12 60 12 C80 12 98 26 98 56"
        stroke="#1CB0F6"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M30 40 C36 24 48 18 60 18"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Ear cups */}
      <rect x="13" y="50" width="16" height="24" rx="7" fill="#1899D6" />
      <rect x="15" y="52" width="10" height="18" rx="5" fill="#1CB0F6" />
      <rect x="91" y="50" width="16" height="24" rx="7" fill="#1899D6" />
      <rect x="95" y="52" width="10" height="18" rx="5" fill="#1CB0F6" />

      {/* Eyes */}
      <circle cx="47" cy="52" r="13" fill="#FFFFFF" />
      <circle cx="73" cy="52" r="13" fill="#FFFFFF" />
      <circle cx="49" cy="53" r="6.5" fill="#3C3C3C" />
      <circle cx="71" cy="53" r="6.5" fill="#3C3C3C" />
      <circle cx="51" cy="50.5" r="2.4" fill="#FFFFFF" />
      <circle cx="73" cy="50.5" r="2.4" fill="#FFFFFF" />

      {/* Eyebrows (cheerful) */}
      <path d="M38 37 q8 -5 16 0" stroke="#46A302" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M66 37 q8 -5 16 0" stroke="#46A302" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Beak */}
      <path d="M54 63 L66 63 L60 72 Z" fill="#FFC800" />
      <path d="M54 63 L66 63 L60 67 Z" fill="#FF9600" />

      {/* Cheeks */}
      <ellipse cx="36" cy="66" rx="4" ry="2.5" fill="#FF4B4B" opacity="0.35" />
      <ellipse cx="84" cy="66" rx="4" ry="2.5" fill="#FF4B4B" opacity="0.35" />

      {/* Music note */}
      <g className={animated ? 'animate-wiggle' : ''} style={{ transformOrigin: '106px 22px' }}>
        <path d="M104 12 L104 26" stroke="#FFC800" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M104 12 L112 10 L112 15 L104 17" fill="#FFC800" />
        <circle cx="101" cy="27" r="3.5" fill="#FFC800" />
      </g>
    </svg>
  );
}
