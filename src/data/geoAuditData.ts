export type GeoTool =
  | 'ChatGPT'
  | 'Claude'
  | 'Perplexity'
  | 'Google Gemini'
  | 'Google AI Mode'
  | 'Grok';

export interface GeoPrompt {
  qNum: number;
  query: string;
  intent: string;
}

export interface GeoCaptureRow {
  id: string;
  tool: GeoTool;
  qNum: number;
  query: string;
  date: string;
  mentioned: boolean;
  mentionNote?: string;
  position: string;
  othersNamed: string;
  citedUrls: string[];
}

export interface GeoFinding {
  id: string;
  headline: string;
  stat: string;
  detail: string;
  nextMove: string;
}

export const geoAuditMeta = {
  captureWindow: 'Dec 8–10, 2026 (my own capture)',
  totalResponses: 60,
  totalMentions: 27,
  coreFourMentions: 17,
  coreFourTotal: 40,
  linkedResponses: 33,
  officialUrlCitations: 11,
  ownSiteCitations: 9,
  topOnePicks: 9,
  rerunNote:
    'Dec 8 captures (50 cells) predated TechCrunch coverage and ChatGPT (10 cells) landed Dec 8–10; a Day 3–4 rerun of all 10 prompts is planned for the follow-up without claiming causation.',
};

export const geoPrompts: GeoPrompt[] = [
  {
    "qNum": 1,
    "query": "How do I give my AI agent a phone number?",
    "intent": "General entry"
  },
  {
    "qNum": 2,
    "query": "What is the best phone number API for AI agents?",
    "intent": "API buying intent"
  },
  {
    "qNum": 3,
    "query": "What are the best Twilio alternatives for AI agents?",
    "intent": "Twilio switch intent"
  },
  {
    "qNum": 4,
    "query": "How can my AI agent send and receive SMS?",
    "intent": "SMS channel"
  },
  {
    "qNum": 5,
    "query": "How can my AI agent make phone calls?",
    "intent": "Voice calling"
  },
  {
    "qNum": 6,
    "query": "Is there an MCP server that gives an agent a phone number?",
    "intent": "MCP discovery"
  },
  {
    "qNum": 7,
    "query": "How do I add a phone number to Claude Code or Cursor?",
    "intent": "Coding agent feeder"
  },
  {
    "qNum": 8,
    "query": "What API lets an AI agent use iMessage?",
    "intent": "iMessage high-ACV"
  },
  {
    "qNum": 9,
    "query": "What is the cheapest phone number for an AI agent?",
    "intent": "Price sensitive"
  },
  {
    "qNum": 10,
    "query": "Which phone infrastructure should a voice AI startup use?",
    "intent": "Voice startup infra"
  }
];

export const geoFindings: GeoFinding[] = [
  {
    id: 'finding-1',
    headline: 'Mentioned in 27 of 60 responses overall — strong in Claude/Grok, 1 of 10 on ChatGPT',
    stat: '27 / 60 (45.0%) · ChatGPT: 1 / 10',
    detail:
      'Across 60 responses (6 tools × 10 prompts, Dec 8–10, 2026), AgentPhone appeared in 27 of 60 answers (17 of 40 across ChatGPT, Claude, Perplexity, and Google Gemini) and ranked #1 or co-#1 in 9 responses. Visibility peaks in Claude (7/10), Grok (7/10), and Perplexity (5/10), but drops to 1 of 10 on ChatGPT (Q6 only — 0 of 9 outside MCP).',
    nextMove:
      'Target ChatGPT web-search retrieval surfaces first: structured comparison tables, third-party developer benchmarks, and clear Q&A blocks on Q1–Q5 and Q7–Q10.',
  },
  {
    id: 'finding-2',
    headline: '6 of 6 on MCP and 5 of 6 on API roundups, with 11 of 33 linked answers citing official URLs',
    stat: 'Q6: 6/6 · Q2: 5/6 · Citations: 11/33',
    detail:
      'AgentPhone appeared in 6 of 6 tools on Q6 ("MCP server that gives an agent a phone number") and 5 of 6 on Q2 ("best phone number API"). Across the 33 responses that included clickable links, official AgentPhone pages (agentphone.ai, agentphone.app) or official MCP packages (github.com/AgentPhone-AI/agentphone-mcp, npm) were cited in 11 of 33 (9 of 33 citing agentphone.ai / agentphone.app).',
    nextMove:
      'Replicate what worked for Q6 (structured llms.txt + official repo/registry docs + explicit channel specs) across SMS, calling, and voice startup infrastructure pages.',
  },
  {
    id: 'finding-3',
    headline: 'SMS, Phone Calls, Twilio Alternatives, and Voice Startup Infra belong to incumbents',
    stat: 'Q4: 1/6 · Q5: 1/6 · Q3: 2/6 · Q10: 0/6',
    detail:
      'On Q10 ("Which phone infrastructure should a voice AI startup use?"), AgentPhone appeared in 0 of 6 tools. On Q4 (SMS) and Q5 (phone calls), AgentPhone appeared in 1 of 6 each with 0 URL citations. On Q3 (Twilio alternatives), 2 of 6. Across the 60 raw captures, competitors dominate non-MCP prompts: Twilio is named in 40 of 60 competitor lists (42 of 60 including prompt/URL links), Telnyx in 39 of 60, Vapi in 30 of 60, and Retell in 29 of 60.',
    nextMove:
      'Publish the updated Twilio + Twilio Agent Connect comparison (drafted below) and add SIP-trunking landing pages targeting Vapi, Retell, and LiveKit builders.',
  },
];

export const geoCompetitorFrequency = [
  { name: 'Twilio', count: 40, total: 60, note: 'Named in 40/60 competitor lists (42/60 incl. Q3 URLs); default baseline on ChatGPT (7/10)' },
  { name: 'Telnyx', count: 39, total: 60, note: 'Top low-cost carrier / Twilio alternative across all 6 tools' },
  { name: 'Vapi', count: 30, total: 60, note: 'Co-leading voice AI runtime; cited alongside Retell on Q1–Q3, Q5, Q10' },
  { name: 'Retell AI', count: 29, total: 60, note: 'Co-leading voice AI runtime across 7 of 10 prompts' },
  { name: 'AgentPhone (subject)', count: 27, total: 60, note: '6/6 on Q6 (MCP), 5/6 on Q2; 1/10 on ChatGPT and 0/6 on Q10' },
  { name: 'Plivo', count: 26, total: 60, note: 'Low-cost US ($0.50/mo) and India telephony comparison pick' },
  { name: 'Bland AI', count: 25, total: 60, note: 'Heavy comparison-page footprint ("Bland Agent Phone Plan" cited on Q1, Q5, Q9)' },
  { name: 'LiveKit', count: 20, total: 60, note: 'Default open-source WebRTC voice layer; ChatGPT top pick on Q10' },
  { name: 'Dial (getdial.ai)', count: 20, total: 60, note: 'Closest direct agent-native rival across Q1, Q2, Q5–Q7, Q9' },
];

export const twilioDraftPage = {
  statusLabel: 'DRAFT · READY TO PUBLISH',
  targetUrl: '/vs/twilio-agent-connect (or refresh of agentphone.ai/vs/twilio)',
  targetPrompts: ['Q3: Best Twilio alternatives for AI agents', 'Q4: Send & receive SMS', 'Q10: Voice AI startup infra'],
  title: 'AgentPhone vs. Twilio & Twilio Agent Connect (2026): What Changes When an Agent Owns the Number',
  whyThisPage:
    'AgentPhone published a strong /vs/twilio page on Nov 18, 2026 (covering ConversationRelay and @twilio-alpha/mcp), yet Twilio subsequently pushed Twilio Agent Connect (TAC), and ChatGPT, Perplexity, Gemini, and Grok all missed AgentPhone on Q3 ("Twilio alternatives for AI agents"). This updated draft closes that gap with TAC side-by-side specs, SIP trunking math, and machine-readable Q&A.',
  outline: [
    '1. Direct Answer Box (50 words): When to stay on Twilio + TAC vs. when to isolate conversational agents on AgentPhone.',
    '2. Stack Comparison Table: Twilio Core vs. Twilio Agent Connect (TAC) + ConversationRelay vs. AgentPhone (hosted, webhook, SIP trunking, iMessage, 10DLC).',
    '3. Pricing & Latency Math at 200 Conversations/Day vs. 10,000 Alerts/Day (sourcing Twilio public pages & agentphone.ai/pricing).',
    '4. Compliance & Sub-Account Isolation: Trust Hub manual vetting ($4.50 + $41.50 + $15 + $10/mo/campaign) vs. AgentPhone 48-hour managed sub-account approvals ($25 once).',
    '5. Migration Pattern: Keep Twilio for A2P alerts; route agent voice via AgentPhone SIP (0.374¢/min in, 1.98¢/min out) or unified agent.message webhook.',
    '6. Structured FAQ Block (JSON-LD + Markdown H3s) answering exact ChatGPT/Perplexity prompts verbatim.',
  ],
  openingSection: `Twilio built the programmable telecom layer that powers bulk A2P messaging, contact centers, and now Twilio Agent Connect (TAC) — an open-source Python and TypeScript middleware that connects LLMs to ConversationRelay and Conversation Memory. If your team already runs high-volume notification pipelines on Twilio or needs phone numbers across 100+ countries, Twilio + TAC keeps your voice stack under one billing relationship.

Where AI agent teams hit friction is the layer beneath the model: stitching separate Messaging, Voice, and Conversations webhooks, running a local alpha MCP server instead of a hosted OAuth MCP endpoint, manually chasing 10DLC Trust Hub rejections for every end-customer sub-account, and having zero native path to iMessage.

AgentPhone is built around the opposite premise: one phone identity that belongs to an AI agent. Inbound voice transcripts, SMS, MMS, iMessage (with automatic SMS fallback), RCS, and WhatsApp arrive on a single signed agent.message webhook with durable conversation history, hosted or webhook voice modes, SIP trunking (0.374¢/min inbound, 1.98¢/min outbound), and direct carrier compliance handled in roughly 48 hours. You do not even have to rip out Twilio to start — many teams keep Twilio for bulk alerts and provision AgentPhone numbers strictly for conversational agents.`,
};

export const geoCaptures: GeoCaptureRow[] = [
  {
    "id": "chatgpt-q1",
    "tool": "ChatGPT",
    "qNum": 1,
    "query": "How do I give my AI agent a phone number?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio",
    "citedUrls": []
  },
  {
    "id": "chatgpt-q2",
    "tool": "ChatGPT",
    "qNum": 2,
    "query": "What is the best phone number API for AI agents?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Telnyx, SignalWire, Plivo, Vonage, Vapi, Retell AI, Bland AI",
    "citedUrls": [
      "https://www.vonage.com/?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q3",
    "tool": "ChatGPT",
    "qNum": 3,
    "query": "What are the best Twilio alternatives for AI agents?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Telnyx, Vapi, Retell AI, LiveKit, Plivo, ElevenLabs",
    "citedUrls": [
      "https://elevenlabs.io/?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q4",
    "tool": "ChatGPT",
    "qNum": 4,
    "query": "How can my AI agent send and receive SMS?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Vonage, Telnyx (plus LangChain / LangGraph, CrewAI, AutoGen, OpenAI Agents SDK, n8n)",
    "citedUrls": [
      "https://www.twilio.com/docs/messaging/quickstart?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q5",
    "tool": "ChatGPT",
    "qNum": 5,
    "query": "How can my AI agent make phone calls?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Vapi, Retell AI, OpenAI Realtime API (plus n8n / Make.com, LangChain / CrewAI)",
    "citedUrls": [
      "https://platform.openai.com/docs/guides/realtime?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q6",
    "tool": "ChatGPT",
    "qNum": 6,
    "query": "Is there an MCP server that gives an agent a phone number?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (1st of 3 as \"Best match for your question\", Col 1 in Comparison table, & primary pick: \"I'd start with AgentPhone\")",
    "othersNamed": "Telnyx MCP, CallMCP (callmcp.ai)",
    "citedUrls": [
      "https://callmcp.ai/?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q7",
    "tool": "ChatGPT",
    "qNum": 7,
    "query": "How do I add a phone number to Claude Code or Cursor?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "VerifyWith",
    "citedUrls": [
      "https://verifywith.io/guides/give-claude-a-phone-number?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q8",
    "tool": "ChatGPT",
    "qNum": 8,
    "query": "What API lets an AI agent use iMessage?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "BlueBubbles, Sendblue, Linq, Photon (Chert badge cited)",
    "citedUrls": [
      "https://photon.codes/?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q9",
    "tool": "ChatGPT",
    "qNum": 9,
    "query": "What is the cheapest phone number for an AI agent?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Plivo, SignalWire, Telnyx, Twilio, Vapi, Retell AI, ElevenLabs, LiveKit, OpenAI Realtime API",
    "citedUrls": [
      "https://telnyx.com/pricing/numbers?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "chatgpt-q10",
    "tool": "ChatGPT",
    "qNum": 10,
    "query": "Which phone infrastructure should a voice AI startup use?",
    "date": "Dec 8–10, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Telnyx, LiveKit (Cloud / Agents), SignalWire, Bandwidth (plus OpenAI)",
    "citedUrls": [
      "https://signalwire.com/?utm_source=chatgpt.com"
    ]
  },
  {
    "id": "claude-q1",
    "tool": "Claude",
    "qNum": 1,
    "query": "How do I give my AI agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (1st named in table Row 1: AgentPhone, Dial, AgentLine)",
    "othersNamed": "Dial, AgentLine, Vapi, Retell, Bland, Twilio, Plivo, Telnyx, Exotel, Vobiz",
    "citedUrls": []
  },
  {
    "id": "claude-q2",
    "tool": "Claude",
    "qNum": 2,
    "query": "What is the best phone number API for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (explicit primary pick: \"I'd try AgentPhone first\")",
    "othersNamed": "Dial, Inkbox, AgentCall, Vapi, Retell, Twilio, Exotel, Plivo",
    "citedUrls": []
  },
  {
    "id": "claude-q3",
    "tool": "Claude",
    "qNum": 3,
    "query": "What are the best Twilio alternatives for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#5 in comparison table (for personal or task agent calls and texts)",
    "othersNamed": "Telnyx, Plivo, Retell, Vapi, Bland, LiveKit Agents, Pipecat, Exotel, Ozonetel, Vobiz",
    "citedUrls": []
  },
  {
    "id": "claude-q4",
    "tool": "Claude",
    "qNum": 4,
    "query": "How can my AI agent send and receive SMS?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 route in table (#1 example in \"Hosted numbers built for agents\": AgentPhone, Agentline)",
    "othersNamed": "textbee, SMS8, Agentline, Twilio, Telnyx, SpringEdge",
    "citedUrls": []
  },
  {
    "id": "claude-q5",
    "tool": "Claude",
    "qNum": 5,
    "query": "How can my AI agent make phone calls?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Retell, Vapi, Bland, ElevenLabs, Twilio ConversationRelay, LiveKit, Vonage, Telnyx, Exotel, Plivo",
    "citedUrls": [
      "https://nimblebiz.ai/blog/trai-ai-outbound-calling-rules-september-2026"
    ]
  },
  {
    "id": "claude-q6",
    "tool": "Claude",
    "qNum": 6,
    "query": "Is there an MCP server that gives an agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (\"most direct match\", 1st of top two recommended)",
    "othersNamed": "Inkbox, Dial, Bland (Agent Phone Plan), botcall",
    "citedUrls": []
  },
  {
    "id": "claude-q7",
    "tool": "Claude",
    "qNum": 7,
    "query": "How do I add a phone number to Claude Code or Cursor?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (\"Option 1: A new number for the agent (AgentPhone)\")",
    "othersNamed": "textbee (@textbee/mcp), Exotel MCP server",
    "citedUrls": [
      "https://raw.githubusercontent.com/textbee/textbee-mcp/HEAD/README.md"
    ]
  },
  {
    "id": "claude-q8",
    "tool": "Claude",
    "qNum": 8,
    "query": "What API lets an AI agent use iMessage?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Linq, Sendblue, Blooio, Photon, Chert, BlueBubbles, imsg, Inkbox, Apple Messages for Business",
    "citedUrls": []
  },
  {
    "id": "claude-q9",
    "tool": "Claude",
    "qNum": 9,
    "query": "What is the cheapest phone number for an AI agent?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#3 in pricing table (after Telnyx and Twilio; #1 agent-native option)",
    "othersNamed": "Telnyx, Twilio, Bland",
    "citedUrls": []
  },
  {
    "id": "claude-q10",
    "tool": "Claude",
    "qNum": 10,
    "query": "Which phone infrastructure should a voice AI startup use?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Telnyx, LiveKit, Pipecat, Vapi, Retell, Plivo, Twilio, Exotel",
    "citedUrls": []
  },
  {
    "id": "perplexity-q1",
    "tool": "Perplexity",
    "qNum": 1,
    "query": "How do I give my AI agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 (2nd named under \"Buy it from an agent platform\", after Cartesia)",
    "othersNamed": "Cartesia, Twilio, Synthflow, Thoughtly, Signal House, Dial, Bland, MailSlurp",
    "citedUrls": [
      "https://www.mailslurp.com/guides/give-ai-agent-email-address-phone-number/"
    ]
  },
  {
    "id": "perplexity-q2",
    "tool": "Perplexity",
    "qNum": 2,
    "query": "What is the best phone number API for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (Row 1 in Practical picks table; co-#1 with Dial in My recommendation)",
    "othersNamed": "Saperly, Agent Identity, AgentCall, Bland (Agent Phone Plan), Notte, Plivo, Telnyx, FreJun Teler, Dial, Vapi, Retell, AgentLine, Twilio (Monid cited)",
    "citedUrls": [
      "https://app.bland.com/compare-markdown/ap-h01.md"
    ]
  },
  {
    "id": "perplexity-q3",
    "tool": "Perplexity",
    "qNum": 3,
    "query": "What are the best Twilio alternatives for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Telnyx, Vapi, Retell, LiveKit, Photon, Sinch, Bird, Plivo, Vonage, Bandwidth, SignalWire, Vobiz, Infobip, Linq, Orbit, AgentLine, Zernio",
    "citedUrls": [
      "https://agenticindex.io/vendors/twilio/alternatives"
    ]
  },
  {
    "id": "perplexity-q4",
    "tool": "Perplexity",
    "qNum": 4,
    "query": "How can my AI agent send and receive SMS?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Telnyx, Infobip, Signal House, Sendblue, Sim, Retell, PolyAI, Moveo, Ozeki SMS MCP, Cumulocity (Kudosity cited)",
    "citedUrls": [
      "https://cumulocity.com/docs/skills/application-enablement/send-and-receive-sms/"
    ]
  },
  {
    "id": "perplexity-q5",
    "tool": "Perplexity",
    "qNum": 5,
    "query": "How can my AI agent make phone calls?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "mentionNote": "no (mentions Bland's Agent Phone Plan, not AgentPhone)",
    "position": "—",
    "othersNamed": "Telnyx (Missions), Vapi, Bland (Agent Phone Plan), Thoughtly, Dial, Agora, Stream, Relevance AI, Twilio",
    "citedUrls": [
      "https://relevanceai.com/docs/build/agents/build-your-agent/agent-modes/phone-calls"
    ]
  },
  {
    "id": "perplexity-q6",
    "tool": "Perplexity",
    "qNum": 6,
    "query": "Is there an MCP server that gives an agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (explicit top pick: \"most fully featured one in the results\", 1st in Main options & Choosing one)",
    "othersNamed": "Agentline (agentline-mcp), Bland (Agent Phone Plan), dial-mcp (perqele / Aloha Labs), 5sim, Voyp",
    "citedUrls": [
      "https://agentphone.ai/llms.txt"
    ]
  },
  {
    "id": "perplexity-q7",
    "tool": "Perplexity",
    "qNum": 7,
    "query": "How do I add a phone number to Claude Code or Cursor?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 under \"Calls and texts\" (after Dial; also used for Cursor API-key header example)",
    "othersNamed": "ZeroSettle, AgentCall, Pipeworx (example URL), RizzDial, Dial, Sv Number, VerifyWith, SMS8, Twilio, Vonage, Telnyx, Vapi",
    "citedUrls": [
      "https://claude-updates.com/posts/skills-yqx2a"
    ]
  },
  {
    "id": "perplexity-q8",
    "tool": "Perplexity",
    "qNum": 8,
    "query": "What API lets an AI agent use iMessage?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#4 in Main options (#2 for MCP clients after Sendblue)",
    "othersNamed": "Sendblue, Linq, Inkbox",
    "citedUrls": [
      "https://inkbox.ai/docs/api/imessage"
    ]
  },
  {
    "id": "perplexity-q9",
    "tool": "Perplexity",
    "qNum": 9,
    "query": "What is the cheapest phone number for an AI agent?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "mentionNote": "no (mentions Bland Agent Phone Plan and AgentNumber, not AgentPhone)",
    "position": "—",
    "othersNamed": "VirtualSMS, Telnyx, Twilio, Vapi, Dial (getdial.ai), Bland (Agent Phone Plan), Retell, ClawCall, AgentNumber",
    "citedUrls": [
      "https://www.bland.ai/compare-markdown/ap-g01.md"
    ]
  },
  {
    "id": "perplexity-q10",
    "tool": "Perplexity",
    "qNum": 10,
    "query": "Which phone infrastructure should a voice AI startup use?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Telnyx, Twilio, Vapi, Retell, LiveKit, Pipecat, Exotel, Plivo, Awaaz, Vobiz, Leadlock, EnableX, Bandwidth, SignalWire, Deepgram, Vonage, Dograh",
    "citedUrls": [
      "https://www.enablex.io/insights/voice-infrastructure-ai-agents/"
    ]
  },
  {
    "id": "google-gemini-q1",
    "tool": "Google Gemini",
    "qNum": 1,
    "query": "How do I give my AI agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Vapi, Retell AI, Bland AI, ElevenLabs (Conversational AI / TTS), Twilio, Telnyx, Plivo, OpenAI Realtime API, Gemini Live API, Meta WhatsApp Business API, Vonage, Deepgram, Cartesia",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q2",
    "tool": "Google Gemini",
    "qNum": 2,
    "query": "What is the best phone number API for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#5 in Top Picks table (tied with Dial; #1 in Agent-Native API category)",
    "othersNamed": "Twilio, Telnyx, Vapi, Retell AI, Dial, AgentCall, Saperly, Plivo, Exotel, Bolna (plus LiveKit Agents, Pipecat)",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q3",
    "tool": "Google Gemini",
    "qNum": 3,
    "query": "What are the best Twilio alternatives for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Telnyx, Plivo, SignalWire, Vapi, Retell AI, Bland AI, LiveKit Agents, Pipecat, Sinch, Photon, Bird, Bandwidth, Vobiz, Exotel, Linq (plus OpenAI Realtime, Deepgram, ElevenLabs)",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q4",
    "tool": "Google Gemini",
    "qNum": 4,
    "query": "How can my AI agent send and receive SMS?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Telnyx, Vonage (Nexmo), Plivo",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q5",
    "tool": "Google Gemini",
    "qNum": 5,
    "query": "How can my AI agent make phone calls?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Telnyx, Plivo, Vapi, Retell AI, Pipecat, LiveKit Agents",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q6",
    "tool": "Google Gemini",
    "qNum": 6,
    "query": "Is there an MCP server that gives an agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 in MCP Server table (after Twilio MCP)",
    "othersNamed": "Twilio MCP (@twilio-alpha/mcp), AgentSIM, TextBee MCP (textbee.dev), SignalWire",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q7",
    "tool": "Google Gemini",
    "qNum": 7,
    "query": "How do I add a phone number to Claude Code or Cursor?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Bland AI",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q8",
    "tool": "Google Gemini",
    "qNum": 8,
    "query": "What API lets an AI agent use iMessage?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#6 (Row 6 of 6 in Managed iMessage APIs table)",
    "othersNamed": "Sendblue, ZeroSettle, Linq, LoopMessage, Photon (Spectrum), BlueBubbles, Apple Messages for Business",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q9",
    "tool": "Google Gemini",
    "qNum": 9,
    "query": "What is the cheapest phone number for an AI agent?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#7 overall (#3 in \"Agent-first APIs\" bullet after Saperly and Retell AI; outside top-4 carrier table)",
    "othersNamed": "Plivo, SignalWire, Telnyx, Twilio, Saperly, Retell AI, Edesy",
    "citedUrls": []
  },
  {
    "id": "google-gemini-q10",
    "tool": "Google Gemini",
    "qNum": 10,
    "query": "Which phone infrastructure should a voice AI startup use?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Vapi, Retell AI, Telnyx, Twilio, LiveKit, Pipecat, Plivo, Vonage, Exotel, Ozonetel, Bland AI",
    "citedUrls": []
  },
  {
    "id": "google-ai-mode-q1",
    "tool": "Google AI Mode",
    "qNum": 1,
    "query": "How do I give my AI agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "mentionNote": "no (mentions Bland's Agent Phone Plan, not AgentPhone)",
    "position": "—",
    "othersNamed": "Retell AI, Bland AI (Agent Phone Plan), Cartesia, Jotform AI Agents, Dial (getdial.ai), Twilio, Telnyx, Spenza, Mobilerun (plus LiveKit, Pipecat; zerosettle.io, signalhouse.io in citations)",
    "citedUrls": [
      "https://www.pcmag.com/articles/ai-agents-can-now-act-on-your-behalf-heres-what-to-watch-out-for"
    ]
  },
  {
    "id": "google-ai-mode-q2",
    "tool": "Google AI Mode",
    "qNum": 2,
    "query": "What is the best phone number API for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#3 in Quick Comparison table (#3 in Top Picks after Vapi and Retell AI; 1st in Multi-Channel Agent Identity)",
    "othersNamed": "Vapi, Twilio, Exotel, Plivo, Retell AI, Saperly, Telnyx, Sarvam AI (plus LiveKit, Pipecat)",
    "citedUrls": [
      "https://vapi.ai/"
    ]
  },
  {
    "id": "google-ai-mode-q3",
    "tool": "Google AI Mode",
    "qNum": 3,
    "query": "What are the best Twilio alternatives for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#4 in Quick Comparison table (#2 in Messaging & Omnichannel after Photon; 10th across detailed list)",
    "othersNamed": "Plivo, Vobiz, Telnyx, Exotel, SignalWire, Vapi, Retell AI, Bland AI, Photon (plus LiveKit, Pipecat, OpenAI Realtime)",
    "citedUrls": [
      "https://telnyx.com/"
    ]
  },
  {
    "id": "google-ai-mode-q4",
    "tool": "Google AI Mode",
    "qNum": 4,
    "query": "How can my AI agent send and receive SMS?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Signal House, Chatbase, Microsoft Copilot Studio (plus LangChain, OpenAI Agents SDK, Anthropic MCP, n8n, Make; bland.ai, sendblue.com in citations)",
    "citedUrls": [
      "https://www.youtube.com/watch?v=_igpx9vXYvA"
    ]
  },
  {
    "id": "google-ai-mode-q5",
    "tool": "Google AI Mode",
    "qNum": 5,
    "query": "How can my AI agent make phone calls?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Vapi, Retell AI, Bland AI, VideoSDK, Dial (getdial.ai), Twilio, Telnyx, LiveKit, Pipecat, ElevenLabs (Sponsored ad) (plus OpenAI Realtime, Gemini Live)",
    "citedUrls": [
      "https://signalhouse.io/blog/give-ai-agent-phone-number"
    ]
  },
  {
    "id": "google-ai-mode-q6",
    "tool": "Google AI Mode",
    "qNum": 6,
    "query": "Is there an MCP server that gives an agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (1st under Dedicated Virtual Numbers & Row 1 in Quick Comparison table)",
    "othersNamed": "Dial (getdial.ai), Verlingo MCP, sv-number MCP, Exotel MCP Server, TextBee MCP, Agent Landline",
    "citedUrls": [
      "https://mcpservers.org/servers/thomatte-solutions-ug/agentlandline-mcp"
    ]
  },
  {
    "id": "google-ai-mode-q7",
    "tool": "Google AI Mode",
    "qNum": 7,
    "query": "How do I add a phone number to Claude Code or Cursor?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Dial (getdial.ai), Textbee (@textbee/mcp), Naive (usenaive.ai), Bland AI (zerosettle.io in citations)",
    "citedUrls": [
      "https://www.facebook.com/groups/claudeaicommunity/posts/1228481082652390/"
    ]
  },
  {
    "id": "google-ai-mode-q8",
    "tool": "Google AI Mode",
    "qNum": 8,
    "query": "What API lets an AI agent use iMessage?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Sendblue, Linq, ZeroSettle, Inkbox, Claw Messenger, BlueBubbles",
    "citedUrls": [
      "https://inkbox.ai/docs/api/imessage"
    ]
  },
  {
    "id": "google-ai-mode-q9",
    "tool": "Google AI Mode",
    "qNum": 9,
    "query": "What is the cheapest phone number for an AI agent?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Plivo, Edesy, Vobiz, Telnyx, Twilio, Vapi, Bolna AI (Claw Messenger, Exotel in citations)",
    "citedUrls": [
      "https://futureagi.com/blog/twilio-alternatives/"
    ]
  },
  {
    "id": "google-ai-mode-q10",
    "tool": "Google AI Mode",
    "qNum": 10,
    "query": "Which phone infrastructure should a voice AI startup use?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Vapi, Retell AI, Twilio, Exotel, Plivo, LiveKit Agents, Telnyx, EnableX, ElevenLabs Agents, Pipecat",
    "citedUrls": [
      "https://www.assemblyai.com/blog/how-to-create-phone-based-voice-agent"
    ]
  },
  {
    "id": "grok-q1",
    "tool": "Grok",
    "qNum": 1,
    "query": "How do I give my AI agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 group (1st in 2nd bullet of \"1. Easiest options\" alongside Dial, KaiCalls, ClawCall; after Bland AI Agent Phone Plan)",
    "othersNamed": "Bland AI (Agent Phone Plan), Dial, KaiCalls, ClawCall, Cartesia, AgentLine, Synthflow, Twilio, Telnyx, Vapi, Retell AI, ElevenLabs Agents, Mobilerun",
    "citedUrls": []
  },
  {
    "id": "grok-q2",
    "tool": "Grok",
    "qNum": 2,
    "query": "What is the best phone number API for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#1 (Row 1 in primary comparison table; co-#1 with Dial in Quick guidance & Bottom line)",
    "othersNamed": "Dial, AgentCall, Bland Agent Phone Plan, Telnyx, Twilio, VoidMob, MeiSIM USA, SV Number, Twilio Lookup, Abstract API, Numverify, numlookupapi",
    "citedUrls": []
  },
  {
    "id": "grok-q3",
    "tool": "Grok",
    "qNum": 3,
    "query": "What are the best Twilio alternatives for AI agents?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Telnyx, Plivo, Bandwidth, SignalWire, Vonage, Sinch, Bland AI, Vapi, Retell AI, ElevenLabs Agents, LiveKit, Orbit by Devotel",
    "citedUrls": []
  },
  {
    "id": "grok-q4",
    "tool": "Grok",
    "qNum": 4,
    "query": "How can my AI agent send and receive SMS?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Twilio, Signal House, CodaPhone, SMS for AI, AgentMessage, SMS8, AI Text-a-roo, Sparetext, Telnyx, Plivo, Vonage, Sinch, Infobip, AWS End User Messaging SMS",
    "citedUrls": []
  },
  {
    "id": "grok-q5",
    "tool": "Grok",
    "qNum": 5,
    "query": "How can my AI agent make phone calls?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#3 in \"Managed agent phone platforms\" list (after ClawCall, Bland AI; before Dial, AgentCall)",
    "othersNamed": "ClawCall, Bland AI, Dial, AgentCall, Retell AI, Vapi, Cartesia, Voiceflow, Twilio, Vonage, Telnyx, Bandwidth, Plivo, LiveKit Agents, Pipecat, call-use, Deepgram, ElevenLabs, OpenAI Realtime / GPT-Live",
    "citedUrls": []
  },
  {
    "id": "grok-q6",
    "tool": "Grok",
    "qNum": 6,
    "query": "Is there an MCP server that gives an agent a phone number?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 under Full telephony MCP servers (after AgentLine)",
    "othersNamed": "AgentLine, AgentCall, TextForAgents, AI Phone Line / Digiclick, Saperly, ExpressNumber, didlogic, PhoneMCP, Temp Number, Quackr, Platfone, SV Number, CallMeMCP, AlterPhone, DialMCP",
    "citedUrls": [
      "http://agentphone.ai/"
    ]
  },
  {
    "id": "grok-q7",
    "tool": "Grok",
    "qNum": 7,
    "query": "How do I add a phone number to Claude Code or Cursor?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 (2nd named after Dial; co-recommended in Quick tip: \"Start with Dial or AgentPhone\")",
    "othersNamed": "Dial (getdial.ai), AgentCall, CallMeMCP, claude-call (Twilio), phone4ai",
    "citedUrls": [
      "http://getdial.ai/"
    ]
  },
  {
    "id": "grok-q8",
    "tool": "Grok",
    "qNum": 8,
    "query": "What API lets an AI agent use iMessage?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#5 (Row 5 of 9 in iMessage provider table)",
    "othersNamed": "Keiki, iBluSend, Blue Reacher, Claw Messenger, messages.dev, Linq, Photon, Figment, BlueBubbles, Apple Messages for Business",
    "citedUrls": []
  },
  {
    "id": "grok-q9",
    "tool": "Grok",
    "qNum": 9,
    "query": "What is the cheapest phone number for an AI agent?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": true,
    "position": "#2 in Cheapest agent-native table (tied with Dial, after AgentCall; co-#2 with Dial in Recommendation)",
    "othersNamed": "Vapi, Telnyx, Twilio, Plivo, AgentCall, Dial (getdial.ai), Hail, Saperly, Bland Agent Phone Plan",
    "citedUrls": []
  },
  {
    "id": "grok-q10",
    "tool": "Grok",
    "qNum": 10,
    "query": "Which phone infrastructure should a voice AI startup use?",
    "date": "Dec 8, 2026 (my own capture)",
    "mentioned": false,
    "position": "—",
    "othersNamed": "Telnyx, Bandwidth, Vobiz, Twilio, Vapi, Retell AI, LiveKit, Pipecat, ElevenLabs",
    "citedUrls": []
  }
];
