import { useState } from 'react';

/**
 * Renders a subtle editorial campus background behind the Hero section.
 * Automatically displays `/campus-suas.jpg` if placed in `public/campus-suas.jpg`,
 * with a clean architectural SUAS Indore skyline fallback when no photo is present.
 */
export function CampusBackdrop() {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {hasPhoto && (
        <img
          src="/campus-suas.jpg"
          alt=""
          onError={() => setHasPhoto(false)}
          className="h-full w-full object-cover object-center opacity-[0.12] grayscale contrast-125"
        />
      )}

      {/* Subtle architectural elevation fallback when no custom photo is placed */}
      {!hasPhoto && (
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMax slice"
          className="absolute bottom-0 left-0 right-0 h-full w-full opacity-[0.06]"
        >
          <g fill="none" stroke="#172B4D" strokeWidth="1.5">
            <rect x="120" y="260" width="260" height="340" />
            <rect x="410" y="210" width="380" height="390" />
            <rect x="820" y="250" width="240" height="350" />
            <rect x="1090" y="290" width="230" height="310" />
            {/* Architectural arches & roof line */}
            <path d="M410 210 L600 145 L790 210" />
            <line x1="150" y1="320" x2="350" y2="320" />
            <line x1="150" y1="370" x2="350" y2="370" />
            <line x1="450" y1="280" x2="750" y2="280" />
            <line x1="450" y1="340" x2="750" y2="340" />
            <line x1="450" y1="400" x2="750" y2="400" />
            <line x1="850" y1="320" x2="1030" y2="320" />
            <line x1="850" y1="380" x2="1030" y2="380" />
          </g>
        </svg>
      )}

      {/* Soft editorial wash so typography stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4F2EC]/80 via-[#F4F2EC]/70 to-[#F4F2EC]" />
    </div>
  );
}
