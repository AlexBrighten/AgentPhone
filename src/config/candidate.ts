/**
 * Personalize these fields before deploying and sharing with Manav & Meet.
 * Leave bookingUrl, email, or socials empty if you only want the direct
 * "Copy 15-min call note" + agenda selector workflow, or populate them to
 * wire up instant Cal.com / Calendly / email / X / GitHub buttons.
 */
export interface CandidateProfile {
  name: string;
  roleTitle: string;
  preparedFor: string;
  researchDate: string;
  /** Direct Cal.com or Calendly 15-min link, e.g. "https://cal.com/your-handle/15min" */
  bookingUrl: string;
  /** Optional direct email, e.g. "you@domain.com" */
  email: string;
  /** Optional X/Twitter handle or URL, e.g. "https://x.com/yourhandle" */
  xUrl: string;
  /** Optional GitHub URL, e.g. "https://github.com/yourhandle" */
  githubUrl: string;
  /** Optional LinkedIn URL */
  linkedinUrl: string;
  /** Short 1-line note shown in the final CTA card */
  senderNote: string;
}

export const candidateProfile: CandidateProfile = {
  name: 'Founding GTM Engineer Candidate',
  roleTitle: 'Founding GTM Engineer Brief',
  preparedFor: 'Manav Modi & Meet Modi',
  researchDate: 'Dec 8, 2026',
  bookingUrl: '',
  email: '',
  xUrl: '',
  githubUrl: '',
  linkedinUrl: '',
  senderNote:
    'Built as an unprompted outside-in teardown to respect your time before a 15-minute conversation.',
};
