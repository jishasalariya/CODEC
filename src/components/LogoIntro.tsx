import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface LogoIntroProps {
  onComplete: () => void;
}

/**
 * Full-screen choreographed intro sequence that constructs the official CODEC
 * folded ribbon emblem and wordmark before unveiling the homepage.
 */
export function LogoIntro({ onComplete }: LogoIntroProps) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 350 : 2550;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{
        clipPath: 'inset(0% 0% 100% 0%)',
        transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#172B4D] text-[#F4F2EC] overflow-hidden"
      aria-label="CODEC Intro Animation"
    >
      {/* Subtle architectural background grid */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid-dark opacity-70" />

      {/* Soft ambient radial wash behind emblem */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#356AE6]/25 via-[#8B7FEA]/20 to-[#F56CA8]/20 blur-3xl"
      />

      {/* Skip control for quick access */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-6 right-6 z-20 rounded-full border border-[#F4F2EC]/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F2EC]/70 hover:border-[#F4F2EC]/60 hover:text-[#F4F2EC] transition-colors cursor-pointer"
      >
        Skip
      </button>

      {/* Center Stage Emblem Choreography */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          {/* Thin animated orbital ring around logo */}
          <motion.svg
            width="230"
            height="230"
            viewBox="0 0 230 230"
            className="absolute pointer-events-none"
            aria-hidden="true"
          >
            <motion.circle
              cx="115"
              cy="115"
              r="104"
              fill="none"
              stroke="#B9D8FF"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="6 6"
              initial={{ opacity: 0, scale: 0.84, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              style={{ transformOrigin: '115px 115px' }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.svg>

          {/* Animated CODEC Ribbon Mark */}
          <motion.svg
            width="144"
            height="120"
            viewBox="0 0 120 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="introLeftGrad" x1="10" y1="78" x2="48" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F56CA8" />
                <stop offset="48%" stopColor="#9283EB" />
                <stop offset="100%" stopColor="#5CA2FF" />
              </linearGradient>

              <linearGradient id="introMidGrad" x1="30" y1="88" x2="88" y2="12" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F56CA8" />
                <stop offset="52%" stopColor="#8E81EB" />
                <stop offset="100%" stopColor="#559EFF" />
              </linearGradient>

              <linearGradient id="introRightGrad" x1="82" y1="14" x2="108" y2="84" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8A7DEA" />
                <stop offset="50%" stopColor="#5CA2FF" />
                <stop offset="100%" stopColor="#F56CA8" />
              </linearGradient>
            </defs>

            {/* Left "<" wing slides and settles */}
            <motion.path
              d="M36 12 C44 18 46 30 39 39 L28 50 L44 69 L30 87 L8 53 C5 49 5 44 8 40 L31 11 C32.5 9.5 34.5 10.5 36 12 Z"
              fill="url(#introLeftGrad)"
              initial={{ x: -34, opacity: 0, scale: 0.88 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Right ">" wing mirrors in */}
            <motion.path
              d="M84 88 C76 82 74 70 81 61 L92 50 L76 31 L90 13 L112 47 C115 51 115 56 112 60 L89 89 C87.5 90.5 85.5 89.5 84 88 Z"
              fill="url(#introRightGrad)"
              initial={{ x: 34, opacity: 0, scale: 0.88 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Center diagonal S-bridge reveals from bottom-left to top-right */}
            <motion.path
              d="M30 87 C40 87 49 78 58 63 L72 41 C79 29 85 19 90 13 C80 13 69 22 60 36 L47 57 C40 69 34 80 30 87 Z"
              fill="url(#introMidGrad)"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ transformOrigin: '60px 50px' }}
              transition={{ duration: 0.68, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.svg>
        </div>

        {/* Wordmark & Expanding Accent Hairline */}
        <div className="mt-7 overflow-hidden">
          <motion.div
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-5xl font-bold tracking-[0.22em] text-[#F4F2EC] pl-[0.22em]"
          >
            CODEC
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 h-[2px] w-40 origin-center bg-gradient-to-r from-[#F56CA8] via-[#8B7FEA] to-[#5CA2FF]"
        />

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.25 }}
          className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B9D8FF]/85"
        >
          Think • Build • Break Boundaries
        </motion.div>
      </div>
    </motion.div>
  );
}
