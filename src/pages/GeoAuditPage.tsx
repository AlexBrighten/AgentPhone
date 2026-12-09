import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  RotateCcw,
  Search,
} from 'lucide-react';
import { CopyLinkButton } from '../components/CopyLinkButton';
import {
  geoAuditMeta,
  geoCaptures,
  geoCompetitorFrequency,
  geoFindings,
  geoPrompts,
  twilioDraftPage,
  type GeoTool,
} from '../data/geoAuditData';
import type { AppRoute } from '../lib/router';

interface GeoAuditPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const tools: ('All' | GeoTool)[] = [
  'All',
  'ChatGPT',
  'Claude',
  'Perplexity',
  'Google Gemini',
  'Google AI Mode',
  'Grok',
];

export function GeoAuditPage({ onNavigate }: GeoAuditPageProps) {
  const [toolFilter, setToolFilter] = useState<'All' | GeoTool>('All');
  const [qFilter, setQFilter] = useState<number | 'All'>('All');
  const [mentionFilter, setMentionFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPromptList, setShowPromptList] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return geoCaptures.filter((row) => {
      if (toolFilter !== 'All' && row.tool !== toolFilter) return false;
      if (qFilter !== 'All' && row.qNum !== qFilter) return false;
      if (mentionFilter === 'yes' && !row.mentioned) return false;
      if (mentionFilter === 'no' && row.mentioned) return false;
      if (q) {
        const haystack = [
          row.tool,
          row.query,
          row.position,
          row.othersNamed,
          ...row.citedUrls,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [toolFilter, qFilter, mentionFilter, searchQuery]);

  const filteredMentions = useMemo(
    () => filteredRows.filter((r) => r.mentioned).length,
    [filteredRows]
  );

  const filteredRate =
    filteredRows.length > 0 ? Math.round((filteredMentions / filteredRows.length) * 100) : 0;

  const hasFilters =
    toolFilter !== 'All' || qFilter !== 'All' || mentionFilter !== 'all' || searchQuery !== '';

  const handleCopyDraft = async () => {
    const text = [
      `# ${twilioDraftPage.title}`,
      '',
      '## Outline',
      ...twilioDraftPage.outline,
      '',
      '## Opening Section',
      twilioDraftPage.openingSection,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard blocked in non-secure contexts
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Top breadcrumb + Copy link */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-[#4ade80]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to overview
        </a>
        <div className="flex items-center gap-2">
          <span className="rounded border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
            {geoAuditMeta.captureWindow}
          </span>
          <CopyLinkButton compact />
        </div>
      </div>

      {/* Header */}
      <header className="mt-6 border-b border-white/[0.08] pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          Card 01 / GEO &amp; Search Visibility Audit
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Where AgentPhone shows up across 60 live AI answers
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          Six AI assistants asked the same 10 buying questions (<span className="font-mono">60</span>{' '}
          responses total, <span className="font-mono">Dec 8–10, 2026</span>, my own capture). Every
          summary count below is derived directly from the 60-row table on this page.{' '}
          <span className="text-zinc-400">{geoAuditMeta.rerunNote}</span>
        </p>

        {/* Verified stat strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="font-mono text-2xl font-bold text-white tabular-nums">
              {geoAuditMeta.totalMentions} / {geoAuditMeta.totalResponses}
            </div>
            <div className="mt-1 font-mono text-[11px] text-[#4ade80]">
              Overall mentions (45.0%)
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Appeared on 9 of 10 prompts (all except Q10); 17/40 across ChatGPT, Claude, Perplexity,
              Gemini.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="font-mono text-2xl font-bold text-white tabular-nums">1 / 10</div>
            <div className="mt-1 font-mono text-[11px] text-zinc-300">ChatGPT mention rate</div>
            <p className="mt-1 text-xs text-zinc-400">
              Ranked #1 on Q6 (MCP), but 0 of 9 across general, SMS, voice, Twilio-alt, and
              iMessage prompts.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="font-mono text-2xl font-bold text-white tabular-nums">
              {geoAuditMeta.officialUrlCitations} / {geoAuditMeta.linkedResponses}
            </div>
            <div className="mt-1 font-mono text-[11px] text-[#4ade80]">
              Linked AI answers citing AgentPhone
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              {geoAuditMeta.ownSiteCitations}/33 cited agentphone.ai/.app; 2 more cited GitHub/npm
              MCP repo.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="font-mono text-2xl font-bold text-white tabular-nums">
              {geoAuditMeta.topOnePicks} / {geoAuditMeta.totalResponses}
            </div>
            <div className="mt-1 font-mono text-[11px] text-[#4ade80]">#1 or co-#1 picks</div>
            <p className="mt-1 text-xs text-zinc-400">
              Top recommendation on Claude (4×), Perplexity (2×), ChatGPT (Q6), Google AI Mode
              (Q6), and Grok (Q2).
            </p>
          </div>
        </div>
      </header>

      {/* Three Findings */}
      <section className="border-b border-white/[0.08] py-10">
        <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
          Three findings in plain language
        </h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {geoFindings.map((finding, idx) => (
            <div
              key={finding.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#4ade80]">FINDING 0{idx + 1}</span>
                  <span className="rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[10px] text-zinc-200 tabular-nums">
                    {finding.stat}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-white">
                  {finding.headline}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{finding.detail}</p>
              </div>
              <div className="mt-4 border-t border-white/[0.07] pt-3 text-xs leading-relaxed text-zinc-200">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#4ade80]">
                  Next move:{' '}
                </span>
                {finding.nextMove}
              </div>
            </div>
          ))}
        </div>

        {/* Competitor frequency compact breakdown */}
        <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#111114] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-white">
              Who shows up instead (verified count across the 60 raw captures)
            </h3>
            <span className="font-mono text-[11px] text-zinc-500">
              Counted directly from Others named column (n = 60)
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {geoCompetitorFrequency.map((item) => {
              const isSubject = item.name.startsWith('AgentPhone');
              const pct = Math.round((item.count / item.total) * 100);
              return (
                <div
                  key={item.name}
                  className={`rounded-lg border p-3 ${
                    isSubject
                      ? 'border-[#26b65a]/40 bg-[#26b65a]/[0.08]'
                      : 'border-white/[0.06] bg-[#16161a]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{item.name}</span>
                    <span className="font-mono text-xs text-[#4ade80] tabular-nums">
                      {item.count}/{item.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full ${isSubject ? 'bg-[#26b65a]' : 'bg-zinc-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">{item.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable 60-Row Table */}
      <section className="border-b border-white/[0.08] py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Complete 60-response capture table
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Filter by tool, prompt, or mention status to trace every summary count above.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPromptList((p) => !p)}
            className="inline-flex items-center gap-1.5 self-start rounded-md border border-white/10 bg-[#111114] px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-white/25"
          >
            {showPromptList ? 'Hide 10 exact prompts' : 'View 10 exact prompts (Q1–Q10)'}
            {showPromptList ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {showPromptList && (
          <div className="mt-4 grid gap-2 rounded-xl border border-white/[0.08] bg-[#111114] p-4 sm:grid-cols-2">
            {geoPrompts.map((p) => (
              <div key={p.qNum} className="flex items-start gap-2.5 text-xs">
                <span className="rounded bg-[#26b65a]/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#4ade80]">
                  Q{p.qNum}
                </span>
                <div>
                  <div className="text-zinc-200">{p.query}</div>
                  <div className="font-mono text-[10px] text-zinc-500">{p.intent}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Controls */}
        <div className="mt-5 space-y-3 rounded-xl border border-white/[0.08] bg-[#111114] p-4">
          <div className="flex flex-wrap gap-1.5">
            {tools.map((tool) => (
              <button
                key={tool}
                type="button"
                onClick={() => setToolFilter(tool)}
                className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                  toolFilter === tool
                    ? 'bg-[#26b65a] font-semibold text-[#052e16]'
                    : 'border border-white/10 bg-[#16161a] text-zinc-300 hover:border-white/25'
                }`}
              >
                {tool}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <select
              aria-label="Filter by prompt"
              value={qFilter === 'All' ? 'All' : String(qFilter)}
              onChange={(e) =>
                setQFilter(e.target.value === 'All' ? 'All' : Number(e.target.value))
              }
              className="rounded-lg border border-white/10 bg-[#16161a] px-3 py-2 font-mono text-xs text-zinc-200 focus:border-[#26b65a] focus:outline-none"
            >
              <option value="All">All prompts (Q1–Q10)</option>
              {geoPrompts.map((p) => (
                <option key={p.qNum} value={p.qNum}>
                  Q{p.qNum}: {p.query}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by mention status"
              value={mentionFilter}
              onChange={(e) => setMentionFilter(e.target.value as 'all' | 'yes' | 'no')}
              className="rounded-lg border border-white/10 bg-[#16161a] px-3 py-2 font-mono text-xs text-zinc-200 focus:border-[#26b65a] focus:outline-none"
            >
              <option value="all">Mentioned: All</option>
              <option value="yes">Mentioned: Yes only</option>
              <option value="no">Mentioned: No only</option>
            </select>

            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by competitor (Twilio, Telnyx, Dial...) or URL"
                className="w-full rounded-lg border border-white/10 bg-[#16161a] py-2 pl-8 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#26b65a] focus:outline-none"
              />
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setToolFilter('All');
                  setQFilter('All');
                  setMentionFilter('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#16161a] px-3 py-2 font-mono text-xs text-zinc-300 hover:border-white/25"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 font-mono text-xs">
            <span className="text-zinc-300 tabular-nums">
              Showing <strong className="text-white">{filteredRows.length}</strong> of{' '}
              <strong className="text-white">{geoCaptures.length}</strong> rows · AgentPhone
              mentioned in <strong className="text-[#4ade80]">{filteredMentions}</strong> of{' '}
              <strong className="text-white">{filteredRows.length}</strong> ({filteredRate}%)
            </span>
            <span className="text-[11px] text-zinc-500">
              “Bland Agent Phone Plan” is Bland AI and counted as No
            </span>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-x-auto rounded-xl border border-white/[0.08] bg-[#111114] md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#16161a] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-3">Query</th>
                <th className="px-4 py-3">Tool</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Mentioned</th>
                <th className="px-4 py-3">Who else was mentioned &amp; citations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredRows.map((row) => (
                <tr
                  key={row.id}
                  className={row.mentioned ? 'bg-[#26b65a]/[0.03]' : 'hover:bg-white/[0.02]'}
                >
                  <td className="max-w-[230px] px-4 py-3 align-top">
                    <span className="font-mono text-[11px] font-semibold text-[#4ade80]">
                      Q{row.qNum}
                    </span>
                    <div className="mt-0.5 text-zinc-200">{row.query}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-medium text-white">
                    {row.tool}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-[11px] text-zinc-400">
                    {row.date.replace(' (my own capture)', '')}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span
                      className={`inline-block rounded border px-2 py-0.5 font-mono text-[11px] ${
                        row.mentioned
                          ? 'border-[#26b65a]/40 bg-[#26b65a]/15 text-[#4ade80]'
                          : 'border-white/10 bg-[#16161a] text-zinc-400'
                      }`}
                    >
                      {row.mentioned ? 'Yes' : 'No'}
                    </span>
                    {row.mentioned && row.position !== '—' && (
                      <div className="mt-1.5 max-w-[200px] text-[11px] leading-relaxed text-zinc-300">
                        {row.position}
                      </div>
                    )}
                    {row.mentionNote && (
                      <div className="mt-1 max-w-[200px] text-[10px] text-zinc-500">
                        {row.mentionNote}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="text-zinc-300">{row.othersNamed}</div>
                    {row.citedUrls.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {row.citedUrls.slice(0, 6).map((url) => {
                          let host = url;
                          try {
                            host = new URL(url).hostname.replace(/^www\./, '');
                          } catch {
                            // keep raw string
                          }
                          const isAp = /agentphone/i.test(url);
                          return (
                            <a
                              key={url}
                              href={url}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                                isAp
                                  ? 'border-[#26b65a]/40 bg-[#26b65a]/15 text-[#4ade80]'
                                  : 'border-white/10 bg-[#16161a] text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              {host}
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          );
                        })}
                        {row.citedUrls.length > 6 && (
                          <span className="font-mono text-[10px] text-zinc-500">
                            +{row.citedUrls.length - 6} more
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="mt-4 space-y-3 md:hidden">
          {filteredRows.map((row) => (
            <div
              key={row.id}
              className={`rounded-xl border p-4 ${
                row.mentioned
                  ? 'border-[#26b65a]/35 bg-[#26b65a]/[0.05]'
                  : 'border-white/[0.08] bg-[#111114]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-white">
                  {row.tool} · Q{row.qNum}
                </span>
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                    row.mentioned
                      ? 'border-[#26b65a]/40 bg-[#26b65a]/15 text-[#4ade80]'
                      : 'border-white/10 bg-[#16161a] text-zinc-400'
                  }`}
                >
                  {row.mentioned ? 'Mentioned' : 'Not mentioned'}
                </span>
              </div>
              <div className="mt-1.5 text-xs font-medium text-zinc-200">{row.query}</div>
              {row.mentioned && row.position !== '—' && (
                <div className="mt-1.5 text-[11px] text-[#4ade80]">{row.position}</div>
              )}
              <div className="mt-2 text-[11px] text-zinc-400">
                <span className="font-mono text-zinc-500">Others: </span>
                {row.othersNamed}
              </div>
              <div className="mt-2 font-mono text-[10px] text-zinc-500">{row.date}</div>
            </div>
          ))}
        </div>

      </section>

      {/* Ready-to-Publish Draft Page */}
      <section className="py-10">
        <div className="rounded-xl border border-[#26b65a]/30 bg-[#111114] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-[#26b65a]/40 bg-[#26b65a]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#4ade80]">
                {twilioDraftPage.statusLabel}
              </span>
              <span className="font-mono text-xs text-zinc-400">{twilioDraftPage.targetUrl}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#16161a] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#26b65a]/45"
            >
              {copiedDraft ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#26b65a]" />
                  Copied draft
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy outline + opening
                </>
              )}
            </button>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-white">
            {twilioDraftPage.title}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">{twilioDraftPage.whyThisPage}</p>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-lg border border-white/[0.08] bg-[#0b0c0e] p-5 lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#4ade80]">
                Page Outline
              </div>
              <ol className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
                {twilioDraftPage.outline.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg border border-white/[0.08] bg-[#0b0c0e] p-5 lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#4ade80]">
                Opening Section (Ready to Publish)
              </div>
              <div className="mt-3 space-y-3 whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                {twilioDraftPage.openingSection}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom route jump */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
          <a
            href="/outbound-engine"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/outbound-engine');
            }}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#4ade80] hover:underline"
          >
            Next: 02 / Signal-Based Outbound (/outbound-engine)
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="/#call"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', 'call');
            }}
            className="rounded-lg bg-[#26b65a] px-4 py-2 text-xs font-semibold text-[#052e16] hover:bg-[#2ed068]"
          >
            Discuss in 15 min
          </a>
        </div>
      </section>
    </div>
  );
}
