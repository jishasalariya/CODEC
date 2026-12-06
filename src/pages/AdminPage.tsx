import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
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
  onLogin: (email: string, password: string) => boolean;
  onLogout: () => void;
  onAddEvent: (ev: Omit<ClubEvent, 'id' | 'isCustom'>) => void;
  onToggleRegistration: (eventId: string) => void;
  onToggleStatus: (eventId: string) => void;
  onDeleteEvent: (eventId: string) => void;
  onResetDefaults: () => void;
  onDeleteRegistration: (regId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type AdminTab = 'create' | 'manage' | 'registrations';

export function AdminPage({
  events,
  registrations,
  isAuthenticated,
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
  const [activeTab, setActiveTab] = useState<AdminTab>('create');

  // New event form state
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
  const [createdBanner, setCreatedBanner] = useState<string | null>(null);

  // Registration filter
  const [selectedEventFilter, setSelectedEventFilter] = useState<string>('ALL');

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = onLogin(email, password);
    if (!ok) {
      setAuthError('Invalid credentials. Use the official CODEC Admin login below.');
    } else {
      setAuthError('');
    }
  };

  const handleCreateEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim()) return;

    const trackList = tracks
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const speakerList = speakers
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddEvent({
      title: title.trim(),
      subtitle: subtitle.trim() || 'Official CODEC campus event.',
      category,
      status,
      registrationOpen: status === 'Upcoming' ? registrationOpen : false,
      date: date.trim(),
      time: time.trim() || (status === 'Upcoming' ? 'Schedule TBA' : 'Completed'),
      venue: venue.trim() || 'SUAS Indore',
      tagVariant: status === 'Upcoming' ? 'orange' : 'navy',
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

  // Unauthenticated View — Login Gate
  if (!isAuthenticated) {
    return (
      <div className="bg-[#F4F2EC] bg-editorial-grid py-16 sm:py-24 px-5">
        <div className="mx-auto max-w-md rounded-3xl border border-[#172B4D]/14 bg-[#F4F2EC] p-7 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#B9D8FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#172B4D]">
            <Lock className="h-3.5 w-3.5 text-[#356AE6]" />
            CODEC Core Access
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#172B4D]">
            Admin Portal Sign-In
          </h1>
          <p className="mt-2 text-sm text-[#172B4D]/75">
            Log in to publish past or upcoming events, open website registrations, and review
            participant entries.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@codec.suas.edu"
                className="w-full rounded-xl border border-[#172B4D]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#356AE6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-[#172B4D]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#356AE6] focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-800">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#356AE6] px-6 py-3 text-sm font-semibold text-[#F4F2EC] hover:bg-[#2756C5] transition-colors cursor-pointer"
            >
              Sign In to Admin Portal
            </button>
          </form>

          {/* Convenience Demo Access Helper */}
          <div className="mt-6 rounded-2xl border border-[#172B4D]/10 bg-[#ECE9E0]/80 p-4 text-xs text-[#172B4D]/75 space-y-2">
            <div className="font-semibold text-[#172B4D]">Club Executive Demo Credentials</div>
            <div>
              Email: <code className="font-mono text-[#356AE6]">{ADMIN_DEMO_CREDENTIALS.email}</code>
            </div>
            <div>
              Password:{' '}
              <code className="font-mono text-[#356AE6]">{ADMIN_DEMO_CREDENTIALS.password}</code>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail(ADMIN_DEMO_CREDENTIALS.email);
                setPassword(ADMIN_DEMO_CREDENTIALS.password);
                setAuthError('');
              }}
              className="mt-1 inline-flex items-center rounded-full border border-[#172B4D]/20 bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#172B4D] hover:border-[#356AE6] cursor-pointer"
            >
              Auto-fill Demo Credentials
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Dashboard
  return (
    <div className="bg-[#F4F2EC] pb-24">
      {/* Header */}
      <section className="bg-editorial-grid border-b border-[#172B4D]/10 pt-10 pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#B9D8FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#172B4D]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#356AE6]" />
                Authenticated Admin Console
              </div>
              <h1 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#172B4D]">
                CODEC Event &amp; Registration Manager
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="rounded-full border border-[#172B4D]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#172B4D] hover:border-[#356AE6] cursor-pointer"
              >
                View Live Events Page
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#172B4D] px-4 py-2 text-xs font-semibold text-[#F4F2EC] hover:bg-[#233E6D] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Admin Section Tabs */}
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
                      ? 'bg-[#356AE6] text-[#F4F2EC]'
                      : 'border border-[#172B4D]/15 bg-white/70 text-[#172B4D] hover:border-[#172B4D]/35'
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
        {/* TAB 1: CREATE EVENT */}
        {activeTab === 'create' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl rounded-3xl border border-[#172B4D]/14 bg-white/70 p-6 sm:p-9"
          >
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#172B4D]">
              Publish Event to CODEC Website
            </h2>
            <p className="mt-1 text-sm text-[#172B4D]/70">
              Add events that have happened or are scheduled to happen. Upcoming events with
              registration enabled immediately accept student sign-ups on the Events page.
            </p>

            {createdBanner && (
              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#356AE6]/25 bg-[#B9D8FF]/45 p-4 text-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#356AE6]" />
                  <span>
                    Published <strong>{createdBanner}</strong> to the live Events page.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="text-xs font-semibold text-[#356AE6] underline cursor-pointer"
                >
                  Open Events →
                </button>
              </div>
            )}

            <form onSubmit={handleCreateEvent} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Spring Buildathon / Cloud Lab"
                    className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                    Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="e.g., February 2027 or Oct 2025"
                    className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                  Short Subtitle
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="One-line summary shown on event cards"
                  className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                    Event Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Upcoming' | 'Organized')}
                    className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                  >
                    <option value="Upcoming">Upcoming (Going to happen)</option>
                    <option value="Organized">Organized (Has happened)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as EventCategory)}
                    className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                  >
                    <option value="Hackathons">Hackathons</option>
                    <option value="Workshops">Workshops</option>
                    <option value="Flagship">Flagship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                    Time / Edition
                  </label>
                  <input
                    type="text"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="e.g., 10:00 AM – 4:00 PM"
                    className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                    Venue
                  </label>
                  <input
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                    Organizers / Speakers (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={speakers}
                    onChange={(e) => setSpeakers(e.target.value)}
                    className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                  Tracks / Topics (comma-separated)
                </label>
                <input
                  type="text"
                  value={tracks}
                  onChange={(e) => setTracks(e.target.value)}
                  className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/65 mb-1.5">
                  Full Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the format, goals, and details for participants..."
                  className="w-full rounded-xl border border-[#172B4D]/15 bg-[#F4F2EC]/70 px-3.5 py-2.5 text-sm focus:border-[#356AE6] focus:outline-none"
                />
              </div>

              {status === 'Upcoming' && (
                <label className="flex items-center gap-2.5 text-sm font-medium text-[#172B4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={registrationOpen}
                    onChange={(e) => setRegistrationOpen(e.target.checked)}
                    className="h-4 w-4 accent-[#356AE6]"
                  />
                  Enable student registrations directly on the website
                </label>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#356AE6] px-7 py-3 text-sm font-semibold text-[#F4F2EC] hover:bg-[#2756C5] transition-colors cursor-pointer"
              >
                <CalendarPlus className="h-4 w-4" />
                <span>Publish Event</span>
              </button>
            </form>
          </motion.div>
        )}

        {/* TAB 2: MANAGE EVENTS */}
        {activeTab === 'manage' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#172B4D]">
                All Website Events
              </h2>
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#172B4D]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#172B4D] hover:border-[#172B4D] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Default Events
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#172B4D]/12 bg-white/70 p-5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          ev.status === 'Upcoming'
                            ? 'bg-[#FFB86B] text-[#172B4D]'
                            : 'bg-[#172B4D] text-[#F4F2EC]'
                        }`}
                      >
                        {ev.status}
                      </span>
                      <span className="rounded-full bg-[#B9D8FF]/70 px-2.5 py-0.5 text-[10px] font-semibold text-[#172B4D]">
                        {ev.category}
                      </span>
                      <span className="text-xs text-[#172B4D]/65">{ev.date}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#172B4D]">{ev.title}</h3>
                    <p className="text-xs text-[#172B4D]/70">{ev.venue}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(ev.id)}
                      className="rounded-full border border-[#172B4D]/15 bg-[#F4F2EC] px-3.5 py-1.5 text-xs font-semibold text-[#172B4D] hover:border-[#356AE6] cursor-pointer"
                    >
                      Mark as {ev.status === 'Upcoming' ? 'Organized' : 'Upcoming'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleRegistration(ev.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        ev.registrationOpen
                          ? 'bg-[#356AE6] text-[#F4F2EC]'
                          : 'border border-[#172B4D]/20 text-[#172B4D]/75'
                      }`}
                    >
                      {ev.registrationOpen ? 'Registrations Open' : 'Registrations Closed'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteEvent(ev.id)}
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

        {/* TAB 3: REGISTRATIONS */}
        {activeTab === 'registrations' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#172B4D]">
                  Student Registrations
                </h2>
                <p className="text-xs text-[#172B4D]/70">
                  Submissions received directly from event registration forms on the website.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={selectedEventFilter}
                  onChange={(e) => setSelectedEventFilter(e.target.value)}
                  aria-label="Filter registrations by event"
                  className="rounded-full border border-[#172B4D]/15 bg-white/85 px-4 py-2 text-xs font-semibold text-[#172B4D] focus:border-[#356AE6] focus:outline-none"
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#356AE6] px-4 py-2 text-xs font-semibold text-[#F4F2EC] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            {filteredRegistrations.length === 0 ? (
              <div className="rounded-3xl border border-[#172B4D]/12 bg-white/60 p-10 text-center space-y-3">
                <p className="text-sm font-medium text-[#172B4D]">
                  No website registrations recorded for this selection yet.
                </p>
                <p className="text-xs text-[#172B4D]/65">
                  Students can register from the Events page on any event with registration open.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="rounded-full bg-[#172B4D] px-5 py-2 text-xs font-semibold text-[#F4F2EC] cursor-pointer"
                >
                  Go to Events Page
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#172B4D]/12 bg-white/80">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#172B4D]/10 bg-[#ECE9E0]/70 text-[11px] uppercase tracking-wider text-[#172B4D]/70">
                    <tr>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Enrollment / Year</th>
                      <th className="px-4 py-3">Event &amp; Track</th>
                      <th className="px-4 py-3">Submitted</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#172B4D]/10">
                    {filteredRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-[#F4F2EC]/60">
                        <td className="px-4 py-3 font-semibold text-[#172B4D]">{reg.name}</td>
                        <td className="px-4 py-3 text-[#172B4D]/80">{reg.email}</td>
                        <td className="px-4 py-3 text-[#172B4D]/80">
                          {reg.enrollment} • {reg.year}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-[#356AE6]">{reg.eventTitle}</div>
                          <div className="text-[#172B4D]/65">{reg.track}</div>
                        </td>
                        <td className="px-4 py-3 text-[#172B4D]/65">{reg.submittedAt}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteRegistration(reg.id)}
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
