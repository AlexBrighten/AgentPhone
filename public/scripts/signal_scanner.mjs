#!/usr/bin/env node
/**
 * AgentPhone Signal-Based Outbound Scanner (Public Signals Only)
 *
 * Pulls company-level buying triggers from three public sources (zero private data):
 *   1. Public Ashby job boards for open Voice AI / telephony / SIP / Twilio / LiveKit roles
 *   2. Public GitHub org repos integrating Twilio, Telnyx, or SIP with voice/agent tooling
 *   3. Public YC directory (yc-oss API) for active, hiring Voice AI & phone-agent startups
 *
 * Usage:
 *   node scripts/signal_scanner.mjs
 *   node scripts/signal_scanner.mjs --json
 */

const USER_AGENT = 'AgentPhone-GTM-Signal-Scanner/1.0';
const AS_JSON = process.argv.includes('--json');

const ASHBY_TARGET_SLUGS = [
  'owner',
  'phonely',
  'simple-ai',
  'salient',
  'veritus',
  'clarion',
  'bolna',
  'flai',
  'prosper',
];

const GITHUB_QUERIES = [
  '"telnyx" "twilio" voice OR agent in:readme fork:false stars:>20',
  '"twilio" "telnyx" "sip" roomkit OR pipecat OR patter in:readme,description fork:false stars:>10',
  '"telnyx" "linq" OR "twilio" "mcp" agent in:readme fork:false stars:>5',
];

const EXCLUDED_DIRECT_COMPETITORS = new Set(['bland-ai', 'retell-ai', 'vapi', 'agentphone']);

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, ...headers } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchText(url, headers = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, ...headers } });
  return res.ok ? res.text() : '';
}

function buildCompanyPitch(company, signalType, signal) {
  if (/GetStream/i.test(company)) {
    return `Saw GetStream/Agents splits SMS (Telnyx) and iMessage (Linq) across separate connectors. AgentPhone exposes SMS, iMessage, RCS, WhatsApp, and voice on one webhook—happy to contribute a unified connector PR.`;
  }
  if (signalType === 'github_repo') {
    return `Noticed ${company} already wires Twilio/Telnyx in open-source code. AgentPhone offers one agent.message webhook, handled 48h 10DLC ($25 once), and SIP trunking (0.374¢/min in)—worth a quick adapter PR or example?`;
  }
  if (/LiveKit|SIP/i.test(signal)) {
    return `Saw ${company} scaling LiveKit/SIP voice infrastructure. AgentPhone pairs with existing voice stacks via SIP trunking (1.98¢/min out) and isolates per-customer 10DLC sub-accounts—happy to drop a $5 sandbox key.`;
  }
  return `Saw ${company} scaling AI phone workflows in public listings. AgentPhone handles US/CA/UK numbers, 48h 10DLC approvals, and per-customer sub-accounts on one API—happy to send a $5 sandbox key to benchmark.`;
}

function scoreAshbyJob(job) {
  const title = job.title || '';
  const desc = job.descriptionPlain || '';
  const blob = `${title}\n${desc}`;
  if (/support representative|office manager/i.test(title)) return { score: 0, hits: [] };

  const hits = ['twilio', 'telnyx', 'livekit', 'sip', 'telephony', 'voice ai'].filter((kw) =>
    new RegExp(`\\b${kw}\\b`, 'i').test(blob)
  );
  let score = 0;
  if (/voice ai|telephony|infrastructure|backend|fullstack|product manager/i.test(title)) score += 3;
  if (/voice ai/i.test(title)) score += 4;
  if (hits.includes('twilio') || hits.includes('telnyx')) score += 4;
  if (hits.includes('livekit') || hits.includes('sip')) score += 3;
  if (hits.includes('telephony')) score += 2;
  return { score, hits };
}

async function scanAshbyJobs() {
  const rows = [];
  for (const slug of ASHBY_TARGET_SLUGS) {
    try {
      const board = await fetchJson(`https://api.ashbyhq.com/posting-api/job-board/${slug}`);
      const ranked = (board.jobs || [])
        .map((job) => ({ job, ...scoreAshbyJob(job) }))
        .filter((x) => x.score >= 3 && x.hits.length > 0)
        .sort((a, b) => b.score - a.score);

      if (ranked.length === 0) continue;
      const { job, hits } = ranked[0];
      const companyName =
        slug === 'owner'
          ? 'Owner.com'
          : slug.replace(/(^|-)([a-z])/g, (_, p, c) => (p ? ' ' : '') + c.toUpperCase());

      const oneLineSignal = `Open "${job.title}" posting cites ${hits.join(', ')}.`;
      rows.push({
        company: companyName,
        signalType: 'job_post',
        sourceUrl: job.jobUrl,
        oneLineSignal,
        confidence: hits.some((h) => ['twilio', 'telnyx', 'livekit', 'sip', 'telephony'].includes(h))
          ? 'verified'
          : 'likely',
        pitch: buildCompanyPitch(companyName, 'job_post', oneLineSignal),
        capturedAt: new Date().toISOString().slice(0, 10),
      });
    } catch (err) {
      if (!AS_JSON) console.error(`[ashby:${slug}] skipped: ${err.message}`);
    }
  }
  return rows;
}

async function scanGitHubRepos() {
  const rows = [];
  const seen = new Set();
  for (const q of GITHUB_QUERIES) {
    try {
      const data = await fetchJson(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&per_page=8`,
        { Accept: 'application/vnd.github+json' }
      );
      for (const repo of data.items || []) {
        if (repo.owner?.type !== 'Organization' || seen.has(repo.full_name)) continue;
        if (/awesome-/i.test(repo.name)) continue;
        seen.add(repo.full_name);

        const readme = await fetchText(`https://api.github.com/repos/${repo.full_name}/readme`, {
          Accept: 'application/vnd.github.raw+json',
        });
        const providers = ['Twilio', 'Telnyx', 'SIP', 'Linq'].filter((p) =>
          new RegExp(`\\b${p}\\b`, 'i').test(`${repo.description || ''} ${readme}`)
        );
        if (providers.length === 0) continue;

        const oneLineSignal = `GitHub org repo ${repo.full_name} (★${repo.stargazers_count}) integrates ${providers.join(', ')}.`;
        rows.push({
          company: repo.owner.login,
          signalType: 'github_repo',
          sourceUrl: repo.html_url,
          oneLineSignal,
          confidence: providers.includes('Twilio') || providers.includes('Telnyx') ? 'verified' : 'likely',
          pitch: buildCompanyPitch(repo.owner.login, 'github_repo', oneLineSignal),
          capturedAt: new Date().toISOString().slice(0, 10),
        });
      }
    } catch (err) {
      if (!AS_JSON) console.error(`[github] skipped: ${err.message}`);
    }
  }
  return rows;
}

async function scanYcDirectory() {
  const rows = [];
  const recentBatches = new Set([
    'Winter 2023', 'Summer 2023',
    'Winter 2024', 'Summer 2024', 'Fall 2024',
    'Winter 2025', 'Spring 2025', 'Summer 2025', 'Fall 2025',
    'Winter 2026', 'Spring 2026', 'Summer 2026', 'Fall 2026',
  ]);
  const all = await fetchJson('https://yc-oss.github.io/api/companies/all.json');
  for (const c of all) {
    if (c.status !== 'Active' || !c.isHiring || EXCLUDED_DIRECT_COMPETITORS.has(c.slug)) continue;
    if (!recentBatches.has(c.batch)) continue;
    const text = `${c.one_liner || ''} ${c.long_description || ''} ${(c.tags || []).join(' ')}`;
    if (!/voice ai|voice agent|ai voice|phone call|phone agent|ai receptionist|phone ai|telephony/i.test(text)) continue;

    const oneLineSignal = `YC ${c.batch} (hiring) — "${c.one_liner}"`;
    rows.push({
      company: c.name,
      signalType: 'yc_directory',
      sourceUrl: c.url,
      oneLineSignal,
      confidence: /phone|voice/i.test(c.one_liner || '') ? 'verified' : 'likely',
      pitch: buildCompanyPitch(c.name, 'yc_directory', oneLineSignal),
      capturedAt: new Date().toISOString().slice(0, 10),
    });
  }
  return rows;
}

async function main() {
  const [jobs, repos, yc] = await Promise.all([
    scanAshbyJobs(),
    scanGitHubRepos(),
    scanYcDirectory(),
  ]);

  const combined = [...jobs, ...repos, ...yc];
  if (AS_JSON) {
    console.log(JSON.stringify({ generatedAt: new Date().toISOString(), count: combined.length, rows: combined }, null, 2));
    return;
  }

  console.log(`AgentPhone Signal Scanner — ${new Date().toISOString().slice(0, 10)}`);
  console.log(`Found ${combined.length} company-level signals (jobs=${jobs.length}, github=${repos.length}, yc=${yc.length})\n`);
  for (const r of combined.slice(0, 20)) {
    console.log(`[${r.confidence.toUpperCase()}] ${r.company} (${r.signalType})`);
    console.log(`  Source: ${r.sourceUrl}`);
    console.log(`  Signal: ${r.oneLineSignal}`);
    console.log(`  Pitch : ${r.pitch}\n`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
