import { competitorMap } from '../data/briefData';
import { SourceLinks } from './SourceLinks';

export function MarketMapSection() {
  return (
    <section id="market" className="border-b border-white/[0.08] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          02 / Competitors
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          The four groups around AgentPhone
        </h2>

        {/* Desktop Table */}
        <div className="mt-6 hidden overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#16161a] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <th className="px-5 py-3.5 font-medium">Who</th>
                <th className="px-5 py-3.5 font-medium">What they offer</th>
                <th className="px-5 py-3.5 font-medium">Sources</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {competitorMap.map((row) => (
                <tr key={row.id} className="text-zinc-300 transition-colors hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-semibold text-white">{row.who}</td>
                  <td className="px-5 py-4 text-sm text-zinc-300">{row.whatTheyOffer}</td>
                  <td className="px-5 py-4">
                    <SourceLinks sources={row.sources} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="mt-6 space-y-3 md:hidden">
          {competitorMap.map((row) => (
            <div
              key={row.id}
              className="rounded-xl border border-white/[0.08] bg-[#111114] p-4"
            >
              <div className="font-semibold text-white">{row.who}</div>
              <p className="mt-1 text-sm text-zinc-300">{row.whatTheyOffer}</p>
              <SourceLinks sources={row.sources} className="mt-2.5" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
