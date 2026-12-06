import { useState } from 'react';
import { motion } from 'framer-motion';

interface CodecLogoProps {
  variant?: 'dark' | 'light';
  onClick?: () => void;
}

/**
 * CODEC folded ribbon logo mark recreated as crisp transparent SVG geometry,
 * pairing cleanly with both #F4F2EC (light) and #172B4D (dark) surfaces.
 */
export function CodecLogo({ variant = 'dark', onClick }: CodecLogoProps) {
  const [hovered, setHovered] = useState(false);
  const textColor = variant === 'dark' ? 'text-[#172B4D]' : 'text-[#F4F2EC]';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="CODEC Home"
      className="group inline-flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#356AE6] rounded-md py-1 cursor-pointer"
    >
      <svg
        width="38"
        height="32"
        viewBox="0 0 120 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="codecLeftGrad" x1="10" y1="78" x2="48" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F56CA8" />
            <stop offset="48%" stopColor="#9283EB" />
            <stop offset="100%" stopColor="#5CA2FF" />
          </linearGradient>

          <linearGradient id="codecMidGrad" x1="30" y1="88" x2="88" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F56CA8" />
            <stop offset="52%" stopColor="#8E81EB" />
            <stop offset="100%" stopColor="#559EFF" />
          </linearGradient>

          <linearGradient id="codecRightGrad" x1="82" y1="14" x2="108" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A7DEA" />
            <stop offset="50%" stopColor="#5CA2FF" />
            <stop offset="100%" stopColor="#F56CA8" />
          </linearGradient>
        </defs>

        <motion.path
          d="M36 12 C44 18 46 30 39 39 L28 50 L44 69 L30 87 L8 53 C5 49 5 44 8 40 L31 11 C32.5 9.5 34.5 10.5 36 12 Z"
          fill="url(#codecLeftGrad)"
          animate={{ x: hovered ? -3.5 : 0 }}
          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
        />

        <motion.path
          d="M84 88 C76 82 74 70 81 61 L92 50 L76 31 L90 13 L112 47 C115 51 115 56 112 60 L89 89 C87.5 90.5 85.5 89.5 84 88 Z"
          fill="url(#codecRightGrad)"
          animate={{ x: hovered ? 3.5 : 0 }}
          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
        />

        <motion.path
          d="M30 87 C40 87 49 78 58 63 L72 41 C79 29 85 19 90 13 C80 13 69 22 60 36 L47 57 C40 69 34 80 30 87 Z"
          fill="url(#codecMidGrad)"
          animate={{ scale: hovered ? 1.03 : 1 }}
          style={{ transformOrigin: '60px 50px' }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        />

        <path
          d="M30 87 L44 69 M90 13 L76 31"
          stroke={variant === 'dark' ? '#172B4D' : '#F4F2EC'}
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className={`font-display text-lg font-bold tracking-[-0.04em] ${textColor}`}>
          CODEC
        </span>
        <span
          className={`text-[9.5px] font-semibold uppercase tracking-[0.16em] ${
            variant === 'dark' ? 'text-[#172B4D]/55' : 'text-[#F4F2EC]/60'
          }`}
        >
          SUAS INDORE
        </span>
      </div>
    </button>
  );
}
