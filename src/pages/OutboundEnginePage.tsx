import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  ExternalLink,
  Search,
  ShieldAlert,
} from 'lucide-react';
import scannerSource from '../../scripts/signal_scanner.mjs?raw';
import {
  DOSSIER_THEMES,
  DossierCard,
  type DossierThemeKey,
} from '../components/DossierCard';
import {
  outboundMeta,
  signalDefinitions,
  verifiedOutboundRows,
  type OutboundConfidence,
  type OutboundSignalType,
} from '../data/outboundData';
import type { AppRoute } from '../lib/router';

interface OutboundEnginePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const signalLabels: Record<OutboundSignalType, string> = {
  github_repo: 'GitHub',
  job_post: 'Job posts',
  yc_directory: 'YC list',
};

const SOURCE_THEMES: readonly DossierThemeKey[] = ['emerald', 'cyan', 'amber'];

export function OutboundEnginePage({ onNavigate }: OutboundEnginePageProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | OutboundSignalType>('all');
  const [confidenceFilter, setConfidenceFilter] = useState<'all' | OutboundConfidence>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [showAllCompanies, setShowAllCompanies] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return verifiedOutboundRows.filter((row) => {
      if (typeFilter !== 'all' && row.signalType !== typeFilter) return false;
      if (confidenceFilter !== 'all' && row.confidence !== confidenceFilter) return false;
      if (q) {
        const blob = [
          row.company,
          row.segment,
          row.oneLineSignal,
          row.twoLinePitch.join(' '),
          row.verifiedNote,
        ]
          .join(' ')
          .toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [typeFilter, confidenceFilter, searchQuery]);

  const visibleRows = showAllCompanies ? filteredRows : filteredRows.slice(0, 3);
  const hasMoreRows = filteredRows.length > 3;

  const handleToggleAllCompanies = () => {
    const next = !showAllCompanies;
    setShowAllCompanies(next);
    if (!next) {
      document.getElementById('company-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyPitch = async (id: string, lines: [string, string]) => {
    try {
      await navigator.clipboard.writeText(lines.join('\n\n'));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in non-secure contexts
    }
  };

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(scannerSource);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard blocked in non-secure contexts
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Top breadcrumb */}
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
        <span className="rounded border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
          {outboundMeta.capturedDate}
        </span>
      </div>

      {/* Header */}
      <header className="mt-6 border-b border-white/[0.08] pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          Card 02 / Finding possible customers
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          10 companies that might need AgentPhone
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          I didn&apos;t collect email addresses. Instead, I wrote a script to search public GitHub
          projects, job posts and YC listings for signs that a company may need phone tools. Then
          I checked the shortlisted companies by hand.
        </p>

        {/* Stat Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="font-mono text-xl font-bold text-white tabular-nums sm:text-2xl">
              {outboundMeta.rawScanCount} leads found
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">From a search on Dec 10.</p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="font-mono text-xl font-bold text-white tabular-nums sm:text-2xl">
              {outboundMeta.shortlistedCount} companies shortlisted
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">
              I left out German-only products and direct competitors.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="font-mono text-xl font-bold text-white sm:text-2xl">
              What&apos;s not shown
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">{outboundMeta.scopeRule}</p>
          </div>
        </div>
      </header>

      {/* Method */}
      <section className="border-b border-white/[0.08] py-10">
        <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
          How I found them
        </h2>
        <div className="mt-6 grid gap-7 lg:grid-cols-3">
          {signalDefinitions.map((sig, idx) => {
            const num = `0${idx + 1}`;
            const theme = SOURCE_THEMES[idx % SOURCE_THEMES.length];
            return (
              <DossierCard
                key={sig.type}
                num={num}
                total="03"
                theme={theme}
                tag="Source"
                title={sig.label}
                body={sig.howItWorks}
                footerSlot={
                  <div className="flex items-start justify-between gap-3">
                    <code
                      className={`break-all font-mono text-[10.5px] leading-relaxed ${DOSSIER_THEMES[theme].tagNumber}`}
                    >
                      {sig.endpoint}
                    </code>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500 tabular-nums">
                      {num} / 03
                    </span>
                  </div>
                }
              />
            );
          })}
        </div>

        {/* Private list boundary callout */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#111114] p-4 text-xs text-zinc-300">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#26b65a]" />
          <div>
            <span className="font-mono font-semibold text-white">Note: </span>
            {outboundMeta.scopeRule}
          </div>
        </div>
      </section>

      {/* Verified Rows */}
      <section id="company-list" className="border-b border-white/[0.08] py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              10 companies, checked by hand
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Each one has a source link, why it may fit, and a short sample pitch.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-400 tabular-nums">
              Showing {visibleRows.length} of {filteredRows.length} companies
            </span>
            {hasMoreRows && (
              <button
                type="button"
                onClick={handleToggleAllCompanies}
                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#16161a] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-[#26b65a]/45 hover:text-white"
              >
                {showAllCompanies ? (
                  <>
                    Collapse all
                    <ChevronUp className="h-3 w-3" />
                  </>
                ) : (
                  <>
                    Show all ({filteredRows.length})
                    <ChevronDown className="h-3 w-3" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#111114] p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'github_repo', 'job_post', 'yc_directory'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                  typeFilter === t
                    ? 'bg-[#26b65a] font-semibold text-[#052e16]'
                    : 'border border-white/10 bg-[#16161a] text-zinc-300 hover:border-white/25'
                }`}
              >
                {t === 'all' ? 'All sources' : signalLabels[t]}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by fit"
            value={confidenceFilter}
            onChange={(e) => setConfidenceFilter(e.target.value as 'all' | OutboundConfidence)}
            className="rounded-lg border border-white/10 bg-[#16161a] px-3 py-1.5 font-mono text-xs text-zinc-200 focus:border-[#26b65a] focus:outline-none"
          >
            <option value="all">Fit: All</option>
            <option value="verified">Confirmed only</option>
            <option value="likely">Possible fit only</option>
          </select>

          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-2 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company, Telnyx, LiveKit, SIP..."
              className="w-full rounded-lg border border-white/10 bg-[#16161a] py-1.5 pl-8 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#26b65a] focus:outline-none"
            />
          </div>
        </div>

        {/* Rows Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4">
          {visibleRows.length === 0 ? (
            <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-6 text-center text-xs text-zinc-400">
              No matching companies.
            </div>
          ) : (
            visibleRows.map((row) => (
            <article
              key={row.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                      {signalLabels[row.signalType]}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase ${
                        row.confidence === 'verified'
                          ? 'border-[#26b65a]/40 bg-[#26b65a]/15 text-[#4ade80]'
                          : 'border-white/15 bg-white/[0.05] text-zinc-300'
                      }`}
                    >
                      {row.confidence === 'verified' ? 'Confirmed' : 'Possible fit'}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">{row.capturedDate}</span>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{row.company}</h3>
                  <span className="font-mono text-[11px] text-zinc-400">{row.segment}</span>
                </div>

                <a
                  href={row.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-[#4ade80] underline decoration-[#26b65a]/40 underline-offset-2 hover:text-white"
                >
                  {row.sourceLabel}
                  <ExternalLink className="h-3 w-3" />
                </a>

                <p className="mt-3 text-xs leading-relaxed text-zinc-200">{row.oneLineSignal}</p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">
                  {row.verifiedNote}
                </p>
              </div>

              <div className="mt-4 rounded-lg border border-white/[0.07] bg-[#0b0c0e] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Sample pitch
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPitch(row.id, row.twoLinePitch)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400 hover:text-[#4ade80]"
                  >
                    {copiedId === row.id ? (
                      <>
                        <Check className="h-3 w-3 text-[#26b65a]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy pitch
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                  <p>{row.twoLinePitch[0]}</p>
                  <p className="text-white">{row.twoLinePitch[1]}</p>
                </div>
              </div>
            </article>
            ))
          )}
        </div>

        {hasMoreRows && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={handleToggleAllCompanies}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111114] px-4 py-2 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-[#26b65a]/50 hover:text-white"
            >
              {showAllCompanies ? (
                <>
                  Collapse all
                  <ChevronUp className="h-3.5 w-3.5 text-[#4ade80]" />
                </>
              ) : (
                <>
                  Show all {filteredRows.length} companies (+{filteredRows.length - 3} more)
                  <ChevronDown className="h-3.5 w-3.5 text-[#4ade80]" />
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {/* Runnable Code */}
      <section className="py-10">
        <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#26b65a]" />
                <h2 className="font-display text-lg font-semibold text-white">
                  Run the search yourself
                </h2>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Needs Node 20 or newer. No extra packages.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`/${outboundMeta.scriptPath}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#16161a] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#26b65a]/45"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Raw .mjs
              </a>
              <button
                type="button"
                onClick={handleCopyScript}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#16161a] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#26b65a]/45"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#26b65a]" />
                    Copied code
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy script
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowCode((p) => !p)}
                className="rounded-md bg-[#26b65a] px-3 py-1.5 font-mono text-xs font-semibold text-[#052e16] hover:bg-[#2ed068]"
              >
                {showCode ? 'Hide script' : 'View script'}
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-white/[0.08] bg-[#0b0c0e] px-4 py-3 font-mono text-xs text-[#4ade80]">
            $ {outboundMeta.runCommand}
          </div>

          {showCode && (
            <pre className="mt-4 max-h-[460px] overflow-auto rounded-lg border border-white/[0.08] bg-[#08080a] p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
              <code>{scannerSource}</code>
            </pre>
          )}
        </div>

        {/* Bottom route jump */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
          <a
            href="/playbook"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/playbook');
            }}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#4ade80] hover:underline"
          >
            Next: 03 / 30-Day Playbook (/playbook)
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
            Let&apos;s discuss
          </a>
        </div>
      </section>
    </div>
  );
}
