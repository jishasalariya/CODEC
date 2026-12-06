import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { CLUB_LEGACY_PILLARS, type PageRoute } from '../data/clubData';
import { CampusBackdrop } from '../components/CampusBackdrop';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const STUDIO_WINGS = [
  {
    num: '01',
    title: 'Web Development',
    tag: 'FRONTEND & SYSTEMS',
    accent: 'ice' as const,
    desc: 'Engineering interactive web portals, event platforms, and responsive frontend experiences that power CODEC online.',
  },
  {
    num: '02',
    title: 'Media & Visuals',
    tag: 'DIRECTION & MOTION',
    accent: 'orange' as const,
    desc: 'Directing brand identity, motion reels, editorial posters, and live campus event storytelling.',
  },
  {
    num: '03',
    title: 'Event Management',
    tag: 'OPERATIONS & FLOW',
    accent: 'ice' as const,
    desc: 'Orchestrating stage logistics, round transitions, scheduling, and seamless multi-team execution.',
  },
  {
    num: '04',
    title: 'Marketing & Outreach',
    tag: 'CAMPAIGNS & VOICE',
    accent: 'orange' as const,
    desc: 'Building campus-wide momentum through strategic launch campaigns and student engagement.',
  },
];

const MARQUEE_ITEMS = [
  'THINK. BUILD. BREAK BOUNDARIES.',
  'WEB DEVELOPMENT',
  'CREATIVE MEDIA',
  'EVENT MANAGEMENT',
  'CAMPUS MARKETING',
  'SYMBIOSIS UNIVERSITY OF APPLIED SCIENCES INDORE',
];

function FloatingEmblemSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-[340px] sm:h-[420px] lg:h-[460px] w-full items-center justify-center select-none"
      style={{ perspective: 900 }}
    >
      {/* Soft ambient gradient glow — zero box borders */}
      <div className="pointer-events-none absolute h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-gradient-to-tr from-[#B9D8FF]/70 via-[#8B7FEA]/25 to-[#FFB86B]/45 blur-3xl" />

      {/* Outer slowly rotating orbital ring */}
      <motion.svg
        viewBox="0 0 360 360"
        className="pointer-events-none absolute h-[310px] w-[310px] sm:h-[370px] sm:w-[370px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <circle
          cx="180"
          cy="180"
          r="168"
          fill="none"
          stroke="#172B4D"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle cx="180" cy="12" r="5" fill="#356AE6" />
        <circle cx="348" cy="180" r="4.5" fill="#FFB86B" />
      </motion.svg>

      {/* Counter-rotating inner accent ring */}
      <motion.svg
        viewBox="0 0 280 280"
        className="pointer-events-none absolute h-[230px] w-[230px] sm:h-[280px] sm:w-[280px]"
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <circle
          cx="140"
          cy="140"
          r="130"
          fill="none"
          stroke="#356AE6"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <circle cx="140" cy="270" r="4" fill="#F56CA8" />
      </motion.svg>

      {/* Interactive 3D-Tilt CODEC Ribbon Emblem */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ y: [-7, 7, -7] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 120 100"
          fill="none"
          className="h-44 w-52 sm:h-52 sm:w-64 drop-shadow-[0_22px_32px_rgba(23,43,77,0.14)]"
          aria-label="CODEC Emblem"
        >
          <defs>
            <linearGradient id="sculptL" x1="10" y1="78" x2="48" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F56CA8" />
              <stop offset="48%" stopColor="#9283EB" />
              <stop offset="100%" stopColor="#5CA2FF" />
            </linearGradient>
            <linearGradient id="sculptM" x1="30" y1="88" x2="88" y2="12" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F56CA8" />
              <stop offset="52%" stopColor="#8E81EB" />
              <stop offset="100%" stopColor="#559EFF" />
            </linearGradient>
            <linearGradient id="sculptR" x1="82" y1="14" x2="108" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8A7DEA" />
              <stop offset="50%" stopColor="#5CA2FF" />
              <stop offset="100%" stopColor="#F56CA8" />
            </linearGradient>
          </defs>

          <path
            d="M36 12 C44 18 46 30 39 39 L28 50 L44 69 L30 87 L8 53 C5 49 5 44 8 40 L31 11 C32.5 9.5 34.5 10.5 36 12 Z"
            fill="url(#sculptL)"
          />
          <path
            d="M84 88 C76 82 74 70 81 61 L92 50 L76 31 L90 13 L112 47 C115 51 115 56 112 60 L89 89 C87.5 90.5 85.5 89.5 84 88 Z"
            fill="url(#sculptR)"
          />
          <path
            d="M30 87 C40 87 49 78 58 63 L72 41 C79 29 85 19 90 13 C80 13 69 22 60 36 L47 57 C40 69 34 80 30 87 Z"
            fill="url(#sculptM)"
          />
        </svg>
      </motion.div>
    </div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [hoveredWing, setHoveredWing] = useState<string | null>(null);
  const activePillar = CLUB_LEGACY_PILLARS[activePillarIdx];

  return (
    <div>
      {/* 1. HERO SECTION — Open Sculptural Editorial Canvas (Zero Boxes) */}
      <section className="relative overflow-hidden bg-[#F4F2EC] bg-editorial-grid pt-12 pb-20 sm:pt-20 sm:pb-28">
        <CampusBackdrop />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Expressive Editorial Typography */}
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#172B4D]/75"
              >
                <span className="h-2 w-2 rounded-full bg-[#356AE6]" />
                Symbiosis University of Applied Sciences • Indore
              </motion.div>

              <h1 className="font-display text-[3.25rem] sm:text-[4.5rem] lg:text-[5.4rem] font-bold leading-[0.94] tracking-[-0.035em] text-[#172B4D]">
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Think. Build.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[#356AE6]"
                >
                  Break Boundaries.
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="max-w-xl text-base sm:text-lg leading-relaxed text-[#172B4D]/80"
              >
                CODEC is the creative technology and coding collective of Symbiosis University of
                Applied Sciences, Indore—where engineering rigor meets expressive visual craft.
              </motion.p>

              {/* Clean Actions (No Join CODEC) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="flex flex-wrap items-center gap-6 pt-2"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate('events')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#356AE6] px-7 py-3.5 text-sm font-semibold text-[#F4F2EC] transition-colors hover:bg-[#2756C5] cursor-pointer"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>

                <button
                  type="button"
                  onClick={() => onNavigate('members')}
                  className="group nav-link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B4D] hover:text-[#356AE6] transition-colors cursor-pointer"
                >
                  <span>Meet the Committee</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.div>
            </div>

            {/* Right Floating 3D-Tilt CODEC Emblem Sculpture */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <FloatingEmblemSculpture />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC EDITORIAL MARQUEE STRIP */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#F4F2EC]/12 bg-[#172B4D] py-4 text-[#F4F2EC]"
      >
        <div className="animate-codec-marquee flex items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={item + idx} className="inline-flex items-center gap-10">
              <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/90">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB86B]" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE DISCIPLINE INDEX (Hairline Rows — No Boxy Cards) */}
      <section className="bg-[#F4F2EC] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#B9D8FF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#172B4D]">
                <Sparkles className="h-3 w-3 text-[#356AE6]" />
                Interdisciplinary Structure
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#172B4D]">
                Four specialized wings, one creative pulse.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('members')}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#356AE6] hover:text-[#172B4D] transition-colors cursor-pointer"
            >
              <span>Explore All Teams</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="divide-y divide-[#172B4D]/12 border-y border-[#172B4D]/12">
            {STUDIO_WINGS.map((wing) => {
              const isHovered = hoveredWing === wing.num;
              return (
                <motion.div
                  key={wing.num}
                  onMouseEnter={() => setHoveredWing(wing.num)}
                  onMouseLeave={() => setHoveredWing(null)}
                  onClick={() => onNavigate('members')}
                  className="group relative grid grid-cols-1 lg:grid-cols-12 items-center gap-4 py-7 sm:py-9 px-2 sm:px-4 transition-colors hover:bg-[#ECE9E0]/65 cursor-pointer"
                >
                  <div className="lg:col-span-5 flex items-center gap-5">
                    <span className="font-display text-sm font-bold text-[#356AE6] tabular-nums">
                      {wing.num}
                    </span>
                    <motion.h3
                      animate={{ x: isHovered ? 8 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#172B4D] group-hover:text-[#356AE6] transition-colors"
                    >
                      {wing.title}
                    </motion.h3>
                  </div>

                  <div className="lg:col-span-5 text-sm leading-relaxed text-[#172B4D]/75">
                    {wing.desc}
                  </div>

                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        wing.accent === 'orange'
                          ? 'bg-[#FFB86B] text-[#172B4D]'
                          : 'bg-[#B9D8FF] text-[#172B4D]'
                      }`}
                    >
                      {wing.tag}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#172B4D]/45 group-hover:text-[#356AE6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ABOUT CODEC & ESTABLISHED LEGACY (Full-Bleed Dark Navy #172B4D — Borderless Editorial) */}
      <section
        id="about"
        className="bg-[#172B4D] bg-editorial-grid-dark text-[#F4F2EC] py-20 sm:py-28 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-4 pb-12 border-b border-[#F4F2EC]/12">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#356AE6]/30 border border-[#B9D8FF]/25 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9D8FF]">
              <Layers className="h-3 w-3" />
              About CODEC
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F2EC]">
              An established student technology collective at SUAS Indore.
            </h2>
            <p className="text-base sm:text-lg text-[#F4F2EC]/75 leading-relaxed">
              Across batches and disciplines, CODEC continues to cultivate builders who value clean
              software architecture, bold creative expression, and collaborative execution.
            </p>
          </div>

          {/* Open Borderless Horizontal Tab Rail */}
          <div className="mt-10 flex flex-wrap gap-6 sm:gap-10 border-b border-[#F4F2EC]/12 pb-4">
            {CLUB_LEGACY_PILLARS.map((pillar, idx) => {
              const isActive = idx === activePillarIdx;
              return (
                <button
                  key={pillar.key}
                  type="button"
                  onClick={() => setActivePillarIdx(idx)}
                  className={`relative pb-2 text-left text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-[#F4F2EC]' : 'text-[#F4F2EC]/50 hover:text-[#F4F2EC]/85'
                  }`}
                >
                  {pillar.tag}
                  {isActive && (
                    <motion.span
                      layoutId="legacyTabUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#FFB86B]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Open Split Editorial Content (No Heavy Nested Boxes) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-8 space-y-4">
                <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F2EC]">
                  {activePillar.title}
                </h3>
                <p className="text-base sm:text-lg font-medium text-[#B9D8FF]">
                  {activePillar.subtitle}
                </p>
                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#F4F2EC]/75">
                  {activePillar.description}
                </p>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#F4F2EC]/12 lg:pl-8 space-y-6">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9D8FF]">
                    Core Focus
                  </div>
                  <div className="mt-1.5 font-display text-2xl font-bold text-[#FFB86B]">
                    {activePillar.focusArea}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F2EC]/50">
                    Community Outcome
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-[#F4F2EC]/90">
                    {activePillar.outcome}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. AIRY EDITORIAL CALLOUT (Zero Boxes) */}
      <section className="bg-[#F4F2EC] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 text-center space-y-7">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#356AE6]">
            Discover More
          </div>
          <h2 className="mx-auto max-w-3xl font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-[#172B4D]">
            Explore our upcoming events and student leadership.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('events')}
              className="inline-flex items-center gap-2 rounded-full bg-[#356AE6] px-8 py-4 text-sm font-semibold text-[#F4F2EC] hover:bg-[#2756C5] transition-colors cursor-pointer"
            >
              <span>Events &amp; Registrations</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
            <button
              type="button"
              onClick={() => onNavigate('members')}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#172B4D] px-8 py-4 text-sm font-semibold text-[#172B4D] hover:bg-[#172B4D] hover:text-[#F4F2EC] transition-colors cursor-pointer"
            >
              <span>Committee &amp; Teams</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
