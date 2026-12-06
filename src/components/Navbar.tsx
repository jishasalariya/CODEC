import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Lock, Menu, ShieldCheck, X } from 'lucide-react';
import { CodecLogo } from './CodecLogo';
import type { PageRoute } from '../data/clubData';

interface NavbarProps {
  activeRoute: PageRoute;
  activeSection: string;
  isAdmin: boolean;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const NAV_ITEMS: { id: string; label: string; route: PageRoute; sectionId?: string }[] = [
  { id: 'home', label: 'Home', route: 'home' },
  { id: 'events', label: 'Events', route: 'events' },
  { id: 'members', label: 'Members', route: 'members' },
  { id: 'about', label: 'About', route: 'home', sectionId: 'about' },
];

export function Navbar({
  activeRoute,
  activeSection,
  isAdmin,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (route: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const isNavItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.id === 'about') {
      return activeRoute === 'home' && activeSection === 'about';
    }
    if (item.id === 'home') {
      return activeRoute === 'home' && activeSection !== 'about';
    }
    return activeRoute === item.route;
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#F4F2EC]/88 backdrop-blur-md border-b border-[#172B4D]/10'
            : 'bg-[#F4F2EC]/75 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <CodecLogo variant="dark" onClick={() => handleLinkClick('home')} />

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={active}
                  onClick={() => handleLinkClick(item.route, item.sectionId)}
                  className={`nav-link-underline text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[#356AE6] font-semibold'
                      : 'text-[#172B4D]/80 hover:text-[#172B4D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Utility & Primary Events CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('admin')}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeRoute === 'admin'
                  ? 'border-[#356AE6] bg-[#B9D8FF]/55 text-[#172B4D]'
                  : 'border-[#172B4D]/15 text-[#172B4D]/75 hover:border-[#172B4D]/35 hover:text-[#172B4D]'
              }`}
            >
              {isAdmin ? (
                <ShieldCheck className="h-3.5 w-3.5 text-[#356AE6]" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
              <span>{isAdmin ? 'Admin Portal' : 'Admin'}</span>
            </button>

            <motion.button
              type="button"
              onClick={() => handleLinkClick('events')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-full bg-[#356AE6] px-5 py-2.5 text-sm font-semibold text-[#F4F2EC] transition-colors hover:bg-[#2756C5] cursor-pointer"
            >
              <span>Explore Events</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-full border border-[#172B4D]/15 bg-[#F4F2EC] p-2.5 text-[#172B4D] transition-colors hover:border-[#172B4D]/35 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[72px] z-30 flex flex-col justify-between bg-[#F4F2EC] px-6 py-8 md:hidden border-t border-[#172B4D]/10"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const active = isNavItemActive(item);
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleLinkClick(item.route, item.sectionId)}
                    className={`flex items-center justify-between border-b border-[#172B4D]/10 py-4 text-left font-display text-3xl font-bold tracking-[-0.03em] ${
                      active ? 'text-[#356AE6]' : 'text-[#172B4D]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[#172B4D]/45">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}

              <button
                type="button"
                onClick={() => handleLinkClick('admin')}
                className={`flex items-center justify-between border-b border-[#172B4D]/10 py-4 text-left font-display text-2xl font-bold tracking-[-0.03em] ${
                  activeRoute === 'admin' ? 'text-[#356AE6]' : 'text-[#172B4D]/80'
                }`}
              >
                <span>{isAdmin ? 'Admin Portal' : 'Admin Login'}</span>
                <Lock className="h-4 w-4" />
              </button>
            </nav>

            <div className="space-y-4 border-t border-[#172B4D]/10 pt-6">
              <div className="flex items-center justify-between text-xs font-medium text-[#172B4D]/65">
                <span>SUAS INDORE</span>
                <span>OFFICIAL TECH CLUB</span>
              </div>
              <button
                type="button"
                onClick={() => handleLinkClick('events')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#356AE6] px-6 py-3.5 text-base font-semibold text-[#F4F2EC]"
              >
                <span>Explore Events</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
