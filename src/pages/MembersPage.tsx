import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, GraduationCap, Linkedin, Sparkles, Users } from 'lucide-react';
import {
  CLUB_MEMBERS,
  FACULTY_COORDINATORS,
  type Member,
  type TeamName,
} from '../data/clubData';
import { MemberPortrait } from '../components/MemberPortrait';

type TeamFilter = 'All Teams' | TeamName;

const TEAM_TABS: TeamFilter[] = [
  'All Teams',
  'Web Development',
  'Media',
  'Management',
  'Marketing',
];

const TEAM_ORDER: TeamName[] = ['Web Development', 'Media', 'Management', 'Marketing'];

function MemberCard({ member, idx }: { member: Member; idx: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.24) }}
      className="group flex flex-col justify-between rounded-3xl border border-[#172B4D]/12 bg-[#F4F2EC] p-4 transition-colors hover:border-[#356AE6]/50 hover:bg-white/60"
    >
      <div>
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#172B4D]/10">
          <MemberPortrait member={member} />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider ${
                member.isLeadership || member.tier === 'Senior Associate'
                  ? 'bg-[#FFB86B] text-[#172B4D]'
                  : 'bg-[#B9D8FF] text-[#172B4D]'
              }`}
            >
              {member.role}
            </span>
            <span className="rounded-full bg-[#F4F2EC]/90 px-2.5 py-1 text-[10px] font-semibold text-[#172B4D] backdrop-blur-xs">
              {member.team === 'Core Executive' ? 'Core' : member.team}
            </span>
          </div>
        </div>

        <div className="mt-4 px-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#172B4D] group-hover:text-[#356AE6] transition-colors">
                {member.name}
              </h3>
              <p className="text-xs font-medium text-[#172B4D]/60">
                {member.tier}
                {member.team !== 'Core Executive' ? ` • ${member.team} Team` : ''}
              </p>
            </div>

            <div className="flex items-center gap-1.5 pt-0.5">
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} GitHub`}
                className="rounded-full border border-[#172B4D]/15 p-2 text-[#172B4D]/75 hover:border-[#356AE6] hover:text-[#356AE6] transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="rounded-full border border-[#172B4D]/15 p-2 text-[#172B4D]/75 hover:border-[#356AE6] hover:text-[#356AE6] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[#172B4D]/75">{member.bio}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 px-1 pb-1">
        {member.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#172B4D]/12 bg-[#ECE9E0]/75 px-2.5 py-0.5 text-[10.5px] font-medium text-[#172B4D]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function MembersPage() {
  const [activeTeam, setActiveTeam] = useState<TeamFilter>('All Teams');

  const coreCommittee = CLUB_MEMBERS.filter((m) => m.isLeadership);

  const visibleTeams = useMemo(() => {
    const teamsToShow = activeTeam === 'All Teams' ? TEAM_ORDER : [activeTeam];
    return teamsToShow.map((teamName) => {
      const members = CLUB_MEMBERS.filter((m) => !m.isLeadership && m.team === teamName);
      const head = CLUB_MEMBERS.find((m) => m.isLeadership && m.team === teamName);
      return { teamName, head, members };
    });
  }, [activeTeam]);

  return (
    <div className="bg-[#F4F2EC] pb-24">
      {/* Page Header */}
      <section className="bg-editorial-grid border-b border-[#172B4D]/10 pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#B9D8FF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#172B4D]">
              <Users className="h-3 w-3 text-[#356AE6]" />
              CODEC Directory • SUAS Indore
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-[#172B4D]">
              Faculty Coordinators, Core Committee &amp; Teams.
            </h1>
            <p className="text-base sm:text-lg text-[#172B4D]/75 leading-relaxed">
              Meet the faculty mentors, Core Committee leadership, and Senior &amp; Junior
              Associates driving Web Development, Media, Management, and Marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Faculty Coordinators (Shown cleanly here on Members page) */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-8 border-b border-[#172B4D]/12">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B9D8FF] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#172B4D]">
              <GraduationCap className="h-3.5 w-3.5 text-[#356AE6]" />
              Institutional Mentorship
            </span>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#172B4D]">
              Faculty Coordinators
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#172B4D]/65">
            Faculty guidance for CODEC at Symbiosis University of Applied Sciences, Indore.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {FACULTY_COORDINATORS.map((faculty) => (
            <div
              key={faculty.id}
              className="group flex flex-col sm:flex-row items-stretch gap-6 rounded-3xl border border-[#172B4D]/12 bg-[#F4F2EC] p-5 transition-colors hover:border-[#356AE6]/50 hover:bg-white/60"
            >
              <div className="relative aspect-[3/4] sm:w-44 shrink-0 overflow-hidden rounded-2xl border border-[#172B4D]/10">
                <MemberPortrait member={faculty} />
              </div>
              <div className="flex flex-col justify-center space-y-3 py-2">
                <span className="inline-flex self-start items-center rounded-full bg-[#FFB86B] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#172B4D]">
                  {faculty.role}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#172B4D] group-hover:text-[#356AE6] transition-colors">
                    {faculty.name}
                  </h3>
                  <p className="text-xs font-medium text-[#356AE6] mt-0.5">{faculty.department}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#172B4D]/75">{faculty.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Committee */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-8 border-b border-[#172B4D]/12">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFB86B] px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#172B4D]">
              <Sparkles className="h-3 w-3" />
              Executive Leadership
            </span>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#172B4D]">
              Core Committee
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#172B4D]/65">
            Hover portraits to shift from monochrome archival print to studio color.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreCommittee.map((member, idx) => (
            <MemberCard key={member.id} member={member} idx={idx} />
          ))}
        </div>
      </section>

      {/* Department Teams */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-[#172B4D]/12">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#356AE6]">
              Senior &amp; Junior Associates
            </div>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#172B4D]">
              Department Teams
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter members by team"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-[#172B4D]/12 bg-[#ECE9E0] p-1.5"
          >
            {TEAM_TABS.map((team) => {
              const active = activeTeam === team;
              return (
                <button
                  key={team}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTeam(team)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#F4F2EC]' : 'text-[#172B4D]/75 hover:text-[#172B4D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="podFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#172B4D]"
                    />
                  )}
                  <span className="relative z-10">{team}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-14">
          {visibleTeams.map(({ teamName, head, members }) => (
            <div key={teamName} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#172B4D]">
                    {teamName} Team
                  </h3>
                  <span className="rounded-full bg-[#B9D8FF]/70 px-3 py-0.5 text-[11px] font-semibold text-[#172B4D]">
                    Senior &amp; Junior Associates
                  </span>
                </div>
                {head && (
                  <div className="text-xs font-medium text-[#172B4D]/65">
                    Headed by <span className="font-semibold text-[#172B4D]">{head.name}</span> (
                    {head.role})
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {members.map((member, idx) => (
                  <MemberCard key={member.id} member={member} idx={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
