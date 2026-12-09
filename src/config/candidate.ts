/**
 * Personalize these fields before deploying and sharing with Manav & Meet.
 * Leave bookingUrl, email, or socials empty if you only want the direct
 * "15-min call agenda" + "Copy agenda" workflow, or populate them to
 * wire up instant Cal.com / Calendly / email / X / GitHub / LinkedIn links.
 *
 * Ground rule: No personal location, relocation, or availability claims are included
 * unless you choose to add them here.
 */
export interface ProofPoint {
  label: string;
  title: string;
  detail: string;
}

export interface CandidateProfile {
  name: string;
  roleTitle: string;
  preparedFor: string;
  researchDate: string;
  /** Direct Cal.com or Calendly 15-min link, e.g. "https://cal.com/your-handle/15min" */
  bookingUrl: string;
  /** Optional direct email, e.g. "you@domain.com" */
  email: string;
  /** Optional X/Twitter URL, e.g. "https://x.com/yourhandle" */
  xUrl: string;
  /** Optional GitHub URL, e.g. "https://github.com/yourhandle" */
  githubUrl: string;
  /** Optional LinkedIn URL */
  linkedinUrl: string;
  /** Three short proof points tied directly to the Founding GTM Engineer role */
  proofPoints: [ProofPoint, ProofPoint, ProofPoint];
  /** Short 1-line note shown in the 15-minute call section */
  senderNote: string;
}

export const candidateProfile: CandidateProfile = {
  name: 'Founding GTM Engineer Candidate',
  roleTitle: 'Founding GTM Engineer',
  preparedFor: 'Manav Modi & Meet Modi',
  researchDate: 'Dec 10, 2026',
  bookingUrl: '',
  email: '',
  xUrl: '',
  githubUrl: '',
  linkedinUrl: '',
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
  senderNote:
    'Built unprompted after your Dec 9 seed announcement to save time before a 15-minute conversation.',
};
