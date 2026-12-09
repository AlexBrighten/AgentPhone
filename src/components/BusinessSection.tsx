import { ExternalLink, Layers, ShieldCheck, TrendingUp } from 'lucide-react';
import {
  businessOverview,
  differentiators,
  seedSources,
  seedTractionMetrics,
} from '../data/briefData';

export function BusinessSection() {
  return (
    <section id="business" className="border-b border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
              01 / Understanding of the business
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              AgentPhone at a glance &amp; the product wedge
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {businessOverview.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#26b65a]/40 hover:text-white"
              >
                {link.label}
                <ExternalLink className="h-3 w-3 text-zinc-500" />
              </a>
            ))}
          </div>
        </div>

        {/* Company facts + role scope */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-[#26b65a]/30 bg-[#26b65a]/10 px-2 py-0.5 font-mono text-[11px] text-[#4ade80]">
                {businessOverview.batch}
              </span>
              <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                {businessOverview.hq} · {businessOverview.teamSize}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                <ShieldCheck className="h-3 w-3 text-[#26b65a]" />
                SOC 2 Type I (footer)
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
              {businessOverview.summary}
            </p>

            <div className="mt-5 grid gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Founders
                </div>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {businessOverview.founders.map((f) => (
                    <span
                      key={f.name}
                      className="rounded-md border border-white/10 bg-[#16161a] px-2.5 py-1 text-xs font-medium text-white"
                    >
                      {f.name}{' '}
                      <span className="font-mono text-[11px] text-zinc-400">({f.role})</span>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Role Scope (Posting)
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  {businessOverview.roleFraming}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Seed Investors (Dec 9, 2026)
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  {businessOverview.investors}
                </p>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Compliance &amp; 2027 Roadmap
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  {businessOverview.roadmapNote}
                </p>
              </div>
            </div>
          </div>

          {/* Wedge Positioning Diagram (Explicit Inference) */}
          <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#111114] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                  <Layers className="h-3.5 w-3.5 text-[#26b65a]" />
                  Positioning Inference
                </span>
                <span className="rounded border border-white/15 bg-[#16161a] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  INFERENCE
                </span>
              </div>

              {/* Mini architectural spectrum */}
              <div className="mt-4 space-y-2">
                <div className="rounded-lg border border-white/[0.06] bg-[#16161a] px-3 py-2 text-xs text-zinc-400">
                  <span className="font-mono text-[10px] text-zinc-500">BELOW · </span>
                  Cheap carriers (Twilio / Telnyx): assemble transcription, state &amp; channels
                  yourself
                </div>
                <div className="rounded-lg border border-[#26b65a]/45 bg-[#26b65a]/[0.12] px-3 py-2.5 text-xs font-medium text-white">
                  <span className="font-mono text-[10px] text-[#4ade80]">WEDGE · </span>
                  AgentPhone: “Give my agent a phone identity across channels” (MCP, coding agents,
                  iMessage)
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-[#16161a] px-3 py-2 text-xs text-zinc-400">
                  <span className="font-mono text-[10px] text-zinc-500">ABOVE · </span>
                  Full voice platforms (Vapi / Retell / Bland): adopt their whole agent runtime
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-300">
              {businessOverview.wedgeInference}
            </p>
          </div>
        </div>

        {/* Dec 9 Seed Round & Public Traction Strip */}
        <div className="mt-8 rounded-xl border border-[#26b65a]/30 bg-[#111114] p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#26b65a]" />
              <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                Dec 9, 2026 Seed Round &amp; Public Traction
              </h3>
              <span className="rounded border border-[#26b65a]/30 bg-[#26b65a]/10 px-2 py-0.5 font-mono text-[10px] text-[#4ade80]">
                LAUNCHED {businessOverview.launched.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {seedSources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 underline decoration-white/20 underline-offset-2 transition-colors hover:text-[#4ade80]"
                >
                  {src.label}
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {seedTractionMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#16161a]/80 p-3.5"
              >
                <div>
                  <div className="font-display text-xl font-bold tracking-tight text-white tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[#4ade80]">{metric.label}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{metric.detail}</p>
                </div>
                <a
                  href={metric.source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400 underline decoration-white/20 underline-offset-2 hover:text-[#4ade80]"
                >
                  {metric.source.label}
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Differentiators vs Raw Carrier Primitives */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">
              Observed Differentiators vs. Raw Carrier Primitives
            </h3>
            <span className="font-mono text-[11px] text-zinc-500">Source-verified</span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((diff) => (
              <div
                key={diff.title}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white">{diff.title}</h4>
                    {diff.badge && (
                      <span className="shrink-0 rounded border border-[#26b65a]/30 bg-[#26b65a]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#4ade80]">
                        {diff.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{diff.detail}</p>
                </div>

                {diff.source && (
                  <div className="mt-3 pt-2">
                    <a
                      href={diff.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 transition-colors hover:text-[#4ade80]"
                    >
                      {diff.source.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
