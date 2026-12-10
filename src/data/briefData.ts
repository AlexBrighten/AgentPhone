export interface SourceLink {
  label: string;
  url: string;
  internalRoute?: '/geo-audit' | '/outbound-engine' | '/playbook';
}

export interface BusinessFact {
  value: string;
  label: string;
  sources: SourceLink[];
}

export interface SimpleCompetitorRow {
  id: string;
  who: string;
  whatTheyOffer: string;
  sources: SourceLink[];
}

export interface TargetGroupItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  isPrimary?: boolean;
  sources: SourceLink[];
}

export interface IdeaTestRow {
  id: string;
  code: string;
  idea: string;
  whatIdDo: string;
  doSources: SourceLink[];
  goal: string;
  goalSources: SourceLink[];
  isGoalUntested: boolean;
}

export interface SharpQuestion {
  id: string;
  question: string;
  whyItMatters: string;
  source: SourceLink;
}

export const epistemicBanner = {
  lead: "I studied your business and found a few ideas I'd like to discuss. This plan uses only outside information, including TechCrunch's Dec 9 story on your $4.5M seed round and your Dec 10 founder post.",
  context: 'Public numbers have sources. My guesses and untested ideas are clearly marked.',
  disclaimer:
    'Outside-in research from TechCrunch, SiliconANGLE, Dealroom, agentphone.ai (pricing, blog, vs/twilio, llms.txt), YC, GitHub, and X as of Dec 10, 2026. Not based on internal funnel analytics or customer interviews.',
};

export const businessOverview = {
  summary: 'AgentPhone gives AI agents phone numbers for calls and messages through one API.',
  summarySources: [
    { label: 'agentphone.ai', url: 'https://agentphone.ai/' },
    { label: 'llms.txt', url: 'https://agentphone.ai/llms.txt' },
    { label: 'Pricing', url: 'https://agentphone.ai/pricing' },
  ] satisfies SourceLink[],
  myView:
    'It sits between basic phone providers like Twilio and full voice-agent platforms like Vapi. Its strength is giving an agent one identity for calls and texts.',
  tractionHeadline: '7,500 customers, about 25% paying.',
  tractionSources: [
    {
      label: 'TechCrunch (Dec 9)',
      url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
    },
    {
      label: 'Seed Post (Dec 10)',
      url: 'https://agentphone.ai/blog/seed-round',
    },
  ] satisfies SourceLink[],
  supportingFacts: [
    {
      value: '$4.5M seed',
      label: 'Announced Dec 9, 2026',
      sources: [
        {
          label: 'TechCrunch',
          url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
        },
        {
          label: 'SiliconANGLE',
          url: 'https://siliconangle.com/2026/12/09/startup-agentphone-raises-4-5m-to-fix-up-ai-agents-with-their-own-phone-numbers/',
        },
      ],
    },
    {
      value: '50M+ / 30d',
      label: 'Calls & texts in 30 days',
      sources: [{ label: 'Seed Post', url: 'https://agentphone.ai/blog/seed-round' }],
    },
    {
      value: '~48h approval',
      label: 'Direct carrier compliance',
      sources: [
        { label: 'Seed Post', url: 'https://agentphone.ai/blog/seed-round' },
        { label: 'vs/twilio', url: 'https://agentphone.ai/vs/twilio' },
      ],
    },
    {
      value: 'US · CA · UK',
      label: 'SIP, SMS, voice & iMessage',
      sources: [
        { label: 'Pricing', url: 'https://agentphone.ai/pricing' },
        { label: 'iMessage API', url: 'https://agentphone.ai/blog/imessage-api' },
      ],
    },
  ] satisfies BusinessFact[],
};

export const competitorMap: SimpleCompetitorRow[] = [
  {
    id: 'carriers',
    who: 'Twilio, Telnyx, Plivo',
    whatTheyOffer: 'Basic phone tools',
    sources: [
      { label: 'vs/twilio', url: 'https://agentphone.ai/vs/twilio' },
      { label: 'Twilio pricing', url: 'https://www.twilio.com/en-us/voice/pricing/us' },
      { label: 'Telnyx pricing', url: 'https://telnyx.com/pricing/numbers' },
    ],
  },
  {
    id: 'voice-platforms',
    who: 'Vapi, Retell, Bland',
    whatTheyOffer: 'Full voice-agent platforms',
    sources: [
      { label: 'Compare hub', url: 'https://agentphone.ai/compare' },
      { label: 'Vapi vs AgentPhone', url: 'https://agentphone.ai/vs/vapi' },
    ],
  },
  {
    id: 'agent-peers',
    who: 'Dial, AgentCall and others',
    whatTheyOffer: 'Phone numbers for agents',
    sources: [
      {
        label: 'Best APIs roundup',
        url: 'https://agentphone.ai/blog/best-phone-number-apis-for-ai-agents',
      },
    ],
  },
  {
    id: 'imessage-apis',
    who: 'Sendblue, Linq and others',
    whatTheyOffer: 'iMessage tools',
    sources: [{ label: 'Sendblue pricing', url: 'https://www.sendblue.com/pricing' }],
  },
];

export const targetGroups: TargetGroupItem[] = [
  {
    id: 'main-group',
    badge: 'Main group',
    title: 'Main group',
    description: 'Companies building voice AI, industry-specific AI or assistants.',
    isPrimary: true,
    sources: [
      { label: 'Seed Post (enterprise traction)', url: 'https://agentphone.ai/blog/seed-round' },
      { label: 'YC listing', url: 'https://www.ycombinator.com/companies/agentphone' },
      { label: '10 companies list', url: '/outbound-engine', internalRoute: '/outbound-engine' },
    ],
  },
  {
    id: 'way-in',
    badge: 'Way in',
    title: 'Way in',
    description: 'Developers building with coding agents and MCP.',
    sources: [
      { label: 'agentphone-mcp (GitHub)', url: 'https://github.com/AgentPhone-AI/agentphone-mcp' },
      { label: '6/6 MCP audit', url: '/geo-audit', internalRoute: '/geo-audit' },
    ],
  },
  {
    id: 'small-test',
    badge: 'Small test',
    title: 'Small test',
    description: 'Products that depend on iMessage.',
    sources: [
      { label: 'iMessage API ($150–$250/mo)', url: 'https://agentphone.ai/blog/imessage-api' },
    ],
  },
];

export const ideasToTest: IdeaTestRow[] = [
  {
    id: 'H6',
    code: 'H6',
    idea: 'Improve onboarding',
    whatIdDo: 'Track each step and explain the 48-hour approval',
    doSources: [
      { label: 'Seed Post (~48h)', url: 'https://agentphone.ai/blog/seed-round' },
      { label: 'llms.txt (voice modes)', url: 'https://agentphone.ai/llms.txt' },
    ],
    goal: 'More first calls, with paid share at 25% or more',
    goalSources: [
      {
        label: 'TechCrunch (7.5k · 25% paid)',
        url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
      },
    ],
    isGoalUntested: true,
  },
  {
    id: 'H1',
    code: 'H1',
    idea: 'Show up in AI answers',
    whatIdDo: 'Improve comparison pages and guides',
    doSources: [
      { label: 'vs/twilio', url: 'https://agentphone.ai/vs/twilio' },
      { label: 'Card 1: Twilio draft', url: '/geo-audit', internalRoute: '/geo-audit' },
    ],
    goal: 'ChatGPT mentions from 1 to 4 out of 10',
    goalSources: [{ label: 'My capture (1/10 today)', url: '/geo-audit', internalRoute: '/geo-audit' }],
    isGoalUntested: true,
  },
  {
    id: 'H4',
    code: 'H4',
    idea: 'Contact likely customers',
    whatIdDo: 'Check about 50 companies a week',
    doSources: [
      { label: 'Card 2: 10 checked companies', url: '/outbound-engine', internalRoute: '/outbound-engine' },
    ],
    goal: '4–6 calls per 100 companies',
    goalSources: [],
    isGoalUntested: true,
  },
  {
    id: 'H2',
    code: 'H2',
    idea: 'Reach developers',
    whatIdDo: 'Add examples to voice AI projects',
    doSources: [
      { label: 'AgentPhone GitHub', url: 'https://github.com/AgentPhone-AI' },
      { label: 'Patter SDK', url: 'https://github.com/PatterAI/Patter' },
    ],
    goal: '2 accepted examples, 40 signups',
    goalSources: [],
    isGoalUntested: true,
  },
  {
    id: 'H5',
    code: 'H5',
    idea: 'Launch publicly',
    whatIdDo: 'Show HN, Product Hunt and demos',
    doSources: [{ label: 'Seed Post', url: 'https://agentphone.ai/blog/seed-round' }],
    goal: '100 signups',
    goalSources: [],
    isGoalUntested: true,
  },
  {
    id: 'H3',
    code: 'H3',
    idea: 'Find partners',
    whatIdDo: 'Contact 25 platforms',
    doSources: [
      { label: 'Sub-accounts guide', url: 'https://agentphone.ai/blog/sub-accounts-multi-tenant-sms' },
    ],
    goal: '5 calls, 1 trial',
    goalSources: [],
    isGoalUntested: true,
  },
];

export const weeklyExecutionPlan = [
  {
    phase: 'Weeks 1–2',
    badge: 'NOW',
    summary:
      'Track onboarding, publish comparison pages and start contacting companies and partners.',
    links: [
      { label: 'Twilio draft (Card 1)', url: '/geo-audit', internalRoute: '/geo-audit' as const },
      {
        label: '10 companies (Card 2)',
        url: '/outbound-engine',
        internalRoute: '/outbound-engine' as const,
      },
    ] satisfies SourceLink[],
  },
  {
    phase: 'Weeks 3–4',
    badge: 'NEXT',
    summary: 'Add developer examples, launch publicly and turn partner calls into trials.',
    links: [
      { label: 'AgentPhone GitHub', url: 'https://github.com/AgentPhone-AI' },
      {
        label: 'Sub-accounts guide',
        url: 'https://agentphone.ai/blog/sub-accounts-multi-tenant-sms',
      },
    ] satisfies SourceLink[],
  },
];

export const openQuestions: SharpQuestion[] = [
  {
    id: 'q1',
    question: 'Which customers bring in the most money?',
    whyItMatters:
      'Shows whether revenue clusters in voice/vertical AI startups, coding-agent devs, or iMessage products so outbound targets the right group first.',
    source: {
      label: 'TechCrunch (7.5k · 25% paid)',
      url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
    },
  },
  {
    id: 'q2',
    question: 'Which gets used most: calls, SMS or iMessage?',
    whyItMatters:
      'Shows which capability drives the 50M+ monthly calls and texts so your messaging and onboarding lead with it.',
    source: {
      label: 'Seed Post (50M+ / 30d)',
      url: 'https://agentphone.ai/blog/seed-round',
    },
  },
  {
    id: 'q3',
    question: 'Where do free users get stuck?',
    whyItMatters:
      'Shows whether unpaid accounts stall on webhook setup, the 48-hour carrier approval, or using up the $5 credit.',
    source: {
      label: 'Seed Post (~48h approvals)',
      url: 'https://agentphone.ai/blog/seed-round',
    },
  },
  {
    id: 'q4',
    question: 'How often do buyers mention Twilio Agent Connect?',
    whyItMatters:
      'Checks what migrating teams ask about Twilio Agent Connect so your comparison page answers the real objections.',
    source: {
      label: 'TechCrunch (Twilio Agent Connect)',
      url: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
    },
  },
  {
    id: 'q5',
    question: 'What stops platforms from becoming partners?',
    whyItMatters:
      'Shows whether vertical AI platforms stall on rates, compliance rules, or migration effort.',
    source: {
      label: 'Sub-accounts guide',
      url: 'https://agentphone.ai/blog/sub-accounts-multi-tenant-sms',
    },
  },
];

export const callAgenda = {
  headline: "What I'd like to cover in 15 minutes",
  narrative:
    'With 7,500 customers (about 25% paying) and 50M+ calls and texts in 30 days, here is what 15 minutes covers:',
  slots: [
    {
      time: '5 minutes',
      title: 'Your paying customers',
      detail: 'Which customer group brings in the most revenue today.',
    },
    {
      time: '5 minutes',
      title: 'My audit and company list',
      detail: 'Walk through the 60 AI answers and the 10 checked companies.',
    },
    {
      time: '5 minutes',
      title: 'Choose one 2-week test',
      detail: 'Pick the first experiment to run and agree on the goal.',
    },
  ],
};
