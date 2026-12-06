import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface LogoIntroProps {
  onComplete: () => void;
}

/**
 * Clean gallery-style intro sequence on warm studio alabaster (#F7F5F2),
 * letting the CODEC ribbon emblem unfold cleanly before revealing the homepage.
 */
export function LogoIntro({ onComplete }: LogoIntroProps) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 320 : 2300;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F5F2] text-[#141318] overflow-hidden"
      aria-label="CODEC Intro Animation"
    >
      {/* Subtle soft studio radial warmth */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-[#EAE6FF] via-[#FCE7F1] to-[#F4EFE6] blur-3xl opacity-80"
      />

      {/* Minimal Skip Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-6 right-6 z-20 rounded-full border border-[#141318]/15 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141318]/65 hover:border-[#141318]/40 hover:text-[#141318] transition-colors cursor-pointer"
      >
        Skip
      </button>

      {/* Center Stage Emblem Assembly */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          {/* Fine hairline halo */}
          <motion.svg
            width="216"
            height="216"
            viewBox="0 0 216 216"
            className="absolute pointer-events-none"
            aria-hidden="true"
          >
            <motion.circle
              cx="108"
              cy="108"
              r="98"
              fill="none"
              stroke="#141318"
              strokeOpacity="0.1"
              strokeWidth="1"
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ transformOrigin: '108px 108px' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.svg>

          {/* Animated CODEC Ribbon Mark */}
          <motion.svg
            width="136"
            height="114"
            viewBox="0 0 120 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="introLeftGrad" x1="10" y1="78" x2="48" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EB5E9B" />
                <stop offset="50%" stopColor="#856EEB" />
                <stop offset="100%" stopColor="#634AE2" />
              </linearGradient>

              <linearGradient id="introMidGrad" x1="30" y1="88" x2="88" y2="12" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EB5E9B" />
                <stop offset="55%" stopColor="#7A66E8" />
                <stop offset="100%" stopColor="#5C7CE6" />
              </linearGradient>

              <linearGradient id="introRightGrad" x1="82" y1="14" x2="108" y2="84" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7E6AE8" />
                <stop offset="50%" stopColor="#5C7CE6" />
                <stop offset="100%" stopColor="#EB5E9B" />
              </linearGradient>
            </defs>

            <motion.path
              d="M36 12 C44 18 46 30 39 39 L28 50 L44 69 L30 87 L8 53 C5 49 5 44 8 40 L31 11 C32.5 9.5 34.5 10.5 36 12 Z"
              fill="url(#introLeftGrad)"
              initial={{ x: -30, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.68, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.path
              d="M84 88 C76 82 74 70 81 61 L92 50 L76 31 L90 13 L112 47 C115 51 115 56 112 60 L89 89 C87.5 90.5 85.5 89.5 84 88 Z"
              fill="url(#introRightGrad)"
              initial={{ x: 30, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.68, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.path
              d="M30 87 C40 87 49 78 58 63 L72 41 C79 29 85 19 90 13 C80 13 69 22 60 36 L47 57 C40 69 34 80 30 87 Z"
              fill="url(#introMidGrad)"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ transformOrigin: '60px 50px' }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.svg>
        </div>

        {/* Crisp Editorial Wordmark Reveal */}
        <div className="mt-7 overflow-hidden">
          <motion.div
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.62, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-5xl font-bold tracking-[0.22em] text-[#141318] pl-[0.22em]"
          >
            CODEC
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 h-[2px] w-36 origin-center bg-gradient-to-r from-[#EB5E9B] to-[#634AE2]"
        />

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 1.15 }}
          className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#141318]/55"
        >
          Think • Build • Break Boundaries
        </motion.div>
      </div>
    </motion.div>
  );
}
