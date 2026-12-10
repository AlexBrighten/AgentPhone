/**
 * Candidate profile, availability, selected GTM work samples, and links referenced across
 * navbar, CTA block, command palette, and footer.
 */
export interface ProofPoint {
  label: string;
  title: string;
  detail: string;
}

export interface AvailabilityItem {
  label: string;
  value: string;
  detail: string;
}

export interface PastWorkItem {
  name: string;
  tag: string;
  url: string;
  displayUrl: string;
  summary: string;
}

export interface BioHighlight {
  value: string;
  label: string;
}

export interface CandidateProfile {
  name: string;
  roleTitle: string;
  preparedFor: string;
  researchDate: string;
  portfolioUrl: string;
  cvUrl: string;
  /** Direct Cal.com or Calendly 15-min link, e.g. "https://cal.com/your-handle/15min" */
  bookingUrl: string;
  /** Direct email */
  email: string;
  /** X/Twitter URL */
  xUrl: string;
  /** GitHub URL */
  githubUrl: string;
  /** LinkedIn URL */
  linkedinUrl: string;
  /** Three short proof points tied directly to the Founding GTM Engineer role */
  proofPoints: [ProofPoint, ProofPoint, ProofPoint];
  /** Direct role ask & working cadence */
  callAsk: {
    badge: string;
    headline: string;
    body: string;
    availability: AvailabilityItem[];
  };
  /** Unprompted GTM / research work samples */
  otherWorks: PastWorkItem[];
  /** Concise bio & quantified track record */
  aboutBrief: {
    headline: string;
    summary: string;
    highlights: BioHighlight[];
  };
  senderNote: string;
}

export const candidateProfile: CandidateProfile = {
  name: 'Alex Job A',
  roleTitle: 'Applicant, Founding GTM Engineer',
  preparedFor: 'Manav Modi & Meet Modi',
  researchDate: 'Dec 10, 2026',
  portfolioUrl: 'https://alexjobbrighten.vercel.app',
  cvUrl: 'https://alexjobbrighten.vercel.app/cv',
  bookingUrl: '',
  email: 'alexjoba.dev@gmail.com',
  xUrl: 'https://x.com/alex_brighten',
  githubUrl: 'https://github.com/AlexBrighten',
  linkedinUrl: 'https://linkedin.com/in/alexjob3606',
  proofPoints: [
    {
      label: '01 · GEO + Search Measurement',
      title: '60-cell AI visibility audit before proposing content',
      detail:
        'Captured 60 live responses across ChatGPT, Claude, Perplexity, Gemini, Google AI Mode, and Grok (27/60 mentions; 1/10 on ChatGPT) and drafted an updated Twilio + Agent Connect comparison.',
    },
    {
      label: '02 · Technical Outbound Pipeline',
      title: 'Working signal scanner across GitHub, Ashby, and YC',
      detail:
        'Built a zero-dependency script pulling 48 live public buying triggers (GitHub Twilio/Telnyx repos, Voice AI job posts, YC hiring tags) and hand-verified 10 company-level pitches.',
    },
    {
      label: '03 · Outside-In Strategy & Speed',
      title: 'Source-linked hypotheses ready to pressure-test',
      detail:
        'Reconciled Dec 9 TechCrunch reporting, Dec 10 founder seed post, and live llms.txt/pricing pages into 6 testable experiments with explicit win/kill thresholds.',
    },
  ],
  callAsk: {
    badge: '15-Minute Call · Applicant, Founding GTM Engineer',
    headline: "Can we take 15 minutes to discuss the GTM role?",
    body: "I'm applying for the Founding GTM Engineer role at AgentPhone. I built this audit, outbound script, and 30-day test plan upfront so you can evaluate real output before we talk.",
    availability: [
      {
        label: 'Start timing',
        value: 'Ready to start instantly',
        detail: 'Available immediately remote with zero onboarding lag.',
      },
      {
        label: 'Daily rhythm',
        value: '2 standups/day + Looms',
        detail: 'Two regular daily sync calls plus async Loom video walkthroughs.',
      },
      {
        label: 'Visa bridge',
        value: 'Remote until visa is sorted',
        detail: 'Steady remote execution until visa sponsorship is finalized.',
      },
    ],
  },
  otherWorks: [
    {
      name: 'Replicas',
      tag: 'Founding Growth',
      url: 'https://replicas-alex.vercel.app/',
      displayUrl: 'replicas-alex.vercel.app',
      summary: 'AI search audit (7/30 queries), Jules migration playbook, and channel distribution notes.',
    },
    {
      name: 'Stoa',
      tag: 'GTM & Market Brief',
      url: 'https://alexjobbrighten.vercel.app/stoa',
      displayUrl: 'alexjobbrighten.vercel.app/stoa',
      summary: 'Secondary GPU compute pricing intelligence and a 90-day plan for 50–100 participants.',
    },
    {
      name: 'Latted (YC W24)',
      tag: 'Prospect Outbound',
      url: 'https://alexjobbrighten.vercel.app/latted',
      displayUrl: 'alexjobbrighten.vercel.app/latted',
      summary: 'Prospect breakdown and Day 1–30 outbound execution plan targeting consumer brands.',
    },
    {
      name: 'Wefunder',
      tag: 'Founder Scouting',
      url: 'https://alexjobbrighten.vercel.app/wefunder',
      displayUrl: 'alexjobbrighten.vercel.app/wefunder',
      summary: 'Capital-need scouting memo: four picks, twelve cuts, and three companies on watch.',
    },
    {
      name: 'Klaimee',
      tag: 'Pipeline & Compare Page',
      url: 'https://klaimee-alex.vercel.app/',
      displayUrl: 'klaimee-alex.vercel.app',
      summary: 'Starter GTM pipeline plus AI liability vs. Tech E&O comparison and use-case drafts.',
    },
  ],
  aboutBrief: {
    headline: 'Alex Job A. — Builder who prototypes GTM in code',
    summary:
      "BCA Computer Science (SRMIST '26). Instead of slide decks, I build the scripts, audits, outbound lists, and AI/dev tools myself — shipping an executive AI agent (43 FastMCP tools), developer CLI tooling (170+ ★), Hackhive (100+ builders), and campus-scale events (3,000+ attendees).",
    highlights: [
      { value: '43 Tools', label: 'FastMCP AI Agent' },
      { value: '170+ ★', label: 'Dev CLI Tooling' },
      { value: '100+ Builders', label: 'Hackhive 0-to-1' },
      { value: '3,000+ / 3', label: 'Symposium / Sponsors' },
    ],
  },
  senderNote:
    'Built unprompted after your Dec 9 seed announcement to save time before a 15-minute conversation.',
};
