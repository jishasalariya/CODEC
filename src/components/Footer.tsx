import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MapPin, RotateCcw } from 'lucide-react';
import { CodecLogo } from './CodecLogo';
import type { PageRoute } from '../data/clubData';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onReplayIntro: () => void;
}

export function Footer({ onNavigate, onReplayIntro }: FooterProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#172B4D] text-[#F4F2EC] pt-16 sm:pt-20 pb-6 overflow-hidden border-t border-[#F4F2EC]/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-[#F4F2EC]/12">
          {/* Brand & Campus Location */}
          <div className="lg:col-span-5 space-y-6">
            <CodecLogo variant="light" onClick={() => onNavigate('home')} />
            <p className="max-w-sm text-sm leading-relaxed text-[#F4F2EC]/75">
              Official coding and creative technology club at Symbiosis University of Applied
              Sciences, Indore—uniting student engineers, designers, and innovators.
            </p>
            <div className="inline-flex items-start gap-2.5 text-xs text-[#F4F2EC]/80">
              <MapPin className="h-4 w-4 shrink-0 text-[#FFB86B] mt-0.5" />
              <div>
                <div className="font-semibold text-[#F4F2EC]">
                  Symbiosis University of Applied Sciences
                </div>
                <div className="text-[#F4F2EC]/65">Super Corridor, Indore, Madhya Pradesh</div>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B9D8FF]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors cursor-pointer"
                  >
                    Events &amp; Registrations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('members')}
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors cursor-pointer"
                  >
                    Committee &amp; Teams
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'about')}
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors cursor-pointer"
                  >
                    About CODEC
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="text-[#B9D8FF] hover:text-[#F4F2EC] transition-colors cursor-pointer"
                  >
                    Admin Portal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    className="inline-flex items-center gap-1.5 text-[#FFB86B] hover:text-[#F4F2EC] font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Replay Intro
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B9D8FF]">
                Community
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors"
                  >
                    GitHub Org
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors"
                  >
                    Discord Server
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F4F2EC]/75 hover:text-[#F4F2EC] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter / Announcements Input */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#356AE6]/25 border border-[#B9D8FF]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B9D8FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB86B]" />
              Campus Dispatch
            </div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F2EC]">
              Receive official CODEC announcements &amp; registration alerts.
            </h3>

            {submitted ? (
              <div className="flex items-center gap-3 rounded-2xl border border-[#B9D8FF]/30 bg-[#356AE6]/20 p-4 text-sm text-[#F4F2EC]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FFB86B]" />
                <div>
                  <div className="font-semibold">Subscribed to CODEC Dispatch.</div>
                  <div className="text-xs text-[#F4F2EC]/75">
                    You’ll receive updates whenever new events or registrations open.
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="flex items-center rounded-full border border-[#F4F2EC]/20 bg-[#F4F2EC]/[0.06] p-1.5 focus-within:border-[#B9D8FF]">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@suas.edu.in"
                    aria-label="University email for CODEC updates"
                    className="w-full bg-transparent px-4 py-2 text-sm text-[#F4F2EC] placeholder:text-[#F4F2EC]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#356AE6] px-4 py-2 text-xs font-semibold text-[#F4F2EC] transition-colors hover:bg-[#497CF0] cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-[#F4F2EC]/50 pl-2">
                  Official student club communications, SUAS Indore.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Meta Copyright Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 py-6 text-xs text-[#F4F2EC]/55">
          <span>© 2026 CODEC — Symbiosis University of Applied Sciences, Indore</span>
          <span>Web Development • Media • Management • Marketing</span>
        </div>

        {/* Oversized Edge-to-Edge Wordmark */}
        <div
          aria-hidden="true"
          className="select-none pt-2 pb-1 text-center font-display font-bold tracking-[-0.055em] leading-[0.82] text-[#F4F2EC]/[0.94]"
          style={{ fontSize: 'clamp(4.75rem, 21vw, 17.5rem)' }}
        >
          CODEC
        </div>
      </div>
    </footer>
  );
}
