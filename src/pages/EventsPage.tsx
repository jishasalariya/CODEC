import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { GALLERY_MOMENTS, type ClubEvent } from '../data/clubData';
import { GalleryArt } from '../components/GalleryArt';

interface EventsPageProps {
  events: ClubEvent[];
  onSelectEvent: (event: ClubEvent) => void;
}

type EventFilter = 'All' | 'Upcoming' | 'Organized' | 'Workshops';

const FILTER_TABS: EventFilter[] = ['All', 'Upcoming', 'Organized', 'Workshops'];

export function EventsPage({ events, onSelectEvent }: EventsPageProps) {
  const [activeFilter, setActiveFilter] = useState<EventFilter>('All');

  const flagshipEvent =
    events.find((e) => e.isFlagship && e.status === 'Upcoming') ??
    events.find((e) => e.status === 'Upcoming') ??
    events[0];

  const filteredEvents = useMemo(() => {
    if (activeFilter === 'All') return events;
    if (activeFilter === 'Organized') return events.filter((e) => e.status === 'Organized');
    if (activeFilter === 'Upcoming') return events.filter((e) => e.status === 'Upcoming');
    return events.filter((e) => e.category === activeFilter);
  }, [activeFilter, events]);

  return (
    <div className="bg-[#F7F5F2] pb-24">
      {/* Page Editorial Header */}
      <section className="bg-editorial-grid border-b border-[#141318]/10 pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAE6FF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141318]">
              <Sparkles className="h-3 w-3 text-[#634AE2]" />
              CODEC Events &amp; Registrations
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-[#141318]">
              Hackathons, Qualifiers &amp; Campus Workshops.
            </h1>
            <p className="text-base sm:text-lg text-[#141318]/75 leading-relaxed">
              Explore events organized under CODEC—including <strong>EXIT DENIED</strong>,{' '}
              <strong>SIH Internal Round</strong>, and the upcoming{' '}
              <strong>SYMBIOSIS Skill Hackathon</strong> in February 2027—and register directly
              below.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Flagship Banner */}
      {flagshipEvent && (
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-3xl border border-[#141318]/15 bg-[#141318] text-[#F7F5F2] p-7 sm:p-11 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4C095] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#141318]">
                    {flagshipEvent.tagLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE6FF]/30 bg-[#634AE2]/25 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EAE6FF]">
                    ORGANIZED UNDER CODEC
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F7F5F2]">
                  {flagshipEvent.title}
                </h2>
                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#F7F5F2]/75">
                  {flagshipEvent.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {flagshipEvent.tracks.map((track) => (
                    <span
                      key={track}
                      className="rounded-full border border-[#F7F5F2]/15 bg-[#F7F5F2]/[0.06] px-3 py-1 text-xs font-medium text-[#EAE6FF]"
                    >
                      {track}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-2xl border border-[#F7F5F2]/14 bg-[#F7F5F2]/[0.05] p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2.5 text-[#F7F5F2]">
                    <Calendar className="h-4 w-4 text-[#F4C095]" />
                    <span className="font-semibold">{flagshipEvent.date}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#F7F5F2]/75">
                    <MapPin className="h-4 w-4 text-[#EB5E9B]" />
                    <span>{flagshipEvent.venue}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#F7F5F2]/75">
                    <Users className="h-4 w-4 text-[#EAE6FF]" />
                    <span>
                      {flagshipEvent.registrationOpen
                        ? 'Website Registration Open'
                        : 'Event Details'}
                    </span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectEvent(flagshipEvent)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#634AE2] px-6 py-3.5 text-sm font-semibold text-[#F7F5F2] hover:bg-[#765EEB] transition-colors cursor-pointer"
                >
                  <span>
                    {flagshipEvent.registrationOpen ? 'Register Now' : 'View Details'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Filterable Event Grid */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#141318]/12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#141318]">
            Event Calendar &amp; Archive
          </h2>

          <div
            role="tablist"
            aria-label="Filter events by status or category"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-[#141318]/12 bg-[#EFECE6] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#F7F5F2]' : 'text-[#141318]/75 hover:text-[#141318]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="eventFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#141318]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((ev, idx) => (
            <motion.article
              key={ev.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              onClick={() => onSelectEvent(ev)}
              className="group flex flex-col justify-between rounded-3xl border border-[#141318]/12 bg-[#F7F5F2] p-6 transition-colors hover:border-[#634AE2]/50 hover:bg-white/65 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider ${
                      ev.tagVariant === 'apricot'
                        ? 'bg-[#F4C095] text-[#141318]'
                        : ev.tagVariant === 'lavender'
                        ? 'bg-[#EAE6FF] text-[#141318]'
                        : 'bg-[#141318]/10 text-[#141318]'
                    }`}
                  >
                    {ev.tagLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#141318]/60">{ev.date}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-[#141318] group-hover:text-[#634AE2] transition-colors">
                  {ev.title}
                </h3>
                <p className="mt-2 text-sm text-[#141318]/75 leading-relaxed">{ev.subtitle}</p>

                <div className="mt-4 space-y-2 text-xs text-[#141318]/70">
                  <div>
                    <span className="font-semibold text-[#141318]">Organizers:</span>{' '}
                    {ev.speakers.join(', ')}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ev.tracks.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-[11px] font-medium text-[#141318]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#141318]/10 pt-4">
                <div className="text-xs text-[#141318]/65">
                  <div className="font-semibold text-[#141318]">{ev.venue}</div>
                  <div>{ev.time}</div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    ev.registrationOpen
                      ? 'bg-[#141318] text-[#F7F5F2] group-hover:bg-[#634AE2]'
                      : 'border border-[#141318]/20 text-[#141318] group-hover:border-[#141318]'
                  }`}
                >
                  {ev.registrationOpen ? 'Register Now' : 'View Recap'}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Visual Gallery & Event Highlights */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#141318]/12">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4C095] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#141318]">
              <ShieldCheck className="h-3.5 w-3.5" />
              CODEC Studio Moments
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#141318]">
              Highlights &amp; Upcoming Flagships
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#141318]/70">
            Snapshots across SIH Internal Round, EXIT DENIED, and preparations for SYMBIOSIS Skill
            Hackathon.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
          {GALLERY_MOMENTS.map((moment) => {
            const colClass = moment.aspect === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <figure
                key={moment.id}
                className={`group overflow-hidden rounded-3xl border border-[#141318]/12 bg-[#EFECE6] ${colClass}`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <GalleryArt theme={moment.theme} />
                </div>
                <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5 bg-[#F7F5F2]">
                  <span className="text-sm font-medium text-[#141318]">{moment.caption}</span>
                  <span className="shrink-0 rounded-full bg-[#EAE6FF] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#141318]">
                    {moment.eventLabel}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
    </div>
  );
}
