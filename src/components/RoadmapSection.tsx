import { CalendarDays } from 'lucide-react';
import { weeklyExecutionPlan } from '../data/briefData';
import type { AppRoute } from '../lib/router';
import { SourceLinks } from './SourceLinks';

interface RoadmapSectionProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function RoadmapSection({ onNavigate }: RoadmapSectionProps) {
  return (
    <section id="roadmap" className="border-b border-white/[0.08] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          05 / First 30 days
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          How the first month splits into two sprints
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {weeklyExecutionPlan.map((block) => (
            <div
              key={block.phase}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-[#26b65a]" />
                    <h3 className="font-display text-lg font-semibold text-white">{block.phase}</h3>
                  </div>
                  <span className="rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                    {block.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-200">{block.summary}</p>
              </div>

              <SourceLinks
                sources={block.links}
                onNavigate={onNavigate}
                className="mt-4 border-t border-white/[0.07] pt-3"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
