export interface SourceLink {
  label: string;
  url: string;
}

export interface TractionMetric {
  value: string;
  label: string;
  detail: string;
  source: SourceLink;
}

export interface DifferentiatorItem {
  title: string;
  detail: string;
  source?: SourceLink;
  badge?: string;
}

export interface CompetitorRow {
  id: string;
  who: string;
  highlight?: boolean;
  whatTheySell: string;
  pricingSignal: string;
  pricingSources?: SourceLink[];
  howTheyAcquire: string;
  acquisitionSources?: SourceLink[];
}

export interface IcpSlice {
  id: string;
  tier: 'Primary ICP' | 'Feeder' | 'High-ACV Test';
  code: string;
  segment: string;
  alignmentNote: string;
  examples: string;
  buyingTrigger: string;
  howTheyDiscover: string;
  buyMotion: string;
}

export interface FunnelStage {
  id: string;
  step: number;
  label: string;
  shortLabel: string;
  bottleneckTitle: string;
  hypothesis: string;
  isInference?: boolean;
  relatedHypotheses: string[];
}

export type HypothesisCategory = 'all' | 'activation' | 'distribution' | 'outbound';

export interface GrowthHypothesis {
  id: string;
  code: string;
  title: string;
  category: Exclude<HypothesisCategory, 'all'>;
  priorityRank: number;
  parallelTrack?: boolean;
  timeframe: string;
  hypothesis: string;
  whyIBelieveIt: string;
  sources: SourceLink[];
  experimentSteps: string[];
  successMetric: string;
  effort: string;
  risk: string;
}

export interface PriorityRow {
  priority: number;
  code: string;
  experiment: string;
  impact: 'High' | 'Medium' | 'Low';
  confidence: 'High' | 'Medium' | 'Low';
  ease: 'High' | 'Medium' | 'Low';
  notes: string;
}

export interface SharpQuestion {
  id: string;
  question: string;
  whyItMatters: string;
}

export const epistemicBanner = {
  lead: "I've studied your business, identified where growth could come from, and have a few hypotheses I'd like to discuss with you.",
  context:
    'Outside-in GTM playbook updated with your Dec 9 TechCrunch $4.5M seed coverage and Dec 10 founder post. Every public number cites its source; inferences and untested hypotheses are explicitly tagged.',
  disclaimer:
    'Outside-in research from TechCrunch, SiliconANGLE, Dealroom, agentphone.ai (pricing, blog, vs/twilio, llms.txt), YC, GitHub, and X as of Dec 10, 2026. Not based on internal funnel analytics or customer interviews.',
};

export const businessOverview = {
  company: 'AgentPhone',
  legalEntity: 'Relay Innovations, Inc.',
  batch: 'YC Spring 2026 (P26)',
  hq: 'San Francisco, CA (moved from NY per Dec 10 seed post)',
  teamSize: 'Team of 2 · Hiring first engineers',
  launched: 'April 2026',
  investors:
    'Y Combinator, Robinhood Ventures, Swift Ventures, Pioneer Fund, Rebel Fund, plus angels (incl. Paul Copplestone, Ivan Burazin)',
  roadmapNote:
    'Handles carrier registrations and compliance directly today (~48h approvals); expanding countries beyond US/CA/UK and targeting carrier status in 2027.',
  founders: [
    { name: 'Manav Modi', role: 'CEO' },
    { name: 'Meet Modi', role: 'CTO' },
  ],
  summary:
    'Telephony infrastructure built for AI agents: one API and unified webhook (agent.message) to provision US, Canadian, and UK phone numbers for voice calls, SMS, RCS, iMessage, WhatsApp, and SIP trunking, with carrier compliance handled directly.',
  roleFraming:
    'Founding GTM Engineer posting frames the ICPs as voice AI companies, vertical AI businesses, and AI-assistant builders, with founders closing deals and this role building top-of-funnel demand and technical growth systems.',
  links: [
    { label: 'agentphone.ai', url: 'https://agentphone.ai/' },
    { label: 'agentphone.ai/blog/seed-round', url: 'https://agentphone.ai/blog/seed-round' },
    {
      label: 'TechCrunch ($4.5M Seed)',
      url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
    },
    {
      label: 'SiliconANGLE',
      url: 'https://siliconangle.com/2026/12/09/startup-agentphone-raises-4-5m-to-fix-up-ai-agents-with-their-own-phone-numbers/',
    },
    { label: 'Pricing', url: 'https://agentphone.ai/pricing' },
    { label: 'llms.txt', url: 'https://agentphone.ai/llms.txt' },
    { label: 'YC Company Page', url: 'https://www.ycombinator.com/companies/agentphone' },
    { label: 'GitHub', url: 'https://github.com/AgentPhone-AI' },
  ] satisfies SourceLink[],
  wedgeInference:
    'AgentPhone sits between raw carriers (Twilio + Twilio Agent Connect, Telnyx — where teams wire separate webhooks and Trust Hub compliance themselves) and full voice-agent runtimes (Vapi, Retell, Bland — where you adopt their agent runtime). With ~48h direct compliance, isolated sub-accounts, SIP trunking, and iMessage, the wedge is "one verified multi-channel phone identity that belongs to the agent."',
};

export const seedTractionMetrics: TractionMetric[] = [
  {
    value: '$4.5M Seed',
    label: 'Announced Dec 9–10, 2026',
    detail: 'YC, Robinhood Ventures, Swift Ventures, Pioneer Fund, Rebel Fund & angels',
    source: {
      label: 'TechCrunch (Dec 9)',
      url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
    },
  },
  {
    value: '7,500 (~25% paid)',
    label: 'Customers since April 2026',
    detail: 'From hobbyists to a public real estate company & large HR platform (~1,875 paid implied)',
    source: {
      label: 'TechCrunch + Seed Post',
      url: 'https://agentphone.ai/blog/seed-round',
    },
  },
  {
    value: '50M+ / 30d',
    label: 'Calls & texts (1M+ / day TC)',
    detail: '50M+ calls and texts in the last 30 days across US, Canada, and UK',
    source: {
      label: 'AgentPhone Seed Post (Dec 10)',
      url: 'https://agentphone.ai/blog/seed-round',
    },
  },
  {
    value: '≥2× / mo (6 mos)',
    label: '7-figure ARR trajectory',
    detail: 'Team of 2 · ~48h carrier approval · targeting carrier status in 2027',
    source: {
      label: 'TechCrunch + Seed Post',
      url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
    },
  },
];

export const seedSources: SourceLink[] = [
  {
    label: 'TechCrunch (Dec 9)',
    url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
  },
  {
    label: 'AgentPhone Seed Post (Dec 10)',
    url: 'https://agentphone.ai/blog/seed-round',
  },
  {
    label: 'SiliconANGLE (Dec 9)',
    url: 'https://siliconangle.com/2026/12/09/startup-agentphone-raises-4-5m-to-fix-up-ai-agents-with-their-own-phone-numbers/',
  },
  {
    label: 'Dealroom',
    url: 'https://dealroom.co/news/180435-agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
  },
];

export const differentiators: DifferentiatorItem[] = [
  {
    title: 'Agent-first identity & unified agent.message webhook',
    detail:
      'Conversation threading across voice transcripts, SMS, MMS, iMessage, RCS, and WhatsApp on one HMAC-signed webhook, plus self-signup (/v0/agent/sign-up).',
    source: { label: 'llms.txt', url: 'https://agentphone.ai/llms.txt' },
  },
  {
    title: 'Hosted MCP + stdio package (28 tools)',
    detail:
      'Hosted OAuth/API-key endpoint at mcp.agentphone.ai plus npx agentphone-mcp (134 GitHub stars, updated Dec 9).',
    source: { label: 'agentphone-mcp GitHub', url: 'https://github.com/AgentPhone-AI/agentphone-mcp' },
    badge: '28 tools · 134★',
  },
  {
    title: 'Direct compliance (~48h) & isolated sub-accounts',
    detail:
      'AgentPhone handles 10DLC/toll-free approvals (~48h, $25 once sole prop/standard) and per-customer sub-account isolation.',
    source: { label: 'vs/twilio', url: 'https://agentphone.ai/vs/twilio' },
  },
  {
    title: 'SIP trunking alongside hosted/webhook voice',
    detail:
      'Point AgentPhone numbers to LiveKit, Retell, Vapi, or ElevenLabs over SIP at 0.374¢/min inbound and 1.98¢/min outbound.',
    source: { label: 'Pricing', url: 'https://agentphone.ai/pricing' },
  },
  {
    title: 'Dedicated iMessage with SMS fallback',
    detail:
      '$150/mo inbound or $250/mo dedicated send+receive line, falling back to SMS for Android from the same number identity.',
    source: { label: 'iMessage API Blog', url: 'https://agentphone.ai/blog/imessage-api' },
  },
  {
    title: 'SOC 2 Type I, SDKs & Claude Code / OpenAI distribution',
    detail:
      'Footer states AICPA SOC 2 Type I; Python/TS/Go SDKs, CrewAI, OpenAI Agents adapters, Chat SDK adapter, and OpenAI plugin directory.',
    source: { label: 'AgentPhone-AI GitHub', url: 'https://github.com/AgentPhone-AI' },
  },
];

export const competitorMap: CompetitorRow[] = [
  {
    id: 'agentphone',
    who: 'AgentPhone',
    highlight: true,
    whatTheySell:
      'Agent-native US/CA/UK numbers, voice (hosted/webhook/SIP), SMS, iMessage, RCS (beta), WhatsApp (beta), MCP, sub-accounts, ~48h compliance',
    pricingSignal: '$3/number; $0.13–$0.22/min voice; SIP 0.374¢ in / 1.98¢ out; iMessage $150–$250/line',
    pricingSources: [{ label: 'pricing', url: 'https://agentphone.ai/pricing' }],
    howTheyAcquire:
      '$4.5M seed press (7.5k customers, ~25% paid, 50M+ calls/texts in 30d), YC, MCP registry (6/6 GEO), /compare hub, X',
    acquisitionSources: [
      { label: 'Seed Post', url: 'https://agentphone.ai/blog/seed-round' },
      {
        label: 'TechCrunch',
        url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
      },
    ],
  },
  {
    id: 'carriers',
    who: 'Twilio (+ Agent Connect) / Telnyx / Plivo',
    whatTheySell:
      'Carrier primitives plus Twilio Agent Connect (open-source Python/TS middleware) and ConversationRelay',
    pricingSignal:
      'Twilio ~$1.15/num, $0.0083/SMS, $0.07/min ConversationRelay; Telnyx ~$1/num; Plivo ~$0.50/num',
    pricingSources: [
      { label: 'vs/twilio', url: 'https://agentphone.ai/vs/twilio' },
      { label: 'Telnyx', url: 'https://telnyx.com/pricing/numbers' },
      { label: 'Twilio', url: 'https://www.twilio.com/en-us/voice/pricing/us' },
    ],
    howTheyAcquire:
      'Dominant SEO & GEO (Twilio named in 40/60 AI captures, Telnyx 39/60); default embed in Vapi, Retell, Pipecat, Patter',
  },
  {
    id: 'voice-platforms',
    who: 'Vapi / Retell AI / Bland AI',
    whatTheySell: 'Full voice-agent platforms (STT/LLM/TTS orchestration), often bundling phone numbers',
    pricingSignal: 'Headline ~$0.05–$0.14/min depending on stack; Bland $19.99/mo Agent Phone Plan',
    pricingSources: [
      { label: 'Compare Hub', url: 'https://agentphone.ai/compare' },
      { label: 'Vapi vs AgentPhone', url: 'https://agentphone.ai/vs/vapi' },
    ],
    howTheyAcquire: 'Comparison SEO (Bland dominates SERPs), Discord, YC, open-source/ecosystem content',
  },
  {
    id: 'agent-peers',
    who: 'Agent-native peers (Dial, AgentCall, Saperly, AgentLine)',
    whatTheySell: 'Agent phone numbers, OTP/SMS tooling, and MCP servers',
    pricingSignal: 'Roughly $2–$5/number/mo class; Dial cited in 20/60 GEO captures',
    pricingSources: [
      { label: 'Best APIs roundup', url: 'https://agentphone.ai/blog/best-phone-number-apis-for-ai-agents' },
    ],
    howTheyAcquire: 'Competing directly on "phone number for AI agent" tutorials, Cursor/Claude MCP SEO, and awesome lists',
  },
  {
    id: 'imessage-apis',
    who: 'Sendblue / Linq / Blooio / LoopMessage',
    whatTheySell: 'iMessage-first APIs (Linq & Sendblue appeared in 6/6 tools on GEO iMessage prompt Q8)',
    pricingSignal: 'Sendblue $100/line AI Agent plan (no voice); Linq custom flat monthly',
    pricingSources: [{ label: 'Sendblue', url: 'https://www.sendblue.com/pricing' }],
    howTheyAcquire: '"iMessage API" SEO, CRM/SDK connectors (e.g. GetStream/Agents ships Linq), MCP',
  },
];

export const discoveryInsight = {
  observed:
    'Live GEO captures (60 responses, Dec 8–10) show strong MCP recall (6/6 on Q6) and API roundups (5/6 on Q2), but 1/10 on ChatGPT and 0/6 on Q10 ("voice AI startup infra") despite /compare pages published Nov 18.',
};

export const icpSectionIntro =
  'The role posting names voice AI companies, vertical AI businesses, and AI-assistant builders (Primary B/C). Coding/MCP developers (Feeder A) and iMessage lines (Test D) remain secondary motions — one feeds top-of-funnel adoption, the other tests high-ACV messaging.';

export const icpSlices: IcpSlice[] = [
  {
    id: 'icp-primary',
    tier: 'Primary ICP',
    code: 'PRIMARY · B/C',
    segment: 'Voice AI, vertical AI & AI-assistant platforms',
    alignmentNote: 'Matches role posting + seed post logos',
    examples:
      'Vertical AI in recruiting/intake (e.g., Speko), dealerships (ShortLoop), healthcare, real estate, and HR platforms (seed post names a public real estate co. and large HR platform).',
    buyingTrigger:
      'Hitting Twilio 10DLC rejection delays across end-customer accounts, or needing SIP trunking + unified SMS/iMessage follow-up alongside LiveKit/Retell/custom voice.',
    howTheyDiscover:
      'Signal-based outbound (Ashby Voice AI jobs, YC directory, GitHub Twilio/Telnyx deps), platform partnerships, and "Twilio alternative / Agent Connect" comparisons.',
    buyMotion:
      'Sales-assisted or fast self-serve -> sub-account rollout. Highest ACV via per-customer sub-accounts and committed minutes.',
  },
  {
    id: 'icp-feeder',
    tier: 'Feeder',
    code: 'FEEDER · A',
    segment: 'Coding & MCP agent developers',
    alignmentNote: 'Top-of-funnel distribution feeder',
    examples:
      'Builders connecting Cursor, Claude Code, Codex, or ChatGPT to mcp.agentphone.ai or npx agentphone-mcp (134★).',
    buyingTrigger:
      'Wanting an agent to sign itself up via prompt (/v0/agent/sign-up) and place a call or text in under 10 minutes with $5 free credit.',
    howTheyDiscover: 'GEO MCP prompts (6/6 tools), Claude marketplace connector, GitHub, npm.',
    buyMotion:
      'Self-serve ($3/no. + usage). Low solo ACV; drives word-of-mouth and internal champions at Primary B/C startups.',
  },
  {
    id: 'icp-test',
    tier: 'High-ACV Test',
    code: 'TEST · D',
    segment: 'iMessage-heavy consumer & sales assistants',
    alignmentNote: 'Narrow high-ticket test',
    examples:
      'Consumer concierge and outbound follow-up agents where blue-bubble delivery + read receipts move reply rates.',
    buyingTrigger:
      'SMS reply ceilings, or multi-provider split (e.g., running Telnyx for SMS and Linq separately for iMessage).',
    howTheyDiscover: 'GEO & SEO around "iMessage API for AI agents" (3/6 GEO on Q8; 0/5 search snippets).',
    buyMotion:
      '$150 inbound / $250 dedicated monthly line. Cleanest high-ARPU flat SKU, kept focused rather than diluting Primary B/C.',
  },
];

export const funnelMotionNote =
  'Public Dec 9 TechCrunch reporting shows 7,500 customers with ~25% paying (~1,875 paid, ~5,625 unpaid). That ~25% conversion rate is already healthy for developer PLG — the priority is protecting it as post-seed press drives new traffic while lifting the remaining bottlenecks below.';

export const funnelStages: FunnelStage[] = [
  {
    id: 'awareness',
    step: 1,
    label: 'Awareness',
    shortLabel: 'Awareness',
    bottleneckTitle: 'ChatGPT (1/10) & search snippet (0/10) blind spots',
    hypothesis:
      'Dec 8–10 captures show strong MCP recall (6/6), yet ChatGPT missed AgentPhone on 9 of 10 prompts and Grok web search returned 0/10 own-domain snippets. Primary B/C teams are also missed unless reached via signal outbound and framework partnerships.',
    isInference: true,
    relatedHypotheses: ['H1', 'H4', 'H5'],
  },
  {
    id: 'signup',
    step: 2,
    label: 'Signup ($5 credit)',
    shortLabel: 'Signup',
    bottleneckTitle: 'Protecting conversion during post-seed press spike',
    hypothesis:
      'With $5 free credit and two voice modes (hosted vs. webhook) plus agent self-signup (/v0/agent/sign-up), post-seed press visitors can stall if the 60-second hosted path vs. bring-your-own-webhook/SIP choice is unclear.',
    isInference: true,
    relatedHypotheses: ['H6', 'H2'],
  },
  {
    id: 'provisioned',
    step: 3,
    label: 'Number provisioned',
    shortLabel: 'Provision',
    bottleneckTitle: '48h 10DLC approval expectations vs. instant voice',
    hypothesis:
      'Numbers provision in seconds and carrier approvals take ~48 hours (per Dec 10 seed post). Clearly separating instant inbound/voice testing from the 48h outbound 10DLC checklist prevents early churn.',
    isInference: true,
    relatedHypotheses: ['H6', 'H4'],
  },
  {
    id: 'first-send',
    step: 4,
    label: 'First call or text',
    shortLabel: 'First Call/SMS',
    bottleneckTitle: 'Time-to-wow-call across the ~75% unpaid cohort',
    hypothesis:
      '~25% of 7,500 customers already pay (~1,875 accounts). Helping the remaining ~75% reach their first live call/SMS before $5 credit exhaustion — or routing platforms directly to sub-accounts — protects and raises conversion.',
    isInference: true,
    relatedHypotheses: ['H6', 'H2'],
  },
  {
    id: 'paid',
    step: 5,
    label: 'Paid usage (~25%)',
    shortLabel: 'Paid',
    bottleneckTitle: 'Protect & raise a decent ~25% conversion rate',
    hypothesis:
      'Press spikes typically dilute free-to-paid percentages with tourist signups. Instrumenting activation cohorts by source (seed press vs. MCP vs. signal outbound) lets the team protect ~25% paid conversion while pushing higher.',
    isInference: true,
    relatedHypotheses: ['H6', 'H3'],
  },
  {
    id: 'expand',
    step: 6,
    label: 'Expansion',
    shortLabel: 'Expand',
    bottleneckTitle: 'Sub-account rollout, SIP trunking & iMessage SKU',
    hypothesis:
      'Multi-tenant platforms expand via per-customer sub-accounts and SIP trunking (0.374¢ in / 1.98¢ out); consumer/sales agents jump to $150–$250/mo iMessage lines.',
    isInference: true,
    relatedHypotheses: ['H3', 'H4', 'H1'],
  },
];

export const growthHypotheses: GrowthHypothesis[] = [
  {
    id: 'H6',
    code: 'H6',
    title: 'Protect and raise a decent (~25% paying) conversion rate',
    category: 'activation',
    priorityRank: 1,
    timeframe: '14 days',
    hypothesis:
      'At 7,500 customers and ~25% paying (TechCrunch Dec 9), AgentPhone already has a strong developer conversion baseline. Instrumenting time-to-first-call and clarifying hosted vs. webhook vs. 48h 10DLC onboarding will protect that ~25% rate through post-seed traffic and lift it higher.',
    whyIBelieveIt:
      'Dec 9 press coverage and the Dec 10 seed post bring high-volume top-of-funnel visitors right when 2 founders are shipping product. Without source-tagged activation tracking and clear instant-voice vs. 48h-10DLC expectations, press traffic often pulls conversion rates down.',
    sources: [
      {
        label: 'TechCrunch (7.5k / ~25% paid)',
        url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
      },
      { label: 'Seed Post (~48h approvals)', url: 'https://agentphone.ai/blog/seed-round' },
      { label: 'llms.txt (Voice Modes)', url: 'https://agentphone.ai/llms.txt' },
    ],
    experimentSteps: [
      'Instrument signup -> number provisioned -> first live call/SMS -> card-on-file segmented by acquisition source (press vs. MCP vs. outbound).',
      'Surface a 60-second hosted "call your phone now" path alongside the custom webhook/SIP path.',
      'Add an automated 24h nudge showing exact 48h 10DLC status for accounts with a number but zero outbound messages.',
    ],
    successMetric:
      'Keep post-seed paid conversion at or above the ~25% baseline and lift signup-to-first-live-call by 15–20% relative over 14 days (thresholds to align on call).',
    effort: '15–20 hrs (joint with founders)',
    risk: 'Requires product funnel access; runs jointly with Manav & Meet without slowing core infra hires.',
  },
  {
    id: 'H1',
    code: 'H1',
    title: 'GEO & SEO: close the ChatGPT (1/10) and Twilio Agent Connect gaps',
    category: 'distribution',
    priorityRank: 2,
    timeframe: '14 days',
    hypothesis:
      'AgentPhone already ranks in 27/60 GEO responses and ships llms.txt plus /compare pages, yet ChatGPT mentions AgentPhone in only 1/10 prompts (Q6 only) and Grok web search returns 0/10 own-domain hits. Updating /vs/twilio for Twilio Agent Connect and targeting ChatGPT retrieval sources will convert comparison intent.',
    whyIBelieveIt:
      'Live audit (Card 1) proved 6/6 visibility on MCP (Q6) but 1/10 on ChatGPT, 0/6 on Q10 (voice startup infra), and 1/6 on SMS/calls (Q4/Q5). Meanwhile agentphone.ai/vs/twilio (Nov 18) does not yet cover Twilio Agent Connect cited in TechCrunch.',
    sources: [
      { label: 'agentphone.ai/vs/twilio', url: 'https://agentphone.ai/vs/twilio' },
      { label: 'agentphone.ai/llms.txt', url: 'https://agentphone.ai/llms.txt' },
      {
        label: 'TechCrunch (Twilio Agent Connect)',
        url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
      },
    ],
    experimentSteps: [
      'Publish the updated Twilio + Twilio Agent Connect comparison (drafted in Card 1) plus dedicated Q4/Q5 SMS & Voice Agent quickstarts.',
      'Add structured FAQ schema and direct benchmark tables to /vs/twilio, /vs/telnyx, and SIP trunking docs (LiveKit/Pipecat/Vapi).',
      'Rerun the exact 10-prompt × 6-tool GEO panel 3–4 days post-seed and again at Day 14 to track ChatGPT & Q3/Q10 lift without claiming causation.',
    ],
    successMetric:
      'Move ChatGPT mentions from 1/10 to ≥4/10 and lift Q3/Q4/Q5/Q10 combined mentions from 4/24 to ≥10/24 within 14 days of shipping.',
    effort: '20 hrs · $0',
    risk: 'Search indexing lags; pair on-site pages with third-party GitHub/MCP citations that ChatGPT retrieves faster.',
  },
  {
    id: 'H4',
    code: 'H4',
    title: 'Signal-based outbound: ~50 high-signal accounts/week',
    category: 'outbound',
    priorityRank: 3,
    timeframe: '30 days (~50/wk)',
    hypothesis:
      'Pulling live triggers from GitHub orgs (Twilio/Telnyx/Linq splits), Ashby Voice AI job posts, and YC hiring tags catches Primary B/C teams right when 10DLC, sub-accounts, or multi-channel webhooks hurt — generating founder demos without cold spam.',
    whyIBelieveIt:
      'Live prototype (scripts/signal_scanner.mjs, Card 2) already returned 48 company triggers in one pass, including GetStream/Agents splitting Telnyx + Linq and Owner.com/Simple AI/Phonely hiring on LiveKit, SIP, and Twilio.',
    sources: [
      { label: 'YC Directory', url: 'https://www.ycombinator.com/companies' },
      { label: 'GetStream/Agents', url: 'https://github.com/GetStream/Agents' },
      { label: 'Sub-Accounts Blog', url: 'https://agentphone.ai/blog/sub-accounts-multi-tenant-sms' },
    ],
    experimentSteps: [
      'Run scripts/signal_scanner.mjs weekly across GitHub org dependencies, Ashby/Greenhouse Voice AI JDs, and YC batches.',
      'Hand-verify every shortlisted row (keeping only US/CA/UK or SIP-fit accounts) and send a two-line pitch offering a $5 sandbox or connector PR.',
      'Track reply and meeting rates per signal source (GitHub vs. Job Post vs. YC) at ~50 accounts/week.',
    ],
    successMetric:
      '≥10% positive reply rate and 4–6 qualified founder calls per 100 hand-verified companies over 30 days (baseline to calibrate with founders).',
    effort: 'Scanner v1 built · ~5 hrs/wk verification & outreach',
    risk: 'Spam perception if automated outreach skips manual review; enforce human verification before sending.',
  },
  {
    id: 'H2',
    code: 'H2',
    title: 'Ecosystem PRs & one copy-paste SIP + MCP starter kit',
    category: 'distribution',
    priorityRank: 4,
    timeframe: '14 days',
    hypothesis:
      'Shipping an AgentPhone provider PR or example inside active voice SDKs (Patter, Pipecat, Cloudflare Agents, GetStream/Agents) alongside one production starter repo turns open-source builders (Feeder A) into Primary B/C pipeline.',
    whyIBelieveIt:
      'AgentPhone-AI already ships agentphone-mcp (134★) and CrewAI/OpenAI/Chat-SDK adapters, while high-star voice SDKs (Pipecat 17.6k★, GetStream 8.2k★, Patter 1.1k★) still list Twilio, Telnyx, and Plivo without AgentPhone.',
    sources: [
      { label: 'AgentPhone-AI GitHub', url: 'https://github.com/AgentPhone-AI' },
      { label: 'PatterAI/Patter', url: 'https://github.com/PatterAI/Patter' },
    ],
    experimentSteps: [
      'Submit open-source AgentPhone connector PRs/examples to Patter, Pipecat examples, and GetStream/Agents.',
      'Publish one end-to-end SIP + SMS/iMessage follow-up template with a 60-second walkthrough video.',
      'Tag every GitHub/README link with UTM parameters to measure signups and paid conversion.',
    ],
    successMetric:
      '2+ merged ecosystem examples/PRs and ≥40 attributed signups in 14 days.',
    effort: '15–20 hrs',
    risk: 'PR review timing depends on maintainers; ship standalone starter repo in parallel.',
  },
  {
    id: 'H5',
    code: 'H5',
    title: 'Post-seed launch kit: Show HN + Product Hunt + SF/NYC demos',
    category: 'distribution',
    priorityRank: 5,
    timeframe: '2 weeks (after baseline)',
    hypothesis:
      'Following the Dec 9–10 seed announcement with a Show HN ("Agents sign themselves up for a phone number via prompt") and Product Hunt push — once funnel tracking is live — converts press momentum into builder signups.',
    whyIBelieveIt:
      'With self-signup (/v0/agent/sign-up) and 50M+ calls/texts in 30 days, a live "call/text this agent" launch demo converts Dec 9–10 press momentum into hands-on builder trials.',
    sources: [
      { label: 'Seed Post (Dec 10)', url: 'https://agentphone.ai/blog/seed-round' },
      { label: 'NYC Agentic Events', url: 'https://superpowerdaily.com/events/cities/new-york-ny' },
    ],
    experimentSteps: [
      'Prepare launch assets anchored on a live "call/text this agent in 10 seconds" sandbox.',
      'Coordinate Show HN and Product Hunt launch once H6 activation tracking is live.',
      'Pair with 1–2 SF or NYC agentic builder nights for direct founder demos.',
    ],
    successMetric:
      '100+ launch-week signups maintaining ≥20% first-call activation (gated on quality, not raw upvotes).',
    effort: '20 hrs',
    risk: 'Traffic spikes without H6 guardrails can depress conversion rate — sequence after H6 tracking.',
  },
  {
    id: 'H3',
    code: 'H3',
    title: 'Platform partnerships: co-sell & sub-account embeds (Parallel)',
    category: 'outbound',
    priorityRank: 6,
    parallelTrack: true,
    timeframe: 'Parallel from Day 1 (>2 wk cycle)',
    hypothesis:
      'Running parallel partnership outreach to 25 vertical AI & voice platforms (Primary B) — pitching isolated sub-accounts, ~48h 10DLC compliance, and SIP trunking — produces the highest ACV for founder-led closes.',
    whyIBelieveIt:
      'Manav & Meet already proved enterprise appetite (public real estate company + large HR platform in Dec 10 seed post) and sub-accounts sit natively in the API. Ranked #6 in 30-day ranking only because partner close cycles exceed 14 days — outreach runs in parallel from Day 1.',
    sources: [
      { label: 'Sub-Accounts Guide', url: 'https://agentphone.ai/blog/sub-accounts-multi-tenant-sms' },
      { label: 'Seed Post (Dec 10)', url: 'https://agentphone.ai/blog/seed-round' },
    ],
    experimentSteps: [
      'Build a 1-page partner brief covering sub-account isolation, ~48h 10DLC SLA, and SIP pricing (0.374¢ in / 1.98¢ out).',
      'Pull 25 target platforms from signal_scanner.mjs (e.g. Speko, ShortLoop, Simple AI, Clarion, Owner.com).',
      'Run founder-assisted outreach targeting 5 architecture calls and 1 live sub-account pilot in 30 days.',
    ],
    successMetric:
      '5 partner architecture calls and ≥1 live sub-account pilot within 30 days.',
    effort: '15–20 hrs + founder calls',
    risk: 'Longer enterprise cycle; track pipeline & pilot starts rather than closed ARR in week 2.',
  },
];

export const thirtyDayPriorities: PriorityRow[] = [
  {
    priority: 1,
    code: 'H6',
    experiment: 'H6: Protect and raise ~25% paid conversion (instrumentation + 10DLC clarity)',
    impact: 'High',
    confidence: 'High',
    ease: 'High',
    notes: 'Protect conversion quality as Dec 9–10 seed press drives new top-of-funnel traffic',
  },
  {
    priority: 2,
    code: 'H1',
    experiment: 'H1: GEO & SEO sprint (Twilio Agent Connect draft + ChatGPT gap)',
    impact: 'High',
    confidence: 'High',
    ease: 'High',
    notes: 'Draft already built in Card 1; targets 1/10 ChatGPT & 0/10 search snippet gaps',
  },
  {
    priority: 3,
    code: 'H4',
    experiment: 'H4: Signal-based outbound (~50 verified accounts/week)',
    impact: 'High',
    confidence: 'Medium',
    ease: 'High',
    notes: 'Scanner v1 already live (48 signals pulled, 10 verified in Card 2)',
  },
  {
    priority: 4,
    code: 'H2',
    experiment: 'H2: Open-source voice SDK PRs (Patter, Pipecat, Stream) + starter kit',
    impact: 'Medium',
    confidence: 'Medium',
    ease: 'High',
    notes: 'High-leverage dev distribution feeding Primary B/C teams',
  },
  {
    priority: 5,
    code: 'H5',
    experiment: 'H5: Post-seed Show HN / Product Hunt + SF & NYC builder demos',
    impact: 'Medium',
    confidence: 'Low',
    ease: 'Medium',
    notes: 'Runs after H6 tracking is live so launch traffic is properly measured',
  },
  {
    priority: 6,
    code: 'H3',
    experiment: 'H3: Platform partnerships (25 targets — runs in parallel from Day 1)',
    impact: 'High',
    confidence: 'Medium',
    ease: 'Low',
    notes: 'Highest ACV; listed #6 only due to >14d enterprise cycle — executes continuously from Day 1',
  },
];

export const weeklyExecutionPlan = [
  {
    phase: 'Weeks 1 & 2',
    subtitle: 'Protect ~25% conversion, ship GEO fixes, start outbound & partner outreach in parallel',
    items: [
      'Instrument activation by source & clarify hosted vs. webhook + 48h 10DLC flow (H6)',
      'Publish Twilio + Agent Connect comparison draft & rerun GEO baseline Day 3–4 (H1)',
      'Start ~50/wk verified signal outbound from scripts/signal_scanner.mjs (H4)',
      'Open first 10 platform partner threads in parallel from Day 1 (H3)',
    ],
  },
  {
    phase: 'Weeks 3 & 4',
    subtitle: 'Ship SDK PRs, amplify post-seed launch, convert outbound & partners to pilots',
    items: [
      'Submit AgentPhone connectors to Patter, Pipecat, and GetStream/Agents (H2)',
      'Rerun Day 14 GEO panel to measure ChatGPT & Q3/Q10 shift (H1)',
      'Execute Show HN / Product Hunt push + SF/NYC live agent demo (H5)',
      'Expand parallel partner pipeline to 25 platforms & convert pilot sub-accounts (H3)',
    ],
  },
];

export const openQuestions: SharpQuestion[] = [
  {
    id: 'q1',
    question: 'Where do the ~25% paying accounts cluster today?',
    whyItMatters:
      'TechCrunch reported 7,500 customers (~25% paying), and the seed post named public real estate & HR companies — knowing how much revenue comes from Primary B/C platforms vs. Feeder A solo devs vs. Test D iMessage tells us where to point outbound first.',
  },
  {
    id: 'q2',
    question: 'Which channel drives the bulk of the 50M+ monthly calls & texts?',
    whyItMatters:
      'Seeing the split across voice (hosted vs. webhook vs. SIP), SMS, and iMessage shows whether our top GTM wedge should lead with SIP+10DLC reliability or unified multi-channel webhooks.',
  },
  {
    id: 'q3',
    question: 'Where do the ~75% unpaid accounts actually stall?',
    whyItMatters:
      'Before shipping activation changes (H6), knowing whether drop-off happens at webhook setup, ~48h 10DLC registration, or simply exhausting the $5 hobby credit determines the fastest conversion lift.',
  },
  {
    id: 'q4',
    question: 'How often does Twilio Agent Connect come up on founder sales calls?',
    whyItMatters:
      'TechCrunch flagged Twilio Agent Connect directly; hearing what migrating teams say about Trust Hub friction vs. pricing calibrates the Card 1 comparison draft before publishing.',
  },
  {
    id: 'q5',
    question: 'What is the #1 blocker when pitching sub-accounts to platform partners (H3)?',
    whyItMatters:
      'Understanding whether vertical AI platforms hesitate on per-minute rates, HIPAA/BAA compliance, or migration effort tells us what partner collateral and sandbox flow to build on Day 1.',
  },
];

export const callAgenda = {
  headline: 'What I’d like to cover in 15 minutes',
  narrative:
    'With 7,500 customers (~25% paying), 50M+ calls/texts in the last 30 days, and a team of 2 hiring your first engineers, I’d like to validate where paying revenue sits, pick the sharpest signal-outbound ICP, and agree on one 14-day experiment to run first.',
  slots: [
    {
      time: '00–05 min',
      title: 'Calibrate paying ICP & ~25% conversion mix',
      detail: 'Where revenue clusters across Primary B/C platforms, Feeder A devs, and Test D iMessage',
    },
    {
      time: '05–10 min',
      title: 'Review Card 1 (GEO) & Card 2 (Outbound) targets',
      detail: 'Sanity-check the Twilio Agent Connect draft and top 10 verified outbound companies',
    },
    {
      time: '10–15 min',
      title: 'Pick one 14-day experiment & success bar',
      detail: 'Align on instrumentation, weekly outbound cadence, and parallel partner list',
    },
  ],
};
