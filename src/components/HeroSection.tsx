import { ArrowDownRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import { epistemicBanner } from '../data/briefData';

export function HeroSection() {
  const hasBookingUrl = Boolean(candidateProfile.bookingUrl.trim());

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-grid-subtle"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-3xl rounded-full bg-[#26b65a]/[0.09] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-18 sm:pt-16">
        <div className="mb-6 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#26b65a]/35 bg-[#26b65a]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#4ade80]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#26b65a]" />
            Prepared for {candidateProfile.preparedFor} · YC P26
          </span>
          <span className="rounded-full border border-white/10 bg-[#111114] px-3 py-1 font-mono text-[11px] text-zinc-400">
            {candidateProfile.roleTitle} · {candidateProfile.researchDate}
          </span>
        </div>

        <h1 className="max-w-4xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
          Where growth could come from for{' '}
          <span className="text-[#26b65a]">AgentPhone</span> — and a 30-day plan to test it.
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {epistemicBanner.lead} {epistemicBanner.context}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {hasBookingUrl ? (
            <a
              href={candidateProfile.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2.5 text-sm font-semibold text-[#052e16] transition-all hover:bg-[#2ed068]"
            >
              Book 15-min pressure-test call
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <a
              href="#discuss"
              className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2.5 text-sm font-semibold text-[#052e16] transition-all hover:bg-[#2ed068]"
            >
              15-min call agenda
              <ArrowDownRight className="h-4 w-4" />
            </a>
          )}

          <a
            href="#hypotheses"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111114] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
          >
            Jump to 6 hypotheses (H1–H6)
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#26b65a]" />
            Every fact linked to a public source
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Inferences &amp; bottlenecks explicitly tagged
          </span>
          <span className="font-mono text-zinc-500">
            Zero invented ARR, metrics, or customer quotes
          </span>
        </div>

        {/* 30-Second Founder Skim Strip */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#111114]/90 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                01 · Positioning Wedge
              </span>
              <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                INFERENCE
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              Sits between raw carriers (Twilio/Telnyx) and bundled voice platforms (Vapi/Retell):{' '}
              <span className="font-medium text-white">
                “give my agent a phone identity across channels”
              </span>{' '}
              via MCP, coding agents, and iMessage.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114]/90 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                02 · First Bet (Weeks 1–2)
              </span>
              <span className="rounded border border-[#26b65a]/30 bg-[#26b65a]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#4ade80]">
                PRIORITY #1
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              Instrument activation &amp; cut time-to-first-call under 10 minutes (H6), then ship
              a copy-paste MCP starter kit (H2) and 3 comparison/GEO pages (H1).
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114]/90 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                03 · Goal of 15-Min Call
              </span>
              <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                3 TOPICS
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              Map which paying customers fit{' '}
              <span className="font-medium text-white">Primary (B/C) vs Feeder (A) vs Test (D)</span>,
              pressure-test the bottleneck, and pick one 14-day experiment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
