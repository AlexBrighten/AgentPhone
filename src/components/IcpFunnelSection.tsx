import { useState } from 'react';
import { ArrowRight, ChevronRight, Target } from 'lucide-react';
import { funnelMotionNote, funnelStages, icpSectionIntro, icpSlices } from '../data/briefData';

interface IcpFunnelSectionProps {
  onSelectHypothesis: (code: string) => void;
}

export function IcpFunnelSection({ onSelectHypothesis }: IcpFunnelSectionProps) {
  const [activeStageId, setActiveStageId] = useState<string>('provisioned');

  const activeStage =
    funnelStages.find((stage) => stage.id === activeStageId) ?? funnelStages[0];

  return (
    <section id="funnel" className="border-b border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
            03 / Where growth could come from
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            One Primary ICP, one Feeder, and one high-ACV Test
          </h2>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-400">
            {icpSectionIntro}
          </p>
        </div>

        {/* ICP Hierarchy Grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          {icpSlices.map((icp) => {
            const isPrimary = icp.tier === 'Primary ICP';
            return (
              <div
                key={icp.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${isPrimary
                    ? 'border-[#26b65a]/45 bg-[#26b65a]/[0.05] hover:border-[#26b65a]/65'
                    : 'border-white/[0.08] bg-[#111114] hover:border-white/[0.15]'
                  }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${isPrimary
                          ? 'border-[#26b65a]/40 bg-[#26b65a]/15 text-[#4ade80]'
                          : 'border-white/15 bg-[#16161a] text-zinc-300'
                        }`}
                    >
                      {icp.code}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {icp.alignmentNote}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {icp.segment}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{icp.examples}</p>

                  <div className="mt-3.5 rounded-lg border border-white/[0.06] bg-[#16161a]/75 p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Buying trigger
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                      {icp.buyingTrigger}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3 border-t border-white/[0.07] pt-3.5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Where to find them
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {icp.howTheyDiscover}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Economics &amp; buy motion
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-200">{icp.buyMotion}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Funnel Explorer */}
        <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#26b65a]" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Funnel View: Click a stage to inspect the bottleneck hypothesis
                </h3>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Bottlenecks below are outside-in hypotheses to pressure-test against internal
                numbers.
              </p>
            </div>
            <span className="self-start rounded border border-white/15 bg-[#16161a] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
              HYPOTHESES · NO INTERNAL DATA
            </span>
          </div>

          <p className="mt-4 rounded-lg border border-white/[0.06] bg-[#16161a]/60 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-300">
            {funnelMotionNote}
          </p>

          {/* Clickable 6-step pipeline */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {funnelStages.map((stage, idx) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`group relative flex flex-col items-start rounded-lg border p-3 text-left transition-all ${isSelected
                      ? 'border-[#26b65a]/60 bg-[#26b65a]/[0.12] text-white'
                      : 'border-white/[0.08] bg-[#16161a] text-zinc-300 hover:border-white/20 hover:text-white'
                    }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-[10px] ${isSelected ? 'text-[#4ade80]' : 'text-zinc-500'
                        }`}
                    >
                      0{stage.step}
                    </span>
                    {idx < funnelStages.length - 1 && (
                      <ChevronRight className="hidden h-3.5 w-3.5 text-zinc-600 lg:block" />
                    )}
                  </div>
                  <span className="mt-1.5 text-xs font-semibold leading-snug">
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="mt-4 rounded-lg border border-white/[0.08] bg-[#16161a] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-[#26b65a]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[#4ade80]">
                  Stage 0{activeStage.step}: {activeStage.label}
                </span>
                <span className="text-sm font-semibold text-white">
                  {activeStage.bottleneckTitle}
                </span>
              </div>

              <span className="rounded border border-white/15 bg-[#111114] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                HYPOTHESIZED BOTTLENECK
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-200">{activeStage.hypothesis}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3.5">
              <span className="font-mono text-[11px] text-zinc-400">
                Tests this bottleneck:
              </span>
              {activeStage.relatedHypotheses.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSelectHypothesis(code)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#26b65a]/35 bg-[#26b65a]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#4ade80] transition-colors hover:bg-[#26b65a]/20"
                >
                  Inspect {code}
                  <ArrowRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
