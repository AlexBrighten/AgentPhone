import { useState } from 'react';
import { ExternalLink, FlaskConical, Terminal } from 'lucide-react';
import { growthHypotheses, type HypothesisCategory } from '../data/briefData';

interface HypothesesSectionProps {
  category: HypothesisCategory;
  onCategoryChange: (category: HypothesisCategory) => void;
  highlightedCode: string | null;
}

const filterOptions: { id: HypothesisCategory; label: string }[] = [
  { id: 'all', label: 'All (6)' },
  { id: 'activation', label: 'Activation & PLG' },
  { id: 'distribution', label: 'SEO, GEO & Launch' },
  { id: 'outbound', label: 'Outbound & Partnerships' },
];

export function HypothesesSection({
  category,
  onCategoryChange,
  highlightedCode,
}: HypothesesSectionProps) {
  const [sortByPriority, setSortByPriority] = useState<boolean>(false);
  const [showH4Pipeline, setShowH4Pipeline] = useState<boolean>(false);

  const visibleHypotheses = growthHypotheses
    .filter((item) => category === 'all' || item.category === category)
    .slice()
    .sort((a, b) =>
      sortByPriority ? a.priorityRank - b.priorityRank : a.code.localeCompare(b.code)
    );

  return (
    <section id="hypotheses" className="border-b border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
              04 / Growth hypotheses
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Six concrete experiments with explicit kill/win thresholds
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#111114] p-1">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onCategoryChange(opt.id)}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                    category === opt.id
                      ? 'bg-[#26b65a]/20 text-[#4ade80]'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSortByPriority((prev) => !prev)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                sortByPriority
                  ? 'border-[#26b65a]/40 bg-[#26b65a]/15 text-[#4ade80]'
                  : 'border-white/10 bg-[#111114] text-zinc-300 hover:border-white/20'
              }`}
            >
              {sortByPriority ? 'Sorted: Priority #1→#6' : 'Sort by Priority'}
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {visibleHypotheses.map((item) => {
            const isHighlighted = highlightedCode === item.code;
            return (
              <article
                key={item.id}
                id={`hypothesis-${item.code}`}
                className={`flex flex-col justify-between rounded-xl border bg-[#111114] p-6 transition-all ${
                  isHighlighted
                    ? 'border-[#26b65a] ring-1 ring-[#26b65a]/40'
                    : 'border-white/[0.08] hover:border-white/[0.15]'
                }`}
              >
                <div>
                  {/* Card header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#26b65a] px-2 py-0.5 font-mono text-xs font-bold text-[#052e16]">
                        {item.code}
                      </span>
                      <span className="rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                        Priority #{item.priorityRank}
                      </span>
                      {item.parallelTrack && (
                        <span className="rounded border border-[#26b65a]/35 bg-[#26b65a]/10 px-2 py-0.5 font-mono text-[10px] text-[#4ade80]">
                          PARALLEL DAY 1
                        </span>
                      )}
                    </div>

                    <span className="font-mono text-[11px] text-zinc-400">{item.timeframe}</span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug text-white">
                    {item.title}
                  </h3>

                  {/* Hypothesis */}
                  <div className="mt-3 rounded-lg border border-white/[0.06] bg-[#16161a]/75 p-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Hypothesis
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-200">{item.hypothesis}</p>
                  </div>

                  {/* Why I believe it */}
                  <div className="mt-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Why I believe it
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {item.whyIBelieveIt}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {item.sources.map((src) => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#26b65a]/40 hover:text-[#4ade80]"
                        >
                          {src.label}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Experiment Design */}
                  <div className="mt-4">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      <FlaskConical className="h-3 w-3 text-[#26b65a]" />
                      Experiment design
                    </div>
                    <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                      {item.experimentSteps.map((step) => (
                        <li key={step} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#26b65a]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive H4 Signal Script Pipeline */}
                  {item.code === 'H4' && (
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setShowH4Pipeline((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#26b65a]/35 bg-[#26b65a]/10 px-2.5 py-1.5 font-mono text-[11px] text-[#4ade80] transition-colors hover:bg-[#26b65a]/20"
                      >
                        <Terminal className="h-3.5 w-3.5" />
                        {showH4Pipeline
                          ? 'Hide signal scanner command'
                          : 'Inspect H4 signal scanner (live in Card 2)'}
                      </button>

                      {showH4Pipeline && (
                        <div className="mt-2.5 rounded-lg border border-white/10 bg-[#09090b] p-3.5 font-mono text-[11px] leading-relaxed text-zinc-300">
                          <div className="text-zinc-500">
                            # Implemented in scripts/signal_scanner.mjs (48 raw → 10 verified in /outbound-engine)
                          </div>
                          <div className="mt-1 text-emerald-400">
                            $ node scripts/signal_scanner.mjs
                          </div>
                          <div className="mt-1 text-zinc-300">
                            sources = [ashby_voice_ai_jobs, github_org_twilio_telnyx, yc_hiring_voice]
                          </div>
                          <div className="mt-2 rounded border border-white/[0.08] bg-[#111114] p-2.5 text-zinc-200">
                            <span className="text-zinc-500">example_pitch: </span>
                            “Saw GetStream/Agents splits Telnyx (SMS) and Linq (iMessage). AgentPhone unifies both plus voice behind one webhook.”
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Success Metric + Effort & Risk */}
                <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4">
                  <div className="rounded-lg border border-[#26b65a]/30 bg-[#26b65a]/[0.08] p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#4ade80]">
                      Success Metric
                    </div>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-white">
                      {item.successMetric}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-zinc-400 sm:flex-row sm:items-start sm:justify-between">
                    <span>
                      <strong className="font-mono text-[11px] font-medium text-zinc-300">
                        Effort:
                      </strong>{' '}
                      {item.effort}
                    </span>
                    <span className="sm:max-w-[56%] sm:text-right">
                      <strong className="font-mono text-[11px] font-medium text-zinc-300">
                        Risk:
                      </strong>{' '}
                      {item.risk}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
