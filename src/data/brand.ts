export type VentureCategory = 'All' | 'AI' | 'Infrastructure' | 'Entertainment';

export interface Venture {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: Exclude<VentureCategory, 'All'>;
  status: 'Live' | 'In Studio' | 'Early Access';
  url?: string;
  urlLabel?: string;
  functionDesc: string;
  problemSolved: string;
  targetAudience: string;
  highlights: string[];
  platforms: string[];
}

export const BRAND = {
  name: 'ALPHADOMINITY',
  tagline: 'The Beginning of Domination...',
  cta: 'Explore Our Apps',
  domain: 'alphadominity.com',
  email: 'alphadominity@gmail.com',
  location: 'Abuja · Global',
  founder: {
    name: 'David Temitope Obasa',
    title: 'Founder & CEO',
    quote: 'Simple. Sovereign. Unmistakably dominant.',
    socials: [
      { label: 'X', handle: '@Iam_davoe', href: 'https://x.com/Iam_davoe' },
      { label: 'TikTok', handle: '@sonofthebeginning', href: 'https://www.tiktok.com/@sonofthebeginning' },
      { label: 'YouTube', handle: 'AlphadomTech', href: 'https://www.youtube.com/@AlphadomTech' },
      { label: 'LinkedIn', handle: 'David Temitope', href: 'https://www.linkedin.com/search/results/all/?keywords=David%20Temitope%20Obasa' },
    ],
  },
} as const;

export const VENTURES: Venture[] = [
  {
    id: 'alphify',
    index: '01',
    name: 'Alphify',
    subtitle: 'AI Study & Exam Prep · alphify.site',
    category: 'AI',
    status: 'Live',
    url: 'https://alphify.site',
    urlLabel: 'Visit alphify.site',
    functionDesc:
      'AI study companion featuring Ezra (personal AI tutor) that turns 300-page handouts into 20-page exam-ready summaries, flashcards, and past-question practice.',
    problemSolved:
      'Eliminates study overload and slow manual revision so learners understand tough courses in minutes.',
    targetAudience:
      'Secondary school, university, and exam-prep students (JAMB, WAEC, NECO & campus exams).',
    highlights: [
      'Ezra personal AI tutor adapts to your pace',
      '300-page handouts distilled into exam-ready summaries',
      'JAMB, WAEC, NECO & university past-question drills',
    ],
    platforms: ['Web', 'Google Play'],
  },
  {
    id: 'jarvis',
    index: '02',
    name: 'J.A.R.V.I.S.',
    subtitle: 'Local Offline AI Assistant',
    category: 'AI',
    status: 'In Studio',
    functionDesc:
      '100% offline personal AI assistant running directly on standard laptop CPUs with a voice-ready Command HUD and a trainable neural brain.',
    problemSolved:
      'Removes cloud dependency, privacy risks, and recurring monthly AI API subscription costs.',
    targetAudience:
      'Students, developers, and privacy-conscious users who want local AI without paid APIs.',
    highlights: [
      'Runs 100% locally with zero paid APIs',
      'Voice & text Command HUD',
      'Trainable on-device neural skill brain',
    ],
    platforms: ['Desktop', 'Android'],
  },
  {
    id: 'tally',
    index: '03',
    name: 'Tally',
    subtitle: 'Smart Digital Attendance Register',
    category: 'Infrastructure',
    status: 'Early Access',
    functionDesc:
      'Real-time digital attendance platform with live dashboards, geolocation & device-fingerprint verification, and instant PDF/CSV sheet export.',
    problemSolved:
      'Ends slow paper roll-calls, fraudulent proxy sign-ins, and manual attendance record keeping.',
    targetAudience:
      'University lecturers, course reps, schools, training cohorts, and event organizers.',
    highlights: [
      'Geolocation + device-fingerprint verification',
      'Live real-time attendance dashboards',
      'One-click PDF & CSV sheet export',
    ],
    platforms: ['Web', 'Mobile'],
  },
  {
    id: 'artist-story',
    index: '04',
    name: 'Artist Story',
    subtitle: 'Offline Life & Career Simulator',
    category: 'Entertainment',
    status: 'In Studio',
    functionDesc:
      'Deep offline-first life and career simulator with multiple career paths, living autonomous NPCs, social feeds, and simulated economies.',
    problemSolved:
      'Delivers persistent, console-depth life simulation on mobile and PC without always-online pay-to-win traps.',
    targetAudience:
      'Mobile and PC gamers who enjoy deep career, simulation, and sandbox storytelling games.',
    highlights: [
      'Multi-career simulation (Music, Acting & more)',
      'Autonomous NPCs & living media feeds',
      'Native Android + stylized 2D Godot .NET',
    ],
    platforms: ['Android', 'PC'],
  },
  {
    id: 'blind-date',
    index: '05',
    name: 'Blind Date',
    subtitle: 'Real-Time Anonymous Social Game',
    category: 'Entertainment',
    status: 'Early Access',
    functionDesc:
      'Live anonymous social dating game with instant rooms, real-time verdicts, highlights, and dramatic reveals across mobile and web.',
    problemSolved:
      'Turns awkward group icebreakers into effortless, high-energy real-time social experiences.',
    targetAudience:
      'University classes, campus communities, and friend groups looking for interactive live games.',
    highlights: [
      'Instant live rooms & real-time verdicts',
      'Anonymous prompts & dramatic reveals',
      'iOS, Android & zero-install instant web',
    ],
    platforms: ['iOS', 'Android', 'Web'],
  },
];

export const PILLARS = [
  { index: '01', title: 'Autonomous.', line: 'Fast, offline-resilient, user-owned software.' },
  { index: '02', title: 'Uncluttered.', line: 'Quiet luxury craft stripped of all noise.' },
  { index: '03', title: 'Dominant.', line: 'Built to own the category it enters.' },
] as const;
