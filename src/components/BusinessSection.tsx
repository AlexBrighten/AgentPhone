import { businessOverview } from '../data/briefData';
import { SourceLinks } from './SourceLinks';

export function BusinessSection() {
  return (
    <section id="business" className="border-b border-white/[0.08] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          01 / Your business
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          What AgentPhone does and where it sits
        </h2>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {/* Summary + My view */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6">
            <div>
              <p className="text-base font-medium leading-relaxed text-white">
                {businessOverview.summary}
              </p>
              <SourceLinks sources={businessOverview.summarySources} className="mt-3" />
            </div>

            <div className="mt-5 rounded-lg border border-[#26b65a]/30 bg-[#26b65a]/[0.06] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ade80]">
                  My view
                </span>
                <span className="rounded border border-white/15 bg-[#16161a] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  OUTSIDE GUESS
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                {businessOverview.myView}
              </p>
            </div>
          </div>

          {/* Traction + compact sourced numbers */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ade80]">
                Traction
              </div>
              <p className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                {businessOverview.tractionHeadline}
              </p>
              <SourceLinks sources={businessOverview.tractionSources} className="mt-3" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4">
              {businessOverview.supportingFacts.map((fact) => (
                <div
                  key={fact.value}
                  className="rounded-lg border border-white/[0.07] bg-[#16161a]/75 p-3"
                >
                  <div className="font-mono text-sm font-bold text-white tabular-nums">
                    {fact.value}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-400">{fact.label}</div>
                  <SourceLinks sources={fact.sources} className="mt-2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
