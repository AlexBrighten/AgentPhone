import { AlertCircle, Compass, ExternalLink } from 'lucide-react';
import { competitorMap, discoveryInsight } from '../data/briefData';

export function MarketMapSection() {
  return (
    <section id="market" className="border-b border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
            02 / Market &amp; competitor map
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Competitive landscape &amp; category discovery
          </h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#16161a] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <th className="px-5 py-3.5 font-medium">Who</th>
                <th className="px-5 py-3.5 font-medium">What they sell</th>
                <th className="px-5 py-3.5 font-medium">Pricing signals (public)</th>
                <th className="px-5 py-3.5 font-medium">How they appear to get customers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {competitorMap.map((row) => (
                <tr
                  key={row.id}
                  className={
                    row.highlight
                      ? 'bg-[#26b65a]/[0.06] text-white'
                      : 'text-zinc-300 transition-colors hover:bg-white/[0.02]'
                  }
                >
                  <td className="px-5 py-4 align-top font-semibold">
                    <div className="flex items-center gap-2">
                      {row.highlight && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#26b65a]" />
                      )}
                      <span className={row.highlight ? 'text-white' : 'text-zinc-100'}>
                        {row.who}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 align-top text-xs leading-relaxed text-zinc-300">
                    {row.whatTheySell}
                  </td>
                  <td className="px-5 py-4 align-top text-xs leading-relaxed text-zinc-300">
                    <div className="font-mono text-[12px] text-zinc-200 tabular-nums">
                      {row.pricingSignal}
                    </div>
                    {row.pricingSources && (
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {row.pricingSources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 underline decoration-white/20 underline-offset-2 hover:text-[#4ade80]"
                          >
                            {src.label}
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4 align-top text-xs leading-relaxed text-zinc-300">
                    <div>{row.howTheyAcquire}</div>
                    {row.acquisitionSources && (
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {row.acquisitionSources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 underline decoration-white/20 underline-offset-2 hover:text-[#4ade80]"
                          >
                            {src.label}
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {competitorMap.map((row) => (
            <div
              key={row.id}
              className={`rounded-xl border p-4 ${
                row.highlight
                  ? 'border-[#26b65a]/40 bg-[#26b65a]/[0.07]'
                  : 'border-white/[0.08] bg-[#111114]'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-white">
                {row.highlight && <span className="h-2 w-2 rounded-full bg-[#26b65a]" />}
                {row.who}
              </div>
              <dl className="mt-3 space-y-2 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase text-zinc-500">What they sell</dt>
                  <dd className="mt-0.5 text-zinc-300">{row.whatTheySell}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-zinc-500">Pricing signal</dt>
                  <dd className="mt-0.5 font-mono text-zinc-200">{row.pricingSignal}</dd>
                  {row.pricingSources && (
                    <div className="mt-1 flex flex-wrap gap-2">
                      {row.pricingSources.map((src) => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 underline decoration-white/20 underline-offset-2 hover:text-[#4ade80]"
                        >
                          {src.label}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-zinc-500">Acquisition</dt>
                  <dd className="mt-0.5 text-zinc-300">{row.howTheyAcquire}</dd>
                  {row.acquisitionSources && (
                    <div className="mt-1 flex flex-wrap gap-2">
                      {row.acquisitionSources.map((src) => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 underline decoration-white/20 underline-offset-2 hover:text-[#4ade80]"
                        >
                          {src.label}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Discovery Surface + Launch Gap Callout */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-5 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#26b65a]" />
              <span className="font-mono text-xs font-medium text-white">
                How developers seem to discover this category
              </span>
              <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                OBSERVED + INFERENCE
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {discoveryInsight.observed}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-amber-300">
                <AlertCircle className="h-4 w-4" />
                Potential Surface Gap
              </span>
              <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                UNVERIFIED
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              {discoveryInsight.unverifiedGap}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
