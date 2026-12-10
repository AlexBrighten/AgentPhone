import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
} from 'lucide-react';
import { DossierCard } from '../components/DossierCard';
import {
  geoAuditMeta,
  geoCaptures,
  geoCompetitorFrequency,
  geoFindings,
  geoPrompts,
  twilioDraftPage,
  type GeoCaptureRow,
  type GeoPrompt,
  type GeoTool,
} from '../data/geoAuditData';
import type { AppRoute } from '../lib/router';

interface GeoAuditPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const ALL_AI_TOOLS: GeoTool[] = [
  'ChatGPT',
  'Claude',
  'Perplexity',
  'Google Gemini',
  'Google AI Mode',
  'Grok',
];

const TOOL_SHORT_LABEL: Record<GeoTool, string> = {
  ChatGPT: 'ChatGPT',
  Claude: 'Claude',
  Perplexity: 'Perplexity',
  'Google Gemini': 'Gemini',
  'Google AI Mode': 'AI Mode',
  Grok: 'Grok',
};

export function GeoAuditPage({ onNavigate }: GeoAuditPageProps) {
  const [expandedQ, setExpandedQ] = useState<number | null>(null);
  const [showPromptList, setShowPromptList] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const matrixRows = useMemo(() => {
    return geoPrompts.map((prompt) => {
      const cellsByTool = Object.fromEntries(
        ALL_AI_TOOLS.map((tool) => [
          tool,
          geoCaptures.find((r) => r.qNum === prompt.qNum && r.tool === tool)!,
        ])
      ) as Record<GeoTool, GeoCaptureRow>;

      const mentionedCount = ALL_AI_TOOLS.filter(
        (tool) => cellsByTool[tool].mentioned
      ).length;

      return {
        prompt,
        cellsByTool,
        mentionedCount,
      };
    });
  }, []);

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
          {geoAuditMeta.captureWindow}
        </span>
      </div>

      {/* Header */}
      <header className="mt-6 border-b border-white/[0.08] pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          Card 01 / GEO &amp; AI Visibility Audit
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Do AI assistants recommend AgentPhone?
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-200 sm:text-base">
          I asked 6 AI assistants the same 10 buying questions (
          <span className="font-mono text-white">60</span> answers,{' '}
          <span className="font-mono text-white">Dec 8–10, 2026</span>).
        </p>

        <ul className="mt-5 max-w-3xl space-y-2.5 text-sm leading-relaxed text-zinc-300">
          <li className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#26b65a]" />
            <span>
              <strong className="font-semibold text-white">
                Mentioned in <span className="font-mono">27</span> of{' '}
                <span className="font-mono">60</span> answers (<span className="font-mono">45%</span>).
              </strong>{' '}
              It showed up for <span className="font-mono">9</span> of the{' '}
              <span className="font-mono">10</span> questions, all except Q10.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#26b65a]" />
            <span>
              <strong className="font-semibold text-white">
                Top pick (or tied) in <span className="font-mono">9</span> of{' '}
                <span className="font-mono">60</span>.
              </strong>{' '}
              Claude chose it first most often (<span className="font-mono">4</span> times).
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#26b65a]" />
            <span>
              <strong className="font-semibold text-white">
                Weak on ChatGPT: <span className="font-mono">1</span> of{' '}
                <span className="font-mono">10</span>.
              </strong>{' '}
              It ranked first for the MCP question (Q6) but didn&apos;t appear for the other nine.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#26b65a]" />
            <span>
              <strong className="font-semibold text-white">
                Website cited in <span className="font-mono">9</span> of{' '}
                <span className="font-mono">33</span> answers that had links.
              </strong>{' '}
              Two more linked to its GitHub or npm page.
            </span>
          </li>
        </ul>

        <div className="mt-5 max-w-3xl rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3 text-xs leading-relaxed text-zinc-400">
          <strong className="font-mono text-zinc-200">Note:</strong> The other five assistants were
          tested on Dec 8, before TechCrunch covered AgentPhone. ChatGPT was tested Dec 8–10.
          I&apos;ll rerun all 10 questions in 3–4 days to see what changes, though that won&apos;t
          prove what caused any change.
        </div>
      </header>

      {/* Three Findings */}
      <section className="border-b border-white/[0.08] py-10">
        <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
          What the 60 answers show
        </h2>
        <div className="mt-6 grid gap-7 lg:grid-cols-3">
          {geoFindings.map((finding) => {
            const moveColor =
              finding.theme === 'cyan'
                ? 'text-sky-400'
                : finding.theme === 'amber'
                  ? 'text-amber-400'
                  : 'text-[#4ade80]';
            return (
              <DossierCard
                key={finding.id}
                num={finding.num}
                total="03"
                theme={finding.theme}
                tag={finding.tag}
                title={finding.headline}
                body={finding.detail}
                footerSlot={
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-mono text-[11px] leading-relaxed text-zinc-200">
                      <span className={`font-bold uppercase tracking-wider ${moveColor}`}>
                        Next move:{' '}
                      </span>
                      {finding.nextMove}
                    </p>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500 tabular-nums">
                      {finding.num} / 03
                    </span>
                  </div>
                }
              />
            );
          })}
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
              10 prompts × 6 AI assistants (60 checks)
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Each row compares all six AI tools side-by-side. Green tick = AgentPhone mentioned.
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

        {/* Desktop 10x6 Matrix Table */}
        <div className="mt-5 hidden overflow-x-auto rounded-xl border border-white/[0.08] bg-[#111114] md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#16161a] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-3">Question</th>
                {ALL_AI_TOOLS.map((tool) => (
                  <th key={tool} className="whitespace-nowrap px-3 py-3 text-center">
                    {TOOL_SHORT_LABEL[tool]}
                  </th>
                ))}
                <th className="whitespace-nowrap px-4 py-3 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {matrixRows.map((row) => {
                const isExpanded = expandedQ === row.prompt.qNum;
                return (
                  <MatrixQuestionRow
                    key={row.prompt.qNum}
                    row={row}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedQ((prev) => (prev === row.prompt.qNum ? null : row.prompt.qNum))
                    }
                  />
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-white/[0.12] bg-[#16161a] font-mono text-xs font-semibold">
                <td className="px-4 py-3 text-zinc-300">Total across all 60 checks</td>
                {ALL_AI_TOOLS.map((tool) => {
                  const hits = matrixRows.filter((r) => r.cellsByTool[tool].mentioned).length;
                  return (
                    <td key={tool} className="px-3 py-3 text-center text-[#4ade80] tabular-nums">
                      {hits}/10
                    </td>
                  );
                })}
                <td className="px-4 py-3 text-right text-white tabular-nums">
                  {geoAuditMeta.totalMentions}/{geoAuditMeta.totalResponses}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Mobile 10-Question Cards */}
        <div className="mt-5 space-y-2.5 md:hidden">
          {matrixRows.map((row) => {
            const isExpanded = expandedQ === row.prompt.qNum;
            return (
              <div
                key={row.prompt.qNum}
                className="rounded-xl border border-white/[0.08] bg-[#111114] p-3.5"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedQ((prev) => (prev === row.prompt.qNum ? null : row.prompt.qNum))
                  }
                  className="flex w-full items-start justify-between gap-2 text-left"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-[#4ade80]">
                      Q{row.prompt.qNum}
                    </span>{' '}
                    <span className="text-xs font-medium text-white">{row.prompt.query}</span>
                  </div>
                  <span className="shrink-0 rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[11px] text-[#4ade80] tabular-nums">
                    {row.mentionedCount}/6
                  </span>
                </button>

                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {ALL_AI_TOOLS.map((tool) => {
                    const capture = row.cellsByTool[tool];
                    return (
                      <div
                        key={tool}
                        className={`flex items-center justify-between rounded-md border px-2 py-1.5 font-mono text-[10px] ${
                          capture.mentioned
                            ? 'border-[#26b65a]/35 bg-[#26b65a]/10 text-zinc-100'
                            : 'border-white/[0.06] bg-[#16161a] text-zinc-400'
                        }`}
                      >
                        <span className="truncate">{TOOL_SHORT_LABEL[tool]}</span>
                        {capture.mentioned ? (
                          <Check className="h-3 w-3 shrink-0 text-[#4ade80]" />
                        ) : (
                          <span className="text-zinc-600">—</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {isExpanded && (
                  <div className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-2.5 text-[11px]">
                    {ALL_AI_TOOLS.map((tool) => {
                      const capture = row.cellsByTool[tool];
                      return (
                        <div key={tool} className="text-zinc-400">
                          <span className="font-mono text-zinc-200">
                            {TOOL_SHORT_LABEL[tool]}:{' '}
                          </span>
                          {capture.othersNamed}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </section>

      {/* Twilio Comparison Draft Idea */}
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
                Sample opening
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
            Let&apos;s discuss
          </a>
        </div>
      </section>
    </div>
  );
}

interface MatrixRowData {
  prompt: GeoPrompt;
  cellsByTool: Record<GeoTool, GeoCaptureRow>;
  mentionedCount: number;
}

function MatrixQuestionRow({
  row,
  isExpanded,
  onToggle,
}: {
  row: MatrixRowData;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <tr
        onClick={onToggle}
        className="cursor-pointer transition-colors hover:bg-white/[0.03]"
      >
        <td className="px-4 py-3 align-middle">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-[#4ade80]">
              Q{row.prompt.qNum}
            </span>
            <span className="text-zinc-200">{row.prompt.query}</span>
          </div>
        </td>

        {ALL_AI_TOOLS.map((tool) => {
          const capture = row.cellsByTool[tool];
          return (
            <td key={tool} className="px-3 py-3 text-center align-middle">
              {capture.mentioned ? (
                <span
                  title={`${tool}: AgentPhone mentioned`}
                  aria-label={`${tool}: Mentioned`}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#26b65a]/45 bg-[#26b65a]/15 text-[#4ade80]"
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              ) : (
                <span
                  title={`${tool}: Not mentioned`}
                  aria-label={`${tool}: Not mentioned`}
                  className="font-mono text-zinc-600"
                >
                  —
                </span>
              )}
            </td>
          );
        })}

        <td className="px-4 py-3 text-right align-middle font-mono font-semibold text-white tabular-nums">
          {row.mentionedCount}/6
        </td>
      </tr>

      {isExpanded && (
        <tr className="bg-[#0b0c0e]">
          <td colSpan={ALL_AI_TOOLS.length + 2} className="px-4 py-3">
            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Competitors mentioned on Q{row.prompt.qNum}
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ALL_AI_TOOLS.map((tool) => {
                const capture = row.cellsByTool[tool];
                return (
                  <div
                    key={tool}
                    className="rounded-md border border-white/[0.06] bg-[#111114] px-3 py-2 text-[11px]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-semibold text-zinc-200">
                        {TOOL_SHORT_LABEL[tool]}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          capture.mentioned ? 'text-[#4ade80]' : 'text-zinc-500'
                        }`}
                      >
                        {capture.mentioned ? '✓ Mentioned' : 'Not mentioned'}
                      </span>
                    </div>
                    <div className="mt-1 text-zinc-400">{capture.othersNamed}</div>
                  </div>
                );
              })}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
