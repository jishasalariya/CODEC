import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2, MapPin, Sparkles, Tag, X } from 'lucide-react';
import type { ClubEvent, EventRegistration } from '../data/clubData';

interface EventModalProps {
  event: ClubEvent | null;
  onClose: () => void;
  onRegister: (registration: Omit<EventRegistration, 'id' | 'submittedAt'>) => Promise<unknown>;
}

export function EventModal({ event, onClose, onRegister }: EventModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enrollment, setEnrollment] = useState('');
  const [year, setYear] = useState('Second Year');
  const [track, setTrack] = useState('');
  const [registered, setRegistered] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setRegistered(false);
    setSubmitting(false);
    setSubmitError('');
    setName('');
    setEmail('');
    setEnrollment('');
    setYear('Second Year');
    setTrack(event?.tracks[0] ?? 'General');
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!event || !name.trim() || !email.trim() || submitting) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      await onRegister({
        eventId: event.id,
        eventTitle: event.title,
        name: name.trim(),
        email: email.trim(),
        enrollment: enrollment.trim() || 'SUAS Student',
        year,
        track: track || event.tracks[0] || 'General',
      });
      setRegistered(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to save registration right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {event && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141318]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#141318]/15 bg-[#F7F5F2] p-6 sm:p-8 text-[#141318]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                    event.tagVariant === 'apricot'
                      ? 'bg-[#F4C095] text-[#141318]'
                      : event.tagVariant === 'lavender'
                      ? 'bg-[#EAE6FF] text-[#141318]'
                      : 'bg-[#141318] text-[#F7F5F2]'
                  }`}
                >
                  {event.tagLabel}
                </span>
                <h2
                  id="event-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#141318]"
                >
                  {event.title}
                </h2>
                <p className="text-sm text-[#141318]/75">{event.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close event details"
                className="rounded-full border border-[#141318]/15 p-2 text-[#141318]/70 hover:border-[#141318]/40 hover:text-[#141318] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-[#141318]/10 bg-[#EFECE6]/70 p-4 text-xs">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-[#634AE2] shrink-0" />
                <div>
                  <div className="font-semibold text-[#141318]">{event.date}</div>
                  <div className="text-[#141318]/65">{event.time}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#634AE2] shrink-0" />
                <div>
                  <div className="font-semibold text-[#141318]">Venue</div>
                  <div className="text-[#141318]/65">{event.venue}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Tag className="h-4 w-4 text-[#634AE2] shrink-0" />
                <div>
                  <div className="font-semibold text-[#141318]">{event.status}</div>
                  <div className="text-[#141318]/65">
                    {event.registrationOpen ? 'Registration Open' : 'Archive / Closed'}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <p className="text-sm leading-relaxed text-[#141318]/85">{event.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#141318]/10 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#141318]/55">
                    Organizers &amp; Mentors
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-[#141318]">
                    {event.speakers.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#634AE2]" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#141318]/10 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#141318]/55">
                    Tracks &amp; Focus Areas
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {event.tracks.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#EAE6FF] px-2.5 py-1 text-xs font-medium text-[#141318]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {event.agenda.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#141318]/55 mb-2.5">
                    Schedule &amp; Stages
                  </div>
                  <div className="divide-y divide-[#141318]/10 rounded-2xl border border-[#141318]/10">
                    {event.agenda.map((row) => (
                      <div
                        key={row.time + row.item}
                        className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-4 py-3 text-sm"
                      >
                        <span className="w-32 shrink-0 font-semibold text-[#634AE2]">
                          {row.time}
                        </span>
                        <span className="text-[#141318]/85">{row.item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="text-xs text-[#141318]/60">
                <strong className="text-[#141318]">Notes:</strong> {event.prerequisites}
              </p>
            </div>

            {event.registrationOpen && (
              <div className="mt-6 border-t border-[#141318]/12 pt-6">
                {registered ? (
                  <div className="flex items-center gap-3 rounded-2xl border border-[#634AE2]/25 bg-[#EAE6FF]/60 p-4">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#634AE2]" />
                    <div className="text-sm">
                      <div className="font-semibold text-[#141318]">
                        Registration recorded for {name}!
                      </div>
                      <div className="text-[#141318]/75 text-xs">
                        Saved in CODEC’s event roster for {event.title} ({track}). Confirmed for{' '}
                        {email}.
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#141318]">
                      <Sparkles className="h-3.5 w-3.5 text-[#634AE2]" />
                      Register on CODEC Portal
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        aria-label="Full name"
                        className="rounded-xl border border-[#141318]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#141318] placeholder:text-[#141318]/45 focus:border-[#634AE2] focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@suas.edu.in"
                        aria-label="University email"
                        className="rounded-xl border border-[#141318]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#141318] placeholder:text-[#141318]/45 focus:border-[#634AE2] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={enrollment}
                        onChange={(e) => setEnrollment(e.target.value)}
                        placeholder="Enrollment / Roll No."
                        aria-label="Enrollment or roll number"
                        className="rounded-xl border border-[#141318]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#141318] placeholder:text-[#141318]/45 focus:border-[#634AE2] focus:outline-none"
                      />
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        aria-label="Year of study"
                        className="rounded-xl border border-[#141318]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#141318] focus:border-[#634AE2] focus:outline-none"
                      >
                        <option>First Year</option>
                        <option>Second Year</option>
                        <option>Third Year</option>
                        <option>Final Year</option>
                      </select>
                    </div>
                    {event.tracks.length > 0 && (
                      <select
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        aria-label="Preferred track"
                        className="w-full rounded-xl border border-[#141318]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#141318] focus:border-[#634AE2] focus:outline-none"
                      >
                        {event.tracks.map((t) => (
                          <option key={t} value={t}>
                            Track: {t}
                          </option>
                        ))}
                      </select>
                    )}
                    {submitError && (
                      <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-800">
                        {submitError}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-full bg-[#141318] px-6 py-3 text-sm font-semibold text-[#F7F5F2] transition-colors hover:bg-[#634AE2] disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? 'Submitting...' : `Submit Registration • ${event.date}`}
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
