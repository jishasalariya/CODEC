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
    <footer className="bg-[#141318] text-[#F7F5F2] pt-16 sm:pt-20 pb-6 overflow-hidden border-t border-[#F7F5F2]/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-[#F7F5F2]/12">
          <div className="lg:col-span-5 space-y-6">
            <CodecLogo variant="light" onClick={() => onNavigate('home')} />
            <p className="max-w-sm text-sm leading-relaxed text-[#F7F5F2]/70">
              Official coding and creative technology club at Symbiosis University of Applied
              Sciences, Indore—uniting student engineers, designers, and innovators.
            </p>
            <div className="inline-flex items-start gap-2.5 text-xs text-[#F7F5F2]/75">
              <MapPin className="h-4 w-4 shrink-0 text-[#EB5E9B] mt-0.5" />
              <div>
                <div className="font-semibold text-[#F7F5F2]">
                  Symbiosis University of Applied Sciences
                </div>
                <div className="text-[#F7F5F2]/60">Super Corridor, Indore, Madhya Pradesh</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAE6FF]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors cursor-pointer"
                  >
                    Events &amp; Registrations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('members')}
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors cursor-pointer"
                  >
                    Committee &amp; Teams
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'about')}
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors cursor-pointer"
                  >
                    About CODEC
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    className="inline-flex items-center gap-1.5 text-[#F4C095] hover:text-[#F7F5F2] font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Replay Intro
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAE6FF]">
                Community
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors"
                  >
                    GitHub Org
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors"
                  >
                    Discord Server
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#634AE2]/25 border border-[#EAE6FF]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EAE6FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EB5E9B]" />
              Campus Dispatch
            </div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#F7F5F2]">
              Receive official CODEC announcements &amp; registration alerts.
            </h3>

            {submitted ? (
              <div className="flex items-center gap-3 rounded-2xl border border-[#EAE6FF]/25 bg-[#634AE2]/20 p-4 text-sm text-[#F7F5F2]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F4C095]" />
                <div>
                  <div className="font-semibold">Subscribed to CODEC Dispatch.</div>
                  <div className="text-xs text-[#F7F5F2]/75">
                    You’ll receive updates whenever new events or registrations open.
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="flex items-center rounded-full border border-[#F7F5F2]/18 bg-[#F7F5F2]/[0.05] p-1.5 focus-within:border-[#EAE6FF]">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@suas.edu.in"
                    aria-label="University email for CODEC updates"
                    className="w-full bg-transparent px-4 py-2 text-sm text-[#F7F5F2] placeholder:text-[#F7F5F2]/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#634AE2] px-4 py-2 text-xs font-semibold text-[#F7F5F2] transition-colors hover:bg-[#765EEB] cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-[#F7F5F2]/45 pl-2">
                  Official student club communications, SUAS Indore.
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 py-6 text-xs text-[#F7F5F2]/50">
          <span>© 2026 CODEC — Symbiosis University of Applied Sciences, Indore</span>
          <span>Web Development • Media • Management • Marketing</span>
        </div>

        <div
          aria-hidden="true"
          className="select-none pt-2 pb-1 text-center font-display font-bold tracking-[-0.055em] leading-[0.82] text-[#F7F5F2]/[0.94]"
          style={{ fontSize: 'clamp(4.75rem, 21vw, 17.5rem)' }}
        >
          CODEC
        </div>
      </div>
    </footer>
  );
}
