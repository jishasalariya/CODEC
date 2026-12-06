export type PageRoute = 'home' | 'events' | 'members' | 'admin';

export type EventCategory = 'Hackathons' | 'Flagship' | 'Workshops';

export interface ClubEvent {
  id: string;
  title: string;
  subtitle: string;
  category: EventCategory;
  status: 'Organized' | 'Upcoming';
  registrationOpen: boolean;
  isFlagship?: boolean;
  date: string;
  time: string;
  venue: string;
  tagVariant: 'ice' | 'orange' | 'navy';
  tagLabel: string;
  speakers: string[];
  tracks: string[];
  description: string;
  agenda: { time: string; item: string }[];
  prerequisites: string;
  isCustom?: boolean;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  enrollment: string;
  year: string;
  track: string;
  submittedAt: string;
}

export interface GalleryMoment {
  id: string;
  caption: string;
  eventLabel: string;
  aspect: 'wide' | 'square';
  theme: 'hackathon' | 'plotter' | 'studio' | 'workshop';
}

export interface CulturePillar {
  key: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  focusArea: string;
  outcome: string;
}

export type TeamName = 'Web Development' | 'Media' | 'Management' | 'Marketing';
export type MemberTier =
  | 'Faculty Coordinator'
  | 'Core Committee'
  | 'Senior Associate'
  | 'Junior Associate';

export interface FacultyCoordinator {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  portraitSeed: number;
  portraitVariant: 'arch' | 'bauhaus' | 'grid' | 'prism';
  accentColor: '#356AE6' | '#FFB86B' | '#B9D8FF';
}

export interface Member {
  id: string;
  name: string;
  role: string;
  team: TeamName | 'Core Executive';
  tier: MemberTier;
  isLeadership: boolean;
  tags: string[];
  bio: string;
  github: string;
  linkedin: string;
  portraitSeed: number;
  portraitVariant: 'arch' | 'bauhaus' | 'grid' | 'prism';
  accentColor: '#356AE6' | '#FFB86B' | '#B9D8FF';
}

export const DEFAULT_EVENTS: ClubEvent[] = [
  {
    id: 'symbiosis-skill-hackathon',
    title: 'SYMBIOSIS Skill Hackathon',
    subtitle:
      'Upcoming flagship campus hackathon under CODEC—uniting student builders to prototype practical engineering solutions.',
    category: 'Hackathons',
    status: 'Upcoming',
    registrationOpen: true,
    isFlagship: true,
    date: 'February 2027',
    time: 'Flagship Hackathon Edition',
    venue: 'Symbiosis University of Applied Sciences, Indore',
    tagVariant: 'orange',
    tagLabel: 'UPCOMING • FEB 2027',
    speakers: ['CODEC Core Committee', 'Technical Mentors & Jury'],
    tracks: [
      'Applied AI & Automation',
      'Full-Stack Web Systems',
      'Smart Campus Tech',
      'Open Innovation',
    ],
    description:
      'Scheduled for February 2027 under CODEC, the SYMBIOSIS Skill Hackathon brings multidisciplinary student teams together at SUAS Indore for rapid prototyping, mentor critiques, and live jury demos.',
    agenda: [
      { time: 'Day 01 Morning', item: 'Opening Keynote, Problem Statements & Track Briefing' },
      { time: 'Day 01 Evening', item: 'Architecture Review & Mentor Office Hours' },
      { time: 'Day 02 Finale', item: 'Live Prototype Demos & Jury Evaluation' },
    ],
    prerequisites: 'Open to student teams across departments. Register directly below.',
  },
  {
    id: 'sih-internal-round',
    title: 'SIH Internal Round',
    subtitle:
      'Campus-level Smart India Hackathon screening and pitching round organized by CODEC.',
    category: 'Hackathons',
    status: 'Organized',
    registrationOpen: false,
    date: 'Organized',
    time: 'Campus Qualifier',
    venue: 'SUAS Indore Auditorium & Labs',
    tagVariant: 'navy',
    tagLabel: 'ORGANIZED EVENT',
    speakers: ['Faculty Jury Panel', 'CODEC Technical Committee'],
    tracks: ['Software Edition', 'Hardware & IoT', 'Civic & Social Innovation'],
    description:
      'CODEC organized the Smart India Hackathon (SIH) Internal Round at Symbiosis University of Applied Sciences, Indore—guiding student teams through problem statement selection, technical feasibility pitches, and jury evaluation.',
    agenda: [
      { time: 'Stage 01', item: 'Team Shortlisting & Problem Statement Pitch Decks' },
      { time: 'Stage 02', item: 'Technical Jury Q&A & Prototype Validation' },
      { time: 'Stage 03', item: 'Campus Finalist Nominations' },
    ],
    prerequisites: 'Organized for SUAS Indore teams competing in Smart India Hackathon.',
  },
  {
    id: 'exit-denied',
    title: 'EXIT DENIED',
    subtitle:
      'Multi-round campus technical & logic challenge organized by CODEC.',
    category: 'Flagship',
    status: 'Organized',
    registrationOpen: false,
    date: 'Organized',
    time: 'Multi-Round Challenge',
    venue: 'SUAS Indore Auditorium & Computer Labs',
    tagVariant: 'navy',
    tagLabel: 'ORGANIZED EVENT',
    speakers: ['CODEC Core Committee', 'Technical & Web Dev Teams'],
    tracks: ['Logic & Cipher Stages', 'Live Debugging', 'System Escape Rounds'],
    description:
      'EXIT DENIED challenged student squads across layered technical puzzles, interactive web stages, and timed elimination rounds—co-designed by CODEC’s Web Development, Media, Management, and Marketing teams.',
    agenda: [
      { time: 'Round 01', item: 'Signal Breach — Rapid Logic & Code Tracing' },
      { time: 'Round 02', item: 'Lockdown Layer — Interactive Web & Debugging Puzzles' },
      { time: 'Final Stage', item: 'Exit Protocol — Live Finale' },
    ],
    prerequisites: 'Organized for student squads across campus.',
  },
  {
    id: 'creative-web-studio',
    title: 'Web & Interface Engineering Clinic',
    subtitle: 'Upcoming hands-on frontend and web architecture session by the Web Development wing.',
    category: 'Workshops',
    status: 'Upcoming',
    registrationOpen: true,
    date: 'Upcoming',
    time: 'Schedule TBA',
    venue: 'SUAS Indore Computer Lab',
    tagVariant: 'ice',
    tagLabel: 'UPCOMING WORKSHOP',
    speakers: ['Tanishka Gupta', 'Naman Khatri', 'Jisha Salariya'],
    tracks: ['React & TypeScript', 'Responsive Layouts', 'Production Deployment'],
    description:
      'An upcoming studio workshop guided by CODEC’s Web Development team covering component design, responsive grids, and shipping real web applications.',
    agenda: [
      { time: 'Part 01', item: 'Modern Frontend Architecture & Design Systems' },
      { time: 'Part 02', item: 'Interactive UI & Live Deployment' },
    ],
    prerequisites: 'Basic HTML/CSS familiarity. Bring your laptop.',
  },
  {
    id: 'media-brand-sprint',
    title: 'Visual Storytelling & Media Production Lab',
    subtitle: 'Upcoming creative session on event branding, motion reels, and campus outreach.',
    category: 'Workshops',
    status: 'Upcoming',
    registrationOpen: true,
    date: 'Upcoming',
    time: 'Schedule TBA',
    venue: 'SUAS Indore Media Studio',
    tagVariant: 'ice',
    tagLabel: 'UPCOMING WORKSHOP',
    speakers: ['Tanisha Patidar', 'Vinay Pratap Singh'],
    tracks: ['Brand Systems', 'Motion Teasers', 'Campus Campaigns'],
    description:
      'Explore how CODEC’s Media and Marketing teams craft cohesive visual identities, digital posters, and launch storytelling for major campus events.',
    agenda: [
      { time: 'Part 01', item: 'Visual Identity & Editorial Layout Craft' },
      { time: 'Part 02', item: 'Motion Teasers & Launch Strategy' },
    ],
    prerequisites: 'Open to all students interested in creative media and digital storytelling.',
  },
];

export const CLUB_LEGACY_PILLARS: CulturePillar[] = [
  {
    key: 'heritage',
    tag: 'ESTABLISHED LEGACY',
    title: 'An Enduring Campus Tech Institution',
    subtitle: 'Years of peer-led engineering, creative technology, and collaboration at SUAS Indore.',
    description:
      'CODEC has long stood as Symbiosis University of Applied Sciences’ official hub for students who want to go beyond coursework—building real software, mentoring incoming cohorts, and elevating campus technical culture.',
    focusArea: 'Continuity & Mentorship',
    outcome: 'Multi-year student leadership across batches',
  },
  {
    key: 'craft',
    tag: 'FOUR SPECIALIZED WINGS',
    title: 'Engineering Meets Creative Execution',
    subtitle: 'Web Development, Media, Management, and Marketing operating as one studio.',
    description:
      'Great technical communities thrive when code, visual storytelling, logistics, and outreach reinforce each other. Each wing pairs Senior Associates with Junior Associates so knowledge passes forward naturally.',
    focusArea: 'Cross-Wing Collaboration',
    outcome: 'End-to-end ownership of club initiatives',
  },
  {
    key: 'competitions',
    tag: 'COMPETITIVE EXCELLENCE',
    title: 'Hackathons, Qualifiers & Technical Rigor',
    subtitle: 'Preparing student builders for national stages and high-pressure problem solving.',
    description:
      'From campus-wide technical qualifiers to full-scale skill hackathons, CODEC cultivates structured problem-solving, clean system design, and confident live demos.',
    focusArea: 'Applied Engineering',
    outcome: 'Practical prototypes & team readiness',
  },
  {
    key: 'community',
    tag: 'OPEN CULTURE',
    title: 'Built for Curious Builders Across Years',
    subtitle: 'Welcoming first-year explorers alongside senior technical leads.',
    description:
      'Whether you write systems code, design interfaces, edit film, or coordinate large campus productions, CODEC gives you a workspace and peers who ship.',
    focusArea: 'Inclusive Growth',
    outcome: 'Hands-on learning & peer code reviews',
  },
];

export const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'gal-1',
    caption: 'Team pitches and technical reviews during the SIH Internal Round.',
    eventLabel: 'SIH INTERNAL ROUND',
    aspect: 'wide',
    theme: 'hackathon',
  },
  {
    id: 'gal-2',
    caption: 'Interactive challenge design and visual systems for EXIT DENIED.',
    eventLabel: 'EXIT DENIED',
    aspect: 'square',
    theme: 'plotter',
  },
  {
    id: 'gal-3',
    caption: 'Collaborative planning across Web Dev, Media, Management & Marketing.',
    eventLabel: 'CODEC WINGS',
    aspect: 'square',
    theme: 'studio',
  },
  {
    id: 'gal-4',
    caption: 'Preparing problem tracks for SYMBIOSIS Skill Hackathon — Feb 2027.',
    eventLabel: 'FEB 2027 HACKATHON',
    aspect: 'wide',
    theme: 'workshop',
  },
];

export const FACULTY_COORDINATORS: FacultyCoordinator[] = [
  {
    id: 'dr-neha-gupta',
    name: 'Dr. Neha Gupta',
    role: 'Faculty Coordinator',
    department: 'Symbiosis University of Applied Sciences, Indore',
    bio: 'Provides academic leadership, institutional guidance, and mentorship supporting CODEC’s technical initiatives and campus hackathons.',
    portraitSeed: 25,
    portraitVariant: 'arch',
    accentColor: '#356AE6',
  },
  {
    id: 'dr-ankita-jain',
    name: 'Dr. Ankita Jain',
    role: 'Faculty Coordinator',
    department: 'Symbiosis University of Applied Sciences, Indore',
    bio: 'Mentors student leadership and guides technical programs, qualifiers, and collaborative engineering events under CODEC.',
    portraitSeed: 26,
    portraitVariant: 'prism',
    accentColor: '#FFB86B',
  },
];

export const CLUB_MEMBERS: Member[] = [
  // CORE COMMITTEE (7)
  {
    id: 'suyash-vasal-jain',
    name: 'Suyash Vasal Jain',
    role: 'President',
    team: 'Core Executive',
    tier: 'Core Committee',
    isLeadership: true,
    tags: ['Club Strategy', 'Leadership', 'Vision'],
    bio: 'Leads CODEC’s overall direction, inter-team alignment, and flagship campus initiatives.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 1,
    portraitVariant: 'arch',
    accentColor: '#356AE6',
  },
  {
    id: 'aditi-nigam',
    name: 'Aditi Nigam',
    role: 'Vice President',
    team: 'Core Executive',
    tier: 'Core Committee',
    isLeadership: true,
    tags: ['Operations', 'Coordination', 'Community'],
    bio: 'Drives cross-wing execution, member onboarding, and institutional coordination.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 2,
    portraitVariant: 'bauhaus',
    accentColor: '#FFB86B',
  },
  {
    id: 'yash-upadhyay',
    name: 'Yash Upadhyay',
    role: 'Technical Lead',
    team: 'Core Executive',
    tier: 'Core Committee',
    isLeadership: true,
    tags: ['Systems', 'Problem Design', 'Architecture'],
    bio: 'Oversees technical architecture, challenge engineering, and hackathon mentorship.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 3,
    portraitVariant: 'grid',
    accentColor: '#B9D8FF',
  },
  {
    id: 'tanishka-gupta',
    name: 'Tanishka Gupta',
    role: 'Web Development Head',
    team: 'Web Development',
    tier: 'Core Committee',
    isLeadership: true,
    tags: ['Frontend', 'Full Stack', 'Web Craft'],
    bio: 'Heads the Web Development team, guiding club websites, event portals, and UI craft.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 4,
    portraitVariant: 'prism',
    accentColor: '#356AE6',
  },
  {
    id: 'tanisha-patidar',
    name: 'Tanisha Patidar',
    role: 'Media Head',
    team: 'Media',
    tier: 'Core Committee',
    isLeadership: true,
    tags: ['Visual Direction', 'Design', 'Content'],
    bio: 'Leads CODEC’s visual storytelling, event branding, photography, and digital creatives.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 5,
    portraitVariant: 'bauhaus',
    accentColor: '#FFB86B',
  },
  {
    id: 'soumya-ojha',
    name: 'Soumya Ojha',
    role: 'Management Head',
    team: 'Management',
    tier: 'Core Committee',
    isLeadership: true,
    tags: ['Event Ops', 'Logistics', 'Scheduling'],
    bio: 'Directs event logistics, stage execution, and smooth multi-team coordination.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 6,
    portraitVariant: 'arch',
    accentColor: '#B9D8FF',
  },
  {
    id: 'vinay-pratap-singh',
    name: 'Vinay Pratap Singh',
    role: 'Marketing Head',
    team: 'Marketing',
    tier: 'Core Committee',
    isLeadership: true,
    tags: ['Outreach', 'Campaigns', 'Growth'],
    bio: 'Spearheads campus outreach, launch campaigns, and community engagement.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 7,
    portraitVariant: 'grid',
    accentColor: '#356AE6',
  },

  // WEB DEVELOPMENT TEAM (4)
  {
    id: 'naman-khatri',
    name: 'Naman Khatri',
    role: 'Senior Associate',
    team: 'Web Development',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['React', 'TypeScript', 'Web Apps'],
    bio: 'Senior Web Development Associate building interactive event platforms and club interfaces.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 8,
    portraitVariant: 'grid',
    accentColor: '#356AE6',
  },
  {
    id: 'jisha-salariya',
    name: 'Jisha Salariya',
    role: 'Senior Associate',
    team: 'Web Development',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['UI Engineering', 'CSS', 'Responsive Design'],
    bio: 'Senior Web Development Associate crafting responsive layouts and polished web flows.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 9,
    portraitVariant: 'arch',
    accentColor: '#B9D8FF',
  },
  {
    id: 'shourya-mehta',
    name: 'Shourya Mehta',
    role: 'Junior Associate',
    team: 'Web Development',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['JavaScript', 'Frontend', 'Components'],
    bio: 'Junior Web Development Associate contributing to club web features and interactive pages.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 10,
    portraitVariant: 'prism',
    accentColor: '#FFB86B',
  },
  {
    id: 'burhanuddin-tankiwala',
    name: 'Burhanuddin Tankiwala',
    role: 'Junior Associate',
    team: 'Web Development',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['Web Dev', 'APIs', 'Tooling'],
    bio: 'Junior Web Development Associate collaborating on backend integration and frontend builds.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 11,
    portraitVariant: 'bauhaus',
    accentColor: '#356AE6',
  },

  // MEDIA TEAM (4)
  {
    id: 'taksha-patidar',
    name: 'Taksha Patidar',
    role: 'Senior Associate',
    team: 'Media',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['Creative Media', 'Editing', 'Visuals'],
    bio: 'Senior Media Associate shaping event coverage, visual assets, and studio reels.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 12,
    portraitVariant: 'bauhaus',
    accentColor: '#FFB86B',
  },
  {
    id: 'keshavi-vyas',
    name: 'Keshavi Vyas',
    role: 'Senior Associate',
    team: 'Media',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['Graphic Design', 'Branding', 'Posters'],
    bio: 'Senior Media Associate designing editorial posters, stage graphics, and social kits.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 13,
    portraitVariant: 'arch',
    accentColor: '#B9D8FF',
  },
  {
    id: 'hardik-sharma',
    name: 'Hardik Sharma',
    role: 'Junior Associate',
    team: 'Media',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['Photography', 'Motion', 'Reels'],
    bio: 'Junior Media Associate capturing live event moments and crafting dynamic short-form cuts.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 14,
    portraitVariant: 'prism',
    accentColor: '#356AE6',
  },
  {
    id: 'mihir-songara',
    name: 'Mihir Songara',
    role: 'Junior Associate',
    team: 'Media',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['Visual Assets', 'Video', 'Production'],
    bio: 'Junior Media Associate supporting multimedia production and digital event assets.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 15,
    portraitVariant: 'grid',
    accentColor: '#FFB86B',
  },

  // MANAGEMENT TEAM (4)
  {
    id: 'garima-tilwankar',
    name: 'Garima Tilwankar',
    role: 'Senior Associate',
    team: 'Management',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['Planning', 'Coordination', 'Operations'],
    bio: 'Senior Management Associate orchestrating timelines, registrations, and venue flow.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 16,
    portraitVariant: 'arch',
    accentColor: '#B9D8FF',
  },
  {
    id: 'jashndeep-singh-bhatia',
    name: 'Jashndeep Singh Bhatia',
    role: 'Senior Associate',
    team: 'Management',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['Logistics', 'Execution', 'Team Ops'],
    bio: 'Senior Management Associate managing on-ground execution and multi-round event setups.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 17,
    portraitVariant: 'grid',
    accentColor: '#356AE6',
  },
  {
    id: 'kanishka-jaiswal',
    name: 'Kanishka Jaiswal',
    role: 'Junior Associate',
    team: 'Management',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['Scheduling', 'Hospitality', 'Coordination'],
    bio: 'Junior Management Associate assisting with participant desks, schedules, and coordination.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 18,
    portraitVariant: 'bauhaus',
    accentColor: '#FFB86B',
  },
  {
    id: 'vedaant-joshi',
    name: 'Vedaant Joshi',
    role: 'Junior Associate',
    team: 'Management',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['Event Support', 'Logistics', 'Ops'],
    bio: 'Junior Management Associate supporting round transitions and campus event operations.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 19,
    portraitVariant: 'prism',
    accentColor: '#B9D8FF',
  },

  // MARKETING TEAM (4)
  {
    id: 'tanishka-sablok',
    name: 'Tanishka Sablok',
    role: 'Senior Associate',
    team: 'Marketing',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['Campaigns', 'Copywriting', 'Outreach'],
    bio: 'Senior Marketing Associate leading campus promotional drives and event messaging.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 20,
    portraitVariant: 'prism',
    accentColor: '#FFB86B',
  },
  {
    id: 'divya-kumar-ojha',
    name: 'Divya Kumar Ojha',
    role: 'Senior Associate',
    team: 'Marketing',
    tier: 'Senior Associate',
    isLeadership: false,
    tags: ['Strategy', 'Partnerships', 'Engagement'],
    bio: 'Senior Marketing Associate driving outreach strategy and cross-campus awareness.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 21,
    portraitVariant: 'grid',
    accentColor: '#356AE6',
  },
  {
    id: 'shourya-joshi',
    name: 'Shourya Joshi',
    role: 'Junior Associate',
    team: 'Marketing',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['Social Outreach', 'Community', 'Promotions'],
    bio: 'Junior Marketing Associate energizing student participation and word-of-mouth buzz.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 22,
    portraitVariant: 'arch',
    accentColor: '#B9D8FF',
  },
  {
    id: 'asmi-rajnor',
    name: 'Asmi Rajnor',
    role: 'Junior Associate',
    team: 'Marketing',
    tier: 'Junior Associate',
    isLeadership: false,
    tags: ['Brand Voice', 'Outreach', 'Events'],
    bio: 'Junior Marketing Associate crafting launch announcements and campus engagement touchpoints.',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    portraitSeed: 23,
    portraitVariant: 'bauhaus',
    accentColor: '#FFB86B',
  },
];
