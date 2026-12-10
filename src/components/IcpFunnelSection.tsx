import { targetGroups } from '../data/briefData';
import type { AppRoute } from '../lib/router';
import { SourceLinks } from './SourceLinks';

interface IcpFunnelSectionProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function IcpFunnelSection({ onNavigate }: IcpFunnelSectionProps) {
  return (
    <section id="funnel" className="border-b border-white/[0.08] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
          03 / Who to target
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Three customer groups to focus on
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {targetGroups.map((group) => (
            <div
              key={group.id}
              className={`flex flex-col justify-between rounded-xl border p-5 ${
                group.isPrimary
                  ? 'border-[#26b65a]/45 bg-[#26b65a]/[0.06]'
                  : 'border-white/[0.08] bg-[#111114]'
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                    group.isPrimary
                      ? 'border-[#26b65a]/40 bg-[#26b65a]/15 text-[#4ade80]'
                      : 'border-white/15 bg-[#16161a] text-zinc-300'
                  }`}
                >
                  {group.badge}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-zinc-200">{group.description}</p>
              </div>

              <SourceLinks
                sources={group.sources}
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
