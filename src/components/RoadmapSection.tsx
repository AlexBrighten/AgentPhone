import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { thirtyDayPriorities, weeklyExecutionPlan } from '../data/briefData';

interface RoadmapSectionProps {
  onSelectHypothesis: (code: string) => void;
}

function RatingBadge({ level }: { level: 'High' | 'Medium' | 'Low' }) {
  const styles = {
    High: 'border-[#26b65a]/35 bg-[#26b65a]/15 text-[#4ade80]',
    Medium: 'border-white/15 bg-white/[0.06] text-zinc-200',
    Low: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  }[level];

  return (
    <span className={`inline-block rounded border px-2 py-0.5 font-mono text-[11px] ${styles}`}>
      {level}
    </span>
  );
}

export function RoadmapSection({ onSelectHypothesis }: RoadmapSectionProps) {
  return (
    <section id="roadmap" className="border-b border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
            05 / Proposed first 30 days
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Sequenced by impact, confidence, and learning speed
          </h2>
        </div>

        {/* Desktop Priority Table */}
        <div className="hidden overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#16161a] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <th className="px-5 py-3.5 font-medium">Priority</th>
                <th className="px-5 py-3.5 font-medium">Experiment</th>
                <th className="px-4 py-3.5 font-medium">Impact</th>
                <th className="px-4 py-3.5 font-medium">Confidence</th>
                <th className="px-4 py-3.5 font-medium">Ease</th>
                <th className="px-5 py-3.5 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {thirtyDayPriorities.map((row) => (
                <tr
                  key={row.priority}
                  className="transition-colors hover:bg-white/[0.03]"
                >
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#4ade80] tabular-nums">
                    #{row.priority}
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectHypothesis(row.code)}
                      className="inline-flex items-center gap-1.5 text-left font-medium text-white transition-colors hover:text-[#4ade80]"
                    >
                      {row.experiment}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                    </button>
                  </td>
                  <td className="px-4 py-3.5">
                    <RatingBadge level={row.impact} />
                  </td>
                  <td className="px-4 py-3.5">
                    <RatingBadge level={row.confidence} />
                  </td>
                  <td className="px-4 py-3.5">
                    <RatingBadge level={row.ease} />
                  </td>
                  <td className="px-5 py-3.5 text-xs text-zinc-300">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Priority Cards */}
        <div className="space-y-3 md:hidden">
          {thirtyDayPriorities.map((row) => (
            <div
              key={row.priority}
              className="rounded-xl border border-white/[0.08] bg-[#111114] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#4ade80]">
                  Priority #{row.priority}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectHypothesis(row.code)}
                  className="font-mono text-[11px] text-zinc-400 underline hover:text-[#4ade80]"
                >
                  Jump to {row.code}
                </button>
              </div>
              <div className="mt-1.5 text-sm font-medium text-white">{row.experiment}</div>
              <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                <span className="text-zinc-400">
                  Impact: <RatingBadge level={row.impact} />
                </span>
                <span className="text-zinc-400">
                  Conf: <RatingBadge level={row.confidence} />
                </span>
                <span className="text-zinc-400">
                  Ease: <RatingBadge level={row.ease} />
                </span>
              </div>
              <p className="mt-2.5 text-xs text-zinc-400">{row.notes}</p>
            </div>
          ))}
        </div>

        {/* Weeks 1-2 vs Weeks 3-4 Execution Cadence */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {weeklyExecutionPlan.map((block, index) => (
            <div
              key={block.phase}
              className="rounded-xl border border-white/[0.08] bg-[#111114] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[#26b65a]" />
                  <h3 className="font-display text-lg font-semibold text-white">{block.phase}</h3>
                </div>
                <span className="rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                  SPRINT 0{index + 1}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">{block.subtitle}</p>
              <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-sm text-zinc-200">
                {block.items.map((task) => (
                  <li key={task} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#26b65a]" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
