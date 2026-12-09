export interface SourceLink {
  label: string;
  url: string;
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

export const epistemicBanner = {
  lead: "I've studied your business, identified where growth could come from, and have a few hypotheses I'd like to discuss with you.",
  context:
    'This is outside-in research for the Founding GTM Engineer conversation. Every fact below is linked to a public source or explicitly labeled as an inference. I haven’t invented metrics, ARR, conversion rates, or customer quotes.',
  disclaimer:
    'This is outside-in research only, from the web, docs, YC, GitHub and X as of Dec 9, 2026. It isn’t based on internal analytics, customer interviews or confidential data, and I’m happy to revise any section once I see real funnel numbers.',
};

export const businessOverview = {
  company: 'AgentPhone',
  batch: 'YC Spring 2026 (P26)',
  hq: 'New York, NY',
  teamSize: 'Team of 2',
  founders: [
    { name: 'Manav Modi', role: 'CEO' },
    { name: 'Meet Modi', role: 'CTO' },
  ],
  summary:
    'Telephony infrastructure for AI agents: one API to provision a phone number and handle voice and messaging through a unified webhook, with real-time transcription so agents can reply in text.',
  roleFraming:
    'The role posting frames the ICPs as voice AI companies, vertical AI businesses, and AI-assistant builders, with founders leading sales and this role owning top-of-funnel demand.',
  links: [
    { label: 'agentphone.to', url: 'https://agentphone.to/' },
    { label: 'agentphone.ai', url: 'https://agentphone.ai/' },
    { label: 'YC Company Page', url: 'https://www.ycombinator.com/companies/agentphone' },
    {
      label: 'Launch YC',
      url: 'https://www.ycombinator.com/launches/QNE-agentphone-phone-numbers-for-ai-agents',
    },
    { label: 'Pricing', url: 'https://agentphone.ai/pricing' },
    { label: 'Docs Usage', url: 'https://docs.agentphone.to/usage' },
  ] satisfies SourceLink[],
  wedgeInference:
    'AgentPhone sits between cheap carriers, where you assemble everything yourself, and full voice-agent platforms, where you adopt their agent runtime. The wedge looks like “give my agent a phone identity across channels,” especially for MCP and coding-agent workflows and for iMessage, rather than “buy a finished receptionist.”',
};

export const differentiators: DifferentiatorItem[] = [
  {
    title: 'Agent-first identity & unified webhook',
    detail: 'Conversation threading across voice calls and messages through one webhook.',
    source: { label: 'Homepage FAQ', url: 'https://agentphone.to/' },
  },
  {
    title: 'Native MCP (~28 tools)',
    detail: 'Hosted MCP server plus npx agentphone-mcp (~134 GitHub stars on the MCP server repo).',
    source: { label: 'MCP Docs', url: 'https://docs.agentphone.ai/mcp' },
    badge: '~28 tools · ~134★',
  },
  {
    title: 'SDKs, Claude Code skills & adapters',
    detail: 'Python and Node SDKs, Claude Code skills, plus CrewAI and OpenAI Agents SDK adapters.',
    source: { label: 'AgentPhone-AI GitHub', url: 'https://github.com/AgentPhone-AI' },
  },
  {
    title: 'iMessage with RCS-to-SMS fallback',
    detail: 'Dedicated iMessage lines paired with automatic fallback routing.',
    source: { label: 'iMessage API Blog', url: 'https://agentphone.ai/blog/imessage-api' },
  },
  {
    title: 'OpenAI plugin directory listing',
    detail: 'Publicly announced on Dec 2 via @AgentPhoneHQ.',
    source: {
      label: 'X announcement (Dec 2)',
      url: 'https://x.com/AgentPhoneHQ/status/2128187052143583259',
    },
  },
  {
    title: 'Security & ecosystem signals',
    detail:
      'Homepage footer states SOC 2 Type I. YC lists teams “building with” Google ADK, Replit, YC, Sim AI, LangChain and Alchemy — treated as named integrations or early builders, not verified paying logos.',
    source: { label: 'Homepage footer', url: 'https://agentphone.to/' },
  },
];

export const competitorMap: CompetitorRow[] = [
  {
    id: 'agentphone',
    who: 'AgentPhone',
    highlight: true,
    whatTheySell: 'Agent-native numbers with voice, SMS, iMessage, RCS, WhatsApp and MCP',
    pricingSignal: '$3/number; $0.13 to $0.22/min; iMessage $150 to $250/line',
    pricingSources: [{ label: 'pricing', url: 'https://agentphone.ai/pricing' }],
    howTheyAcquire:
      'YC launch, docs and MCP registry, X (@AgentPhoneHQ, ~1.6k followers), OpenAI plugins, third-party comparison posts',
    acquisitionSources: [{ label: '@AgentPhoneHQ', url: 'https://x.com/AgentPhoneHQ' }],
  },
  {
    id: 'carriers',
    who: 'Twilio / Telnyx / Vonage',
    whatTheySell: 'Carrier primitives',
    pricingSignal:
      'Telnyx about $1/number; Twilio about $1.15; voice roughly $0.005 to $0.014/min',
    pricingSources: [
      { label: 'Telnyx', url: 'https://telnyx.com/pricing/numbers' },
      { label: 'Twilio', url: 'https://www.twilio.com/en-us/voice/pricing/us' },
    ],
    howTheyAcquire: 'SEO and docs gravity; the default embed inside Vapi, Retell and Bland',
  },
  {
    id: 'voice-platforms',
    who: 'Vapi / Retell / Bland',
    whatTheySell: 'Full voice-agent platforms, number often bundled',
    pricingSignal: 'Headline roughly $0.05 to $0.14/min with different inclusions',
    pricingSources: [
      {
        label: 'Stackbinary',
        url: 'https://stackbinary.io/insights/voice-ai-pricing-per-minute-2026',
      },
    ],
    howTheyAcquire: 'Developer SEO, Discord, Product Hunt and HN, partnerships, content',
  },
  {
    id: 'agent-peers',
    who: 'Agent-native peers (Dial, AgentCall, KaiCalls and others)',
    whatTheySell: 'Number plus agent tooling and MCP',
    pricingSignal: 'About $2 to $5/number/mo class',
    pricingSources: [
      { label: 'Stork', url: 'https://www.stork.ai/blog/phone-numbers-for-ai-agents-2026' },
    ],
    howTheyAcquire: 'The same “phone number for AI agent” SEO and GEO cluster',
  },
  {
    id: 'imessage-apis',
    who: 'Sendblue / Blooio / LoopMessage / Linq',
    whatTheySell: 'iMessage-first APIs',
    pricingSignal:
      'Sendblue: free sandbox plus $100/line AI Agent plan; others roughly $39 to $289+/line in third-party roundups',
    pricingSources: [{ label: 'Sendblue', url: 'https://www.sendblue.com/pricing' }],
    howTheyAcquire: 'Content SEO (“iMessage API”), CRM integrations, MCP',
  },
];

export const discoveryInsight = {
  observed:
    'Comparison articles (“phone numbers for AI agents,” “iMessage API pricing”), MCP registries and directories, coding-agent prompts, YC Launch, X and Discord, framework docs (LangChain, ADK), and “Twilio for agents” searches.',
  unverifiedGap:
    'I found no clear Product Hunt or Show HN launch for AgentPhone in public search, which may be an opportunity (treat the absence as unverified).',
};

export const icpSectionIntro =
  'The role posting names voice AI companies, vertical AI businesses, and AI-assistant builders (Primary B/C). Coding/MCP developers (Feeder A) and iMessage lines (Test D) are outside-in additions worth testing — not equal-weight revenue ICPs.';

export const icpSlices: IcpSlice[] = [
  {
    id: 'icp-primary',
    tier: 'Primary ICP',
    code: 'PRIMARY · B/C',
    segment: 'Voice AI, vertical AI & AI-assistant teams',
    alignmentNote: 'Matches the role posting',
    examples:
      'Voice AI platforms needing customer sub-accounts (B) and vertical AI products in recruiting, on-call, or scheduling (C).',
    buyingTrigger:
      'Just got a voice or messaging agent working and now need real phone numbers + sub-accounts for customers — or hit Twilio/10DLC friction on outbound SMS.',
    howTheyDiscover:
      'Partnerships, YC network, problem-led SEO, “Twilio alternative for agents,” and signal outbound (GitHub deps, voice AI job posts).',
    buyMotion:
      'Sales-assisted. B (platform sub-accounts) is likely highest ACV and the strongest fit for founder-led sales; C converts trial credit → usage → card.',
  },
  {
    id: 'icp-feeder',
    tier: 'Feeder',
    code: 'FEEDER · A',
    segment: 'Coding & MCP agent developers',
    alignmentNote: 'Outside-in addition · User, not buyer',
    examples:
      'Developers wiring phone capabilities inside Cursor, Claude Code, and OpenClaw workflows.',
    buyingTrigger:
      'Building or testing an agent workflow locally and wanting a number + SMS/voice via npx agentphone-mcp in under 10 minutes.',
    howTheyDiscover: 'MCP registries, npx configs, Claude Code skills, X demos, starter kits.',
    buyMotion:
      'Self-serve. Low solo revenue ($3/number + $0.13/min); acts as the top-of-funnel distribution feeder and champion path into B/C companies.',
  },
  {
    id: 'icp-test',
    tier: 'High-ACV Test',
    code: 'TEST · D',
    segment: 'iMessage-heavy consumer & sales agents',
    alignmentNote: 'Outside-in addition · Small high-ticket test',
    examples:
      'Consumer assistants and high-response outbound workflows where blue-bubble delivery matters.',
    buyingTrigger:
      'Standard SMS reply rates underperform and a team needs dedicated iMessage ($150–$250/mo flat) with RCS-to-SMS fallback.',
    howTheyDiscover: '“iMessage API” and alternatives SEO against Sendblue and Linq.',
    buyMotion:
      'Clearest high-ACV line on the rate card ($150 inbound / $250 dedicated); run as a narrow, high-ticket test rather than a broad core slice.',
  },
];

// Render this one line above the funnel stages (see the JSX snippet in the chat).
export const funnelMotionNote =
  'The six stages below describe the self-serve motion (Feeder A, and the trial path of Primary C). Primary B/C platform teams usually enter through founder-led sales: intro call → sandbox or sub-account pilot → trial → committed usage. Stage notes call out where that path differs.';

export const funnelStages: FunnelStage[] = [
  {
    id: 'awareness',
    step: 1,
    label: 'Awareness',
    shortLabel: 'Awareness',
    bottleneckTitle: 'Category fragmentation & search capture',
    hypothesis:
      'The category is still fragmented; many “voice AI” searches land on Vapi, Retell or Bland rather than number infrastructure. Primary B/C teams are more likely reached through partnerships and signal-based outbound than through search.',
    isInference: true,
    relatedHypotheses: ['H1', 'H2', 'H5'],
  },
  {
    id: 'signup',
    step: 2,
    label: 'Signup ($5 credit)',
    shortLabel: 'Signup',
    bottleneckTitle: 'Path decision stall (Webhook vs Hosted)',
    hypothesis:
      'Friction is low by design ($5 signup credit, no card); inference: some users stall choosing between webhook and hosted agent. Platform teams may instead ask for a sandbox or sub-account setup before signing up.',
    isInference: true,
    relatedHypotheses: ['H6', 'H3'],
  },
  {
    id: 'provisioned',
    step: 3,
    label: 'Number provisioned',
    shortLabel: 'Provision',
    bottleneckTitle: 'First send compliance wall (10DLC)',
    hypothesis:
      'Outbound US SMS needs 10DLC registration (per the docs); texting-heavy builders may bounce here before reaching live value.',
    isInference: true,
    relatedHypotheses: ['H6', 'H2'],
  },
  {
    id: 'first-send',
    step: 4,
    label: 'First message or call',
    shortLabel: 'First Call/SMS',
    bottleneckTitle: 'Undefined activation & $5 credit exhaustion',
    hypothesis:
      'The $5 credit may run out before the “aha”; activation is undefined without internal data. For a platform evaluating AgentPhone, a slow first call also weakens the trial, so this stage matters for B/C too.',
    isInference: true,
    relatedHypotheses: ['H6'],
  },
  {
    id: 'paid',
    step: 5,
    label: 'Card or paid usage',
    shortLabel: 'Paid',
    bottleneckTitle: 'Self-serve to committed usage handoff',
    hypothesis:
      'Self-serve: moving builders from sandbox experiments into production workloads where card-on-file feels obvious. Primary B/C: converting a founder-led trial or sub-account pilot into committed usage.',
    isInference: true,
    relatedHypotheses: ['H6', 'H3'],
  },
  {
    id: 'expand',
    step: 6,
    label: 'Expansion',
    shortLabel: 'Expand',
    bottleneckTitle: 'iMessage price jump & platform sub-account motion',
    hypothesis:
      'The iMessage price jump ($3/mo number → $150–$250/mo flat line); platforms need a clear sub-account go-to-market.',
    isInference: true,
    relatedHypotheses: ['H3', 'H1'],
  },
];

export const growthHypotheses: GrowthHypothesis[] = [
  {
    id: 'H1',
    code: 'H1',
    title: 'SEO and GEO: own the “give my AI agent a phone number” cluster',
    category: 'distribution',
    priorityRank: 3,
    timeframe: '2 weeks',
    hypothesis:
      'Comparison and how-to pages that Google and LLMs cite will bring more qualified self-serve signups than brand-only traffic.',
    whyIBelieveIt:
      'Third parties already rank for this query (Stork, Carly), and AgentPhone’s own iMessage guide shows content can work.',
    sources: [
      {
        label: 'Stork (2026 guide)',
        url: 'https://www.stork.ai/blog/phone-numbers-for-ai-agents-2026',
      },
      {
        label: 'Carly on AgentPhone',
        url: 'https://www.usecarly.com/blog/agentphone/',
      },
      {
        label: 'AgentPhone iMessage guide',
        url: 'https://agentphone.ai/blog/imessage-api',
      },
    ],
    experimentSteps: [
      'Ship 3 pages: AgentPhone vs Twilio vs Telnyx for agents; “How to give Claude Code or Cursor a phone number”; an iMessage API alternatives table.',
      'Add llms.txt and structured FAQ blocks.',
      'Ask 20 variations of “how would you give an AI agent a phone number?” in ChatGPT, Claude and Perplexity, and track brand mention rate in week 0 versus week 2.',
    ],
    successMetric:
      'At least 30% lift in brand mentions across those prompts, and at least 50 organic visits a day to the new pages (or clear indexation) by day 14.',
    effort: '20–30 hrs · $0–$100 in tools',
    risk: 'Low risk, but content compounds slowly.',
  },
  {
    id: 'H2',
    code: 'H2',
    title: 'Technical distribution: one shareable “agent phone” starter kit',
    category: 'distribution',
    priorityRank: 2,
    timeframe: '14 days',
    hypothesis:
      'A copy-paste MCP and webhook template (on-call alerting, receptionist, or recruiter screener) will turn Feeder (A) developer usage into internal champions and convert Primary (B/C) builders faster than generic API docs.',
    whyIBelieveIt:
      'Public repos already exist under AgentPhone-AI, and the OpenAI plugin listing and MCP are live distribution surfaces. Solo devs are low-ACV users, so the goal is distribution that feeds B/C teams.',
    sources: [{ label: 'AgentPhone-AI GitHub', url: 'https://github.com/AgentPhone-AI' }],
    experimentSteps: [
      'Publish one polished template repo and a 60-second demo video.',
      'Post to X, Discord, Show HN and MCP directories.',
      'Wire UTM tags and signup-source instrumentation across every repo and video link.',
    ],
    successMetric:
      'At least 100 unique clones or stars, or at least 40 attributed signups, in 14 days.',
    effort: '15–25 hrs',
    risk: 'Medium risk: noise without activation.',
  },
  {
    id: 'H3',
    code: 'H3',
    title: 'Partnerships with voice and agent platforms',
    category: 'outbound',
    priorityRank: 6,
    timeframe: 'Parallel · >2 wk cycle',
    hypothesis:
      'Co-selling or “powered by AgentPhone” embeds with 3 to 5 platforms (Primary B) will produce the highest ACV and strongest fit for founder-led sales.',
    whyIBelieveIt:
      'The YC launch already names framework adjacency, the role focuses on business customers, and sub-accounts are on the rate card. Ranked #6 in the 30-day sequence only because enterprise/partner cycles exceed two weeks — outreach runs in parallel from day 1.',
    sources: [
      {
        label: 'Launch YC',
        url: 'https://www.ycombinator.com/launches/QNE-agentphone-phone-numbers-for-ai-agents',
      },
      { label: 'Pricing (Sub-accounts)', url: 'https://agentphone.ai/pricing' },
    ],
    experimentSteps: [
      'Build a partner one-pager and a sandbox partner-key flow.',
      'Reach out to 25 ICP platforms (script plus CRM).',
      'Aim for 5 intro calls and 1 live integration spike.',
    ],
    successMetric:
      'At least 1 signed design partner, or at least 3 paid platform trials started.',
    effort: '20 hrs + founder time on calls',
    risk: 'Sales cycles may exceed two weeks, so track pipeline created as the primary leading metric.',
  },
  {
    id: 'H4',
    code: 'H4',
    title: 'Signal-based outbound',
    category: 'outbound',
    priorityRank: 4,
    timeframe: '30 days (~50/wk)',
    hypothesis:
      'A script that catches Primary (B/C) startups right at their buying trigger — already wiring Twilio or Telnyx for agents (GitHub dependencies, “voice AI” job posts, YC batch lists) — will book founder-led demos at an acceptable cost.',
    whyIBelieveIt:
      'Carriers remain the default, and AgentPhone’s FAQ already positions itself against Twilio.',
    sources: [{ label: 'Homepage FAQ', url: 'https://agentphone.to/' }],
    experimentSteps: [
      'Build a Python script that pulls from GitHub code search, public job listings and the YC directory (respecting each site’s terms).',
      'Enrich results and draft a personalized note: “saw you’re on Twilio for agent calls, here’s a 10-line MCP path and $5 credit.”',
      'Run low-volume, high-signal outreach at roughly 50 outreaches per week.',
    ],
    successMetric:
      'At least 8% reply rate, 3% meeting rate and 1 paid conversion in 30 days (placeholder thresholds to agree on with you).',
    effort: '10–15 hrs build + ~5 hrs/wk · $0–$50 APIs',
    risk: 'Deliverability and spam perception are the risk, so keep volume low and the message useful.',
  },
  {
    id: 'H5',
    code: 'H5',
    title: 'Launch plus NYC density',
    category: 'distribution',
    priorityRank: 5,
    timeframe: '2-week launch kit',
    hypothesis:
      'A coordinated Product Hunt, Show HN and X launch, plus two NYC agentic meetups, will raise awareness among the right builders more cheaply than paid ads at this stage.',
    whyIBelieveIt:
      'I found no clear PH or HN launch, the NYC agentic events calendar is active, and the company is NYC-based.',
    sources: [
      {
        label: 'NYC Agentic Events',
        url: 'https://superpowerdaily.com/events/cities/new-york-ny',
      },
    ],
    experimentSteps: [
      'Assemble a two-week launch kit (assets, hunter, demo account).',
      'Coordinate Product Hunt on launch day and Show HN the same week.',
      'Founders + GTM attend 1–2 NYC events with a live “text this agent” demo.',
    ],
    successMetric:
      'Any one of: 500 PH upvotes, 200 HN points, or 100 launch-week signups (placeholder thresholds), gated on an activation metric.',
    effort: '25 hrs + optional swag',
    risk: 'A launch spike can be low quality, so gate success on an activation metric.',
  },
  {
    id: 'H6',
    code: 'H6',
    title: 'Self-serve activation: first call in under 10 minutes',
    category: 'activation',
    priorityRank: 1,
    timeframe: '14 days',
    hypothesis:
      'Cutting time to first successful call or SMS (especially clarifying the 10DLC path versus the voice path) may lift signup-to-paid more than adding top-of-funnel traffic. It also matters for Primary B/C: a platform trial that stalls before a first call is a lost evaluation, so the same fix protects the higher-value segment.',
    whyIBelieveIt:
      'The docs split instant inbound from outbound SMS registration, and the hosted agent removes webhook setup. This is a hypothesis to test against your funnel data, not a finding.',
    sources: [
      { label: 'Docs Usage', url: 'https://docs.agentphone.to/usage' },
      { label: 'AgentPhone Pricing', url: 'https://agentphone.ai/pricing' },
    ],
    experimentSteps: [
      'Instrument the full activation funnel with the founders.',
      'A/B test the homepage between “Call in 60s (hosted)” and “Bring your webhook”.',
      'Add a 10DLC checklist and send a 24-hour nudge if no number has been bought.',
    ],
    successMetric:
      'A 20% relative lift in signup to first call or SMS within 14 days (placeholder, to agree on once we see the baseline).',
    effort: '15–20 hrs (joint with founders)',
    risk: 'Needs product access, so it runs as a joint experiment with the founders.',
  },
];

export const thirtyDayPriorities: PriorityRow[] = [
  {
    priority: 1,
    code: 'H6',
    experiment: 'H6: activation instrumentation and hosted-path nudge',
    impact: 'High',
    confidence: 'Medium',
    ease: 'High',
    notes: 'Learn what “good” looks like before scaling spend',
  },
  {
    priority: 2,
    code: 'H2',
    experiment: 'H2: starter kit plus Show HN and X',
    impact: 'High',
    confidence: 'Medium',
    ease: 'High',
    notes: 'Shows technical agency immediately',
  },
  {
    priority: 3,
    code: 'H1',
    experiment: 'H1: three SEO and GEO pages',
    impact: 'Medium',
    confidence: 'High',
    ease: 'High',
    notes: 'Compounds and feeds LLMs',
  },
  {
    priority: 4,
    code: 'H4',
    experiment: 'H4: outbound script v1 (50 a week)',
    impact: 'Medium',
    confidence: 'Medium',
    ease: 'Medium',
    notes: 'Pipeline for founder calls',
  },
  {
    priority: 5,
    code: 'H5',
    experiment: 'H5: Product Hunt plus an NYC event',
    impact: 'High',
    confidence: 'Low',
    ease: 'Medium',
    notes: 'After the kit and an activation baseline exist',
  },
  {
    priority: 6,
    code: 'H3',
    experiment: 'H3: partner outreach list (25)',
    impact: 'High',
    confidence: 'Medium',
    ease: 'Low',
    notes: 'Highest-ACV segment (Primary B); ranked #6 only for longer sales cycle — runs in parallel',
  },
];

export const weeklyExecutionPlan = [
  {
    phase: 'Weeks 1 & 2',
    subtitle: 'Instrument, unblock activation, ship technical assets',
    items: [
      'Define activation with the founders',
      'Ship funnel instrumentation & 24h nudge (H6)',
      'Publish the copy-paste MCP starter kit & 60s demo (H2)',
      'Draft the three SEO and GEO comparison pages (H1)',
    ],
  },
  {
    phase: 'Weeks 3 & 4',
    subtitle: 'Launch, run signal outbound, open partner pipeline',
    items: [
      'Run the Python outbound script at ~50/wk (H4)',
      'Launch on Product Hunt and Show HN (H5)',
      'Attend one NYC agentic meetup with live “text this agent” demo (H5)',
      'Start the first 25 platform partner conversations (H3)',
    ],
  },
];

export const callAgenda = {
  headline: 'What I’d like to discuss in 15 minutes',
  narrative:
    'I’d like to map which of your actual paying customers sit in Primary (B/C), Feeder (A), or iMessage Test (D), pressure-test which bottleneck is real (awareness, activation, or 10DLC compliance), and pick one 14-day experiment to run first with clear instrumentation.',
  slots: [
    {
      time: '00–05 min',
      title: 'Validate paying ICP vs. outside-in slice',
      detail: 'Which paying customers map to B/C platforms, Feeder A, or D iMessage',
    },
    {
      time: '05–10 min',
      title: 'Pressure-test the real bottleneck',
      detail: 'Awareness vs hosted/webhook stall vs 10DLC SMS friction',
    },
    {
      time: '10–15 min',
      title: 'Pick one 14-day experiment to run first',
      detail: 'Agree on success metric, instrumentation, and Q1 primary wedge',
    },
  ],
};