import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
  Database,
  Download,
  Lock,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { ClubEvent, EventCategory, EventRegistration, PageRoute } from '../data/clubData';
import { ADMIN_DEMO_CREDENTIALS } from '../store/useClubStore';

interface AdminPageProps {
  events: ClubEvent[];
  registrations: EventRegistration[];
  isAuthenticated: boolean;
  adminEmail: string | null;
  isSupabaseConfigured: boolean;
  dbError: string | null;
  onLogin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  onLogout: () => Promise<void>;
  onAddEvent: (ev: Omit<ClubEvent, 'id' | 'isCustom'>) => Promise<unknown>;
  onToggleRegistration: (eventId: string) => Promise<void>;
  onToggleStatus: (eventId: string) => Promise<void>;
  onDeleteEvent: (eventId: string) => Promise<void>;
  onResetDefaults: () => Promise<void>;
  onDeleteRegistration: (regId: string) => Promise<void>;
  onNavigate: (route: PageRoute) => void;
}

type AdminTab = 'create' | 'manage' | 'registrations';

export function AdminPage({
  events,
  registrations,
  isAuthenticated,
  adminEmail,
  isSupabaseConfigured,
  dbError,
  onLogin,
  onLogout,
  onAddEvent,
  onToggleRegistration,
  onToggleStatus,
  onDeleteEvent,
  onResetDefaults,
  onDeleteRegistration,
  onNavigate,
}: AdminPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('create');

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<EventCategory>('Hackathons');
  const [status, setStatus] = useState<'Upcoming' | 'Organized'>('Upcoming');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [venue, setVenue] = useState('Symbiosis University of Applied Sciences, Indore');
  const [speakers, setSpeakers] = useState('CODEC Core Committee');
  const [tracks, setTracks] = useState('Web Systems, Applied AI, Open Innovation');
  const [description, setDescription] = useState('');
  const [registrationOpen, setRegistrationOpen] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [createdBanner, setCreatedBanner] = useState<string | null>(null);
  const [selectedEventFilter, setSelectedEventFilter] = useState<string>('ALL');

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setAuthError('');
    const res = await onLogin(email, password);
    if (!res.ok) {
      setAuthError(res.error || 'Invalid credentials.');
    }
    setSigningIn(false);
  };

  const handleCreateEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || publishing) return;
    setPublishing(true);

    const trackList = tracks
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const speakerList = speakers
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      await onAddEvent({
        title: title.trim(),
        subtitle: subtitle.trim() || 'Official CODEC campus event.',
        category,
        status,
        registrationOpen: status === 'Upcoming' ? registrationOpen : false,
        date: date.trim(),
        time: time.trim() || (status === 'Upcoming' ? 'Schedule TBA' : 'Completed'),
        venue: venue.trim() || 'SUAS Indore',
        tagVariant: status === 'Upcoming' ? 'apricot' : 'ink',
        tagLabel: status === 'Upcoming' ? 'UPCOMING EVENT' : 'ORGANIZED EVENT',
        speakers: speakerList.length ? speakerList : ['CODEC Core Committee'],
        tracks: trackList.length ? trackList : ['General'],
        description:
          description.trim() ||
          'Organized by CODEC at Symbiosis University of Applied Sciences, Indore.',
        agenda: [],
        prerequisites:
          status === 'Upcoming'
            ? 'Open to students. Register directly on the CODEC website.'
            : 'Completed campus event archive.',
      });

      setCreatedBanner(title.trim());
      setTitle('');
      setSubtitle('');
      setDate('');
      setTime('');
      setDescription('');
    } finally {
      setPublishing(false);
    }
  };

  const filteredRegistrations =
    selectedEventFilter === 'ALL'
      ? registrations
      : registrations.filter((r) => r.eventId === selectedEventFilter);

  const exportCsv = () => {
    const header = ['Event', 'Name', 'Email', 'Enrollment', 'Year', 'Track', 'Submitted At'];
    const rows = filteredRegistrations.map((r) => [
      r.eventTitle,
      r.name,
      r.email,
      r.enrollment,
      r.year,
      r.track,
      r.submittedAt,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codec-event-registrations.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-[#F7F5F2] bg-editorial-grid py-16 sm:py-24 px-5">
        <div className="mx-auto max-w-md rounded-3xl border border-[#141318]/14 bg-[#F7F5F2] p-7 sm:p-9">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAE6FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#141318]">
              <Lock className="h-3.5 w-3.5 text-[#634AE2]" />
              CODEC Core Access
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                isSupabaseConfigured
                  ? 'bg-emerald-500/15 text-emerald-800'
                  : 'bg-[#F4C095]/70 text-[#141318]'
              }`}
            >
              <Database className="h-3 w-3" />
              {isSupabaseConfigured ? 'Supabase Live' : 'Local Fallback'}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#141318]">
            Admin Portal Sign-In
          </h1>
          <p className="mt-2 text-sm text-[#141318]/75">
            {isSupabaseConfigured
              ? 'Sign in with your Supabase Auth admin email & password to manage events and registrations.'
              : 'Running in local preview mode. Add VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY in .env.local to connect Supabase.'}
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@codec.suas.edu"
                className="w-full rounded-xl border border-[#141318]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#141318] focus:border-[#634AE2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-[#141318]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#141318] focus:border-[#634AE2] focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-800">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-full bg-[#141318] px-6 py-3 text-sm font-semibold text-[#F7F5F2] hover:bg-[#634AE2] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {signingIn ? 'Signing In...' : 'Sign In to Admin Portal'}
            </button>
          </form>

          {!isSupabaseConfigured && (
            <div className="mt-6 rounded-2xl border border-[#141318]/10 bg-[#EFECE6]/85 p-4 text-xs text-[#141318]/75 space-y-2">
              <div className="font-semibold text-[#141318]">Local Preview Credentials</div>
              <div>
                Email:{' '}
                <code className="font-mono text-[#634AE2]">{ADMIN_DEMO_CREDENTIALS.email}</code>
              </div>
              <div>
                Password:{' '}
                <code className="font-mono text-[#634AE2]">{ADMIN_DEMO_CREDENTIALS.password}</code>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail(ADMIN_DEMO_CREDENTIALS.email);
                  setPassword(ADMIN_DEMO_CREDENTIALS.password);
                  setAuthError('');
                }}
                className="mt-1 inline-flex items-center rounded-full border border-[#141318]/20 bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#141318] hover:border-[#634AE2] cursor-pointer"
              >
                Auto-fill Local Credentials
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5F2] pb-24">
      <section className="bg-editorial-grid border-b border-[#141318]/10 pt-10 pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#EAE6FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#141318]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#634AE2]" />
                  Authenticated Admin {adminEmail ? `• ${adminEmail}` : ''}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                    isSupabaseConfigured
                      ? 'bg-emerald-500/15 text-emerald-800'
                      : 'bg-[#F4C095]/80 text-[#141318]'
                  }`}
                >
                  <Database className="h-3 w-3" />
                  {isSupabaseConfigured ? 'Connected to Supabase Postgres' : 'Local Storage Mode'}
                </span>
              </div>
              <h1 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#141318]">
                CODEC Event &amp; Registration Manager
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="rounded-full border border-[#141318]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#141318] hover:border-[#634AE2] cursor-pointer"
              >
                View Live Events Page
              </button>
              <button
                type="button"
                onClick={() => void onLogout()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#141318] px-4 py-2 text-xs font-semibold text-[#F7F5F2] hover:bg-[#634AE2] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {dbError && (
            <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-xs font-medium text-red-900">
              {dbError}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-2">
            {[
              { id: 'create' as const, label: 'Add Event (Past or Upcoming)', icon: CalendarPlus },
              { id: 'manage' as const, label: 'Manage Existing Events', icon: ShieldCheck },
              { id: 'registrations' as const, label: 'Website Registrations', icon: ClipboardList },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#634AE2] text-[#F7F5F2]'
                      : 'border border-[#141318]/15 bg-white/70 text-[#141318] hover:border-[#141318]/35'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-10">
        {activeTab === 'create' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl rounded-3xl border border-[#141318]/14 bg-white/70 p-6 sm:p-9"
          >
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#141318]">
              Publish Event to CODEC Website
            </h2>
            <p className="mt-1 text-sm text-[#141318]/70">
              Add events that have happened or are scheduled to happen. Upcoming events with
              registration enabled immediately accept student sign-ups on the Events page.
            </p>

            {createdBanner && (
              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#634AE2]/25 bg-[#EAE6FF]/60 p-4 text-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#634AE2]" />
                  <span>
                    Published <strong>{createdBanner}</strong> to the live Events page.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="text-xs font-semibold text-[#634AE2] underline cursor-pointer"
                >
                  Open Events →
                </button>
              </div>
            )}

            <form onSubmit={handleCreateEvent} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Spring Buildathon / Cloud Lab"
                    className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                    Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="e.g., February 2027 or Oct 2025"
                    className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                  Short Subtitle
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="One-line summary shown on event cards"
                  className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                    Event Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Upcoming' | 'Organized')}
                    className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                  >
                    <option value="Upcoming">Upcoming (Going to happen)</option>
                    <option value="Organized">Organized (Has happened)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as EventCategory)}
                    className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                  >
                    <option value="Hackathons">Hackathons</option>
                    <option value="Workshops">Workshops</option>
                    <option value="Flagship">Flagship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                    Time / Edition
                  </label>
                  <input
                    type="text"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="e.g., 10:00 AM – 4:00 PM"
                    className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                    Venue
                  </label>
                  <input
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                    Organizers / Speakers (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={speakers}
                    onChange={(e) => setSpeakers(e.target.value)}
                    className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                  Tracks / Topics (comma-separated)
                </label>
                <input
                  type="text"
                  value={tracks}
                  onChange={(e) => setTracks(e.target.value)}
                  className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141318]/65 mb-1.5">
                  Full Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the format, goals, and details for participants..."
                  className="w-full rounded-xl border border-[#141318]/15 bg-[#F7F5F2]/80 px-3.5 py-2.5 text-sm focus:border-[#634AE2] focus:outline-none"
                />
              </div>

              {status === 'Upcoming' && (
                <label className="flex items-center gap-2.5 text-sm font-medium text-[#141318] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={registrationOpen}
                    onChange={(e) => setRegistrationOpen(e.target.checked)}
                    className="h-4 w-4 accent-[#634AE2]"
                  />
                  Enable student registrations directly on the website
                </label>
              )}

              <button
                type="submit"
                disabled={publishing}
                className="inline-flex items-center gap-2 rounded-full bg-[#141318] px-7 py-3 text-sm font-semibold text-[#F7F5F2] hover:bg-[#634AE2] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <CalendarPlus className="h-4 w-4" />
                <span>{publishing ? 'Publishing...' : 'Publish Event'}</span>
              </button>
            </form>
          </motion.div>
        )}

        {activeTab === 'manage' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#141318]">
                All Website Events
              </h2>
              <button
                type="button"
                onClick={() => void onResetDefaults()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#141318]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#141318] hover:border-[#141318] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Seed / Reset Default Events
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#141318]/12 bg-white/70 p-5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          ev.status === 'Upcoming'
                            ? 'bg-[#F4C095] text-[#141318]'
                            : 'bg-[#141318] text-[#F7F5F2]'
                        }`}
                      >
                        {ev.status}
                      </span>
                      <span className="rounded-full bg-[#EAE6FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#141318]">
                        {ev.category}
                      </span>
                      <span className="text-xs text-[#141318]/65">{ev.date}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#141318]">{ev.title}</h3>
                    <p className="text-xs text-[#141318]/70">{ev.venue}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void onToggleStatus(ev.id)}
                      className="rounded-full border border-[#141318]/15 bg-[#F7F5F2] px-3.5 py-1.5 text-xs font-semibold text-[#141318] hover:border-[#634AE2] cursor-pointer"
                    >
                      Mark as {ev.status === 'Upcoming' ? 'Organized' : 'Upcoming'}
                    </button>

                    <button
                      type="button"
                      onClick={() => void onToggleRegistration(ev.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        ev.registrationOpen
                          ? 'bg-[#634AE2] text-[#F7F5F2]'
                          : 'border border-[#141318]/20 text-[#141318]/75'
                      }`}
                    >
                      {ev.registrationOpen ? 'Registrations Open' : 'Registrations Closed'}
                    </button>

                    <button
                      type="button"
                      onClick={() => void onDeleteEvent(ev.id)}
                      aria-label={`Delete ${ev.title}`}
                      className="rounded-full border border-red-500/25 p-2 text-red-700 hover:bg-red-500/10 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'registrations' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#141318]">
                  Student Registrations
                </h2>
                <p className="text-xs text-[#141318]/70">
                  Submissions received directly from event registration forms on the website.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={selectedEventFilter}
                  onChange={(e) => setSelectedEventFilter(e.target.value)}
                  aria-label="Filter registrations by event"
                  className="rounded-full border border-[#141318]/15 bg-white/85 px-4 py-2 text-xs font-semibold text-[#141318] focus:border-[#634AE2] focus:outline-none"
                >
                  <option value="ALL">All Events</option>
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  disabled={filteredRegistrations.length === 0}
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141318] px-4 py-2 text-xs font-semibold text-[#F7F5F2] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            {filteredRegistrations.length === 0 ? (
              <div className="rounded-3xl border border-[#141318]/12 bg-white/60 p-10 text-center space-y-3">
                <p className="text-sm font-medium text-[#141318]">
                  No website registrations recorded for this selection yet.
                </p>
                <p className="text-xs text-[#141318]/65">
                  Students can register from the Events page on any event with registration open.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="rounded-full bg-[#141318] px-5 py-2 text-xs font-semibold text-[#F7F5F2] cursor-pointer"
                >
                  Go to Events Page
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#141318]/12 bg-white/80">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#141318]/10 bg-[#EFECE6]/80 text-[11px] uppercase tracking-wider text-[#141318]/70">
                    <tr>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Enrollment / Year</th>
                      <th className="px-4 py-3">Event &amp; Track</th>
                      <th className="px-4 py-3">Submitted</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141318]/10">
                    {filteredRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-[#F7F5F2]/60">
                        <td className="px-4 py-3 font-semibold text-[#141318]">{reg.name}</td>
                        <td className="px-4 py-3 text-[#141318]/80">{reg.email}</td>
                        <td className="px-4 py-3 text-[#141318]/80">
                          {reg.enrollment} • {reg.year}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-[#634AE2]">{reg.eventTitle}</div>
                          <div className="text-[#141318]/65">{reg.track}</div>
                        </td>
                        <td className="px-4 py-3 text-[#141318]/65">{reg.submittedAt}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => void onDeleteRegistration(reg.id)}
                            aria-label={`Remove registration for ${reg.name}`}
                            className="rounded-full p-1.5 text-red-700 hover:bg-red-500/10 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
