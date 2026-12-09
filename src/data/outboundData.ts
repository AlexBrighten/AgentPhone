export type OutboundSignalType = 'github_repo' | 'job_post' | 'yc_directory';
export type OutboundConfidence = 'verified' | 'likely';

export interface OutboundSignalRow {
  id: string;
  company: string;
  segment: string;
  signalType: OutboundSignalType;
  sourceLabel: string;
  sourceUrl: string;
  oneLineSignal: string;
  confidence: OutboundConfidence;
  twoLinePitch: [string, string];
  verifiedNote: string;
  capturedDate: string;
}

export const outboundMeta = {
  capturedDate: 'Dec 10, 2026 (my own live scan)',
  rawScanCount: 48,
  rawBreakdown: '6 open Ashby Voice AI job posts · 8 GitHub org repos · 34 YC Directory hiring voice/phone teams',
  shortlistedCount: 10,
  scriptPath: 'scripts/signal_scanner.mjs',
  runCommand: 'node scripts/signal_scanner.mjs',
  scopeRule:
    'Public company-level buying triggers only. Full 48-row raw export and individual contact enrichment are intentionally kept off this public page for the 15-minute call.',
};

export const signalDefinitions: {
  type: OutboundSignalType;
  label: string;
  endpoint: string;
  howItWorks: string;
}[] = [
  {
    type: 'github_repo',
    label: 'Public GitHub Orgs',
    endpoint: 'api.github.com/search/repositories + /readme',
    howItWorks:
      'Queries non-fork organization repos integrating Twilio, Telnyx, SIP, or Linq alongside voice/agent/MCP keywords, then inspects README text to exclude curated awesome-lists.',
  },
  {
    type: 'job_post',
    label: 'Open Voice AI Jobs',
    endpoint: 'api.ashbyhq.com/posting-api/job-board/{slug}',
    howItWorks:
      'Scans public Ashby job boards of AI voice and vertical AI teams, scoring engineering, PM, and GTM postings that explicitly name Twilio, Telnyx, LiveKit, SIP, or telephony reliability.',
  },
  {
    type: 'yc_directory',
    label: 'YC Directory Tags',
    endpoint: 'yc-oss.github.io/api/companies/all.json',
    howItWorks:
      'Filters active YC companies (W23–F26) marked isHiring=true whose descriptions target phone calls, voice AI, or AI receptionists, excluding direct telephony competitors.',
  },
];

export const verifiedOutboundRows: OutboundSignalRow[] = [
  {
    id: 'getstream-agents',
    company: 'Stream (GetStream/Agents)',
    segment: 'Agent SDK · Ecosystem',
    signalType: 'github_repo',
    sourceLabel: 'github.com/GetStream/Agents',
    sourceUrl: 'https://github.com/GetStream/Agents',
    oneLineSignal:
      'Public repo README (★8,236) splits messaging channels across SMS (Telnyx) and iMessage (Linq).',
    confidence: 'verified',
    twoLinePitch: [
      'Saw GetStream/Agents wires Telnyx for SMS and Linq for iMessage as two separate providers.',
      'AgentPhone gives your SDK one agent.message webhook covering SMS, iMessage, RCS, WhatsApp, and voice—happy to open a unified connector PR.',
    ],
    verifiedNote: 'README inspected Dec 10, 2026: explicitly lists "SMS (Telnyx), iMessage (Linq)".',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'patter-sdk',
    company: 'Patter (PatterAI/Patter)',
    segment: 'Voice AI SDK · Ecosystem',
    signalType: 'github_repo',
    sourceLabel: 'github.com/PatterAI/Patter',
    sourceUrl: 'https://github.com/PatterAI/Patter',
    oneLineSignal:
      'MIT Python & TypeScript voice-AI SDK (★1,096) bundling Twilio, Telnyx, and Plivo with no AgentPhone adapter yet.',
    confidence: 'verified',
    twoLinePitch: [
      'Noticed Patter ships Twilio, Telnyx, and Plivo adapters in Python/TS for builders owning their voice stack.',
      'AgentPhone handles 48h 10DLC approvals, sub-accounts, and SIP trunking (0.374¢/min in)—worth a lightweight AgentPhone provider PR?',
    ],
    verifiedNote: 'Repo metadata & homepage (getpatter.com) verified Dec 10, 2026.',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'cloudflare-agents',
    company: 'Cloudflare (cloudflare/agents)',
    segment: 'Agent Runtime · Ecosystem',
    signalType: 'github_repo',
    sourceLabel: 'github.com/cloudflare/agents',
    sourceUrl: 'https://github.com/cloudflare/agents',
    oneLineSignal:
      'Official Agents SDK repo (★6,255) maintains dedicated examples/voice-agent and examples/telnyx-voice-agent templates.',
    confidence: 'verified',
    twoLinePitch: [
      'Saw cloudflare/agents ships a reference telnyx-voice-agent example for Workers AI developers.',
      'Happy to contribute an AgentPhone + Workers AI example adding instant US/CA/UK numbers, iMessage, and handled 10DLC.',
    ],
    verifiedNote: 'README inspected Dec 10, 2026: cites examples/voice-agent (Telnyx) and examples/telnyx-voice-agent.',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'pipecat-daily',
    company: 'Daily / Pipecat',
    segment: 'Voice AI Framework · Ecosystem',
    signalType: 'github_repo',
    sourceLabel: 'github.com/pipecat-ai/pipecat',
    sourceUrl: 'https://github.com/pipecat-ai/pipecat',
    oneLineSignal:
      'Open-source voice agent framework (★17,691) documents Twilio, Telnyx, Plivo, and SIP phone transports in its README.',
    confidence: 'verified',
    twoLinePitch: [
      'Pipecat builders already pick between Twilio, Telnyx, and Plivo transports for PSTN calling.',
      'AgentPhone adds SIP trunking (0.374¢/min in, 1.98¢/min out) plus SMS/iMessage handoff on the same number—happy to submit an agentphone-chatbot example.',
    ],
    verifiedNote: 'README inspected Dec 10, 2026: links pipecat-examples for twilio-chatbot, telnyx-chatbot, and SIP.',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'owner-voice-ai',
    company: 'Owner.com',
    segment: 'Vertical AI (Restaurants)',
    signalType: 'job_post',
    sourceLabel: 'jobs.ashbyhq.com/owner',
    sourceUrl: 'https://jobs.ashbyhq.com/owner/5111e550-3249-4505-b545-a6ce47b38133',
    oneLineSignal:
      'Open "Engineering Manager - Voice AI" posting specifies LiveKit + streaming STT/LLM/TTS + telephony failure recovery on restaurant calls.',
    confidence: 'verified',
    twoLinePitch: [
      'Saw Owner.com hiring an Engineering Manager for Voice AI focused on LiveKit and telephony recovery across independent restaurants.',
      'AgentPhone handles per-restaurant sub-accounts, local US/CA provisioning, and SIP routing into LiveKit—happy to share a sandbox key.',
    ],
    verifiedNote: 'Ashby posting inspected Dec 10, 2026: explicitly cites LiveKit, telephony, and restaurant pickup call pipelines.',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'simple-ai',
    company: 'Simple AI (YC S24)',
    segment: 'Voice AI · Enterprise Sales',
    signalType: 'job_post',
    sourceLabel: 'jobs.ashbyhq.com/simple-ai',
    sourceUrl: 'https://jobs.ashbyhq.com/simple-ai/1dbaca6f-92cd-4ad9-ac3f-8fe6dce7e20c',
    oneLineSignal:
      'Open "Infrastructure Engineer" posting cites SIP and Voice AI alongside Deployment Strategist roles onboarding enterprise accounts.',
    confidence: 'verified',
    twoLinePitch: [
      'Noticed Simple AI scaling SIP voice infrastructure while hiring Deployment Strategists for enterprise rollouts.',
      'AgentPhone gives each enterprise client isolated numbers, sub-accounts, and ~48h 10DLC approvals under one API—worth a 15-minute benchmark?',
    ],
    verifiedNote: 'Ashby board & YC S24 listing verified Dec 10, 2026 ($14M raised; SIP + Voice AI in JD).',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'salient-voice',
    company: 'Salient (YC)',
    segment: 'Vertical AI (Auto Lending)',
    signalType: 'job_post',
    sourceLabel: 'jobs.ashbyhq.com/salient',
    sourceUrl: 'https://jobs.ashbyhq.com/salient/97f492e7-959c-439e-8271-3101ecadd972',
    oneLineSignal:
      'Open "Lead Product Manager, Voice AI" posting cites telephony compliance across regulated consumer finance calls.',
    confidence: 'verified',
    twoLinePitch: [
      'Saw Salient hiring a Lead PM for Voice AI across regulated lending workflows where carrier trust and compliance bottlenecks hurt answer rates.',
      'AgentPhone handles direct carrier registrations, 10DLC/toll-free compliance, and verified per-lender sub-accounts—happy to share architecture notes.',
    ],
    verifiedNote: 'Ashby JD inspected Dec 10, 2026: cites $75M Series A, millions of calls/transactions, and telephony compliance.',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'veritus-ai',
    company: 'Veritus (YC S25)',
    segment: 'Vertical AI (Consumer Lending)',
    signalType: 'job_post',
    sourceLabel: 'jobs.ashbyhq.com/veritus',
    sourceUrl: 'https://jobs.ashbyhq.com/veritus/d891044d-2a3e-4d9c-9106-4ea963fbf3b5',
    oneLineSignal:
      'Open "Voice AI QA Analyst" role for borrower communication agents (telephony vendor not named in posting).',
    confidence: 'likely',
    twoLinePitch: [
      'Saw Veritus hiring Voice AI QA for borrower communication across loan origination and servicing.',
      'If your team needs dedicated US numbers, SMS/iMessage follow-up on missed calls, and managed 10DLC per lender, happy to set up a $5 sandbox.',
    ],
    verifiedNote: 'Ashby JD verified Dec 10, 2026: confirms Voice AI borrower comms; tagged "likely" because carrier stack is undisclosed.',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'speko-yc',
    company: 'Speko (YC S26)',
    segment: 'AI Phone Agents (Recruiting/Intake)',
    signalType: 'yc_directory',
    sourceLabel: 'ycombinator.com/companies/speko',
    sourceUrl: 'https://www.ycombinator.com/companies/speko',
    oneLineSignal:
      'YC S26 (hiring=true) — "AI Phone Agents for Business Calls" targeting interviews, candidate screens, and intake.',
    confidence: 'verified',
    twoLinePitch: [
      'Saw Speko launching candidate-screening and intake phone agents out of YC S26.',
      'When customers need dedicated local numbers, SMS follow-ups, and isolated 10DLC per employer without carrier tickets, AgentPhone sub-accounts cut setup to ~48h.',
    ],
    verifiedNote: 'YC OSS Directory + speko.com verified Dec 10, 2026 (English-first US business call workflows).',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
  {
    id: 'shortloop-yc',
    company: 'ShortLoop (YC W23)',
    segment: 'Vertical AI (Auto Dealerships)',
    signalType: 'yc_directory',
    sourceLabel: 'ycombinator.com/companies/shortloop',
    sourceUrl: 'https://www.ycombinator.com/companies/shortloop',
    oneLineSignal:
      'YC W23 (hiring=true) — "Phone AI that Captures Every Dealership Revenue Opportunity" (inbound + outbound campaigns).',
    confidence: 'verified',
    twoLinePitch: [
      'Saw ShortLoop running 24/7 missed-call recovery and outbound campaigns for car dealerships.',
      'AgentPhone pairs SIP trunking (0.374¢/min in) with per-rooftop sub-accounts and blue-bubble iMessage + SMS fallback—worth testing on one dealership?',
    ],
    verifiedNote: 'YC OSS Directory + shortloop.dev verified Dec 10, 2026 (Service AI, Sales AI, Outbound AI for dealerships).',
    capturedDate: 'Dec 10, 2026 (my own capture)',
  },
];
