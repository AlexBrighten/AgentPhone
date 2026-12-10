import { ideasToTest, type IdeaTestRow } from '../data/briefData';
import type { AppRoute } from '../lib/router';
import { SourceLinks } from './SourceLinks';

interface HypothesesSectionProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

interface IdeaGroupTableProps {
  rows: IdeaTestRow[];
  startRank: number;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

function IdeaGroupTable({ rows, startRank, onNavigate }: IdeaGroupTableProps) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114] md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.08] bg-[#16161a] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <th className="px-5 py-3.5 font-medium">Idea</th>
              <th className="px-5 py-3.5 font-medium">What I&apos;d do</th>
              <th className="px-5 py-3.5 font-medium">Goal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {rows.map((row, idx) => (
              <tr key={row.id} className="transition-colors hover:bg-white/[0.02]">
                <td className="px-5 py-4 align-top font-semibold text-white">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#4ade80]">0{startRank + idx}</span>
                    <span>{row.idea}</span>
                  </div>
                </td>
                <td className="px-5 py-4 align-top text-sm text-zinc-300">
                  <div>{row.whatIdDo}</div>
                  <SourceLinks sources={row.doSources} onNavigate={onNavigate} className="mt-2" />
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
                  <SourceLinks sources={row.goalSources} onNavigate={onNavigate} className="mt-2" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {rows.map((row, idx) => (
          <div key={row.id} className="rounded-xl border border-white/[0.08] bg-[#111114] p-4">
            <div className="flex items-center gap-2 font-semibold text-white">
              <span className="font-mono text-xs text-[#4ade80]">0{startRank + idx}</span>
              <span>{row.idea}</span>
            </div>
            <dl className="mt-3 space-y-3 text-xs">
              <div>
                <dt className="font-mono text-[10px] uppercase text-zinc-500">What I&apos;d do</dt>
                <dd className="mt-1 text-sm text-zinc-300">{row.whatIdDo}</dd>
                <SourceLinks sources={row.doSources} onNavigate={onNavigate} className="mt-1.5" />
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
                <SourceLinks sources={row.goalSources} onNavigate={onNavigate} className="mt-1.5" />
              </div>
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}

export function HypothesesSection({ onNavigate }: HypothesesSectionProps) {
  const topThree = ideasToTest.slice(0, 3);
  const laterThree = ideasToTest.slice(3);

  return (
    <section id="hypotheses" className="border-b border-white/[0.08] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          04 / Ideas to test
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Top three priorities first, then the rest
        </h2>

        {/* First-hand product observation */}
        <div className="mt-4 rounded-xl border border-[#26b65a]/30 bg-[#101612] px-4 py-3 text-xs leading-relaxed text-zinc-200 sm:text-sm">
          <span className="mr-2 rounded border border-[#26b65a]/40 bg-[#26b65a]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#4ade80]">
            First-hand note
          </span>
          I tried AgentPhone myself and got as far as the dashboard — adding one-click preset
          templates there would cut setup friction for new builders.
        </div>

        {/* Top 3 priorities */}
        <div className="mt-6">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ade80]">
              Start here · Top 3
            </span>
          </div>
          <IdeaGroupTable rows={topThree} startRank={1} onNavigate={onNavigate} />
        </div>

        {/* Next 3 further down */}
        <div className="mt-8">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Further down · Next 3
            </span>
          </div>
          <IdeaGroupTable rows={laterThree} startRank={4} onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
