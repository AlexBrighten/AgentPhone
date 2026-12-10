import { ideasToTest } from '../data/briefData';
import type { AppRoute } from '../lib/router';
import { SourceLinks } from './SourceLinks';

interface HypothesesSectionProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function HypothesesSection({ onNavigate }: HypothesesSectionProps) {
  return (
    <section id="hypotheses" className="border-b border-white/[0.08] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          04 / Ideas to test
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Six experiments and what each aims to move
        </h2>

        {/* Desktop Table */}
        <div className="mt-6 hidden overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#16161a] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <th className="px-5 py-3.5 font-medium">Idea</th>
                <th className="px-5 py-3.5 font-medium">What I&apos;d do</th>
                <th className="px-5 py-3.5 font-medium">Goal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {ideasToTest.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-5 py-4 align-top font-semibold text-white">{row.idea}</td>
                  <td className="px-5 py-4 align-top text-sm text-zinc-300">
                    <div>{row.whatIdDo}</div>
                    <SourceLinks
                      sources={row.doSources}
                      onNavigate={onNavigate}
                      className="mt-2"
                    />
                  </td>
                  <td className="px-5 py-4 align-top text-sm text-zinc-200">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>{row.goal}</span>
                      {row.isGoalUntested && (
                        <span className="rounded border border-white/15 bg-[#16161a] px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-zinc-400">
                          Untested goal
                        </span>
                      )}
                    </div>
                    <SourceLinks
                      sources={row.goalSources}
                      onNavigate={onNavigate}
                      className="mt-2"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="mt-6 space-y-3 md:hidden">
          {ideasToTest.map((row) => (
            <div
              key={row.id}
              className="rounded-xl border border-white/[0.08] bg-[#111114] p-4"
            >
              <div className="font-semibold text-white">{row.idea}</div>
              <dl className="mt-3 space-y-3 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase text-zinc-500">
                    What I&apos;d do
                  </dt>
                  <dd className="mt-1 text-sm text-zinc-300">{row.whatIdDo}</dd>
                  <SourceLinks
                    sources={row.doSources}
                    onNavigate={onNavigate}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-zinc-500">Goal</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-200">
                    <span>{row.goal}</span>
                    {row.isGoalUntested && (
                      <span className="rounded border border-white/15 bg-[#16161a] px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-zinc-400">
                        Untested goal
                      </span>
                    )}
                  </dd>
                  <SourceLinks
                    sources={row.goalSources}
                    onNavigate={onNavigate}
                    className="mt-1.5"
                  />
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
