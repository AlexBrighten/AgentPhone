import { ArrowDownRight, ArrowRight, ArrowUpRight, FileText, Radar, Terminal } from 'lucide-react';
import { CallCtaBlock } from '../components/CallCtaBlock';
import { CopyLinkButton } from '../components/CopyLinkButton';
import { candidateProfile } from '../config/candidate';
import type { AppRoute } from '../lib/router';

interface HomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const workCards: {
  index: string;
  route: AppRoute;
  icon: typeof Radar;
  title: string;
  resultLine: string;
  summary: string;
  deliverables: string[];
}[] = [
  {
    index: '01 / GEO AUDIT',
    route: '/geo-audit',
    icon: Radar,
    title: 'AI Visibility (GEO) Audit',
    resultLine: '27 / 60 AI mentions (6 / 6 MCP · 1 / 10 ChatGPT · 0 / 6 Q10) + Twilio draft',
    summary:
      'Filterable 60-cell table across 6 AI assistants × 10 prompts, 3 sourced findings, and a ready-to-publish Twilio + Agent Connect comparison draft.',
    deliverables: ['60-row filterable table', '3 sourced findings', 'Twilio + Agent Connect draft'],
  },
  {
    index: '02 / OUTBOUND ENGINE',
    route: '/outbound-engine',
    icon: Terminal,
    title: 'Signal-Based Outbound',
    resultLine: '48 live public signals pulled · 10 hand-verified companies with two-line pitches',
    summary:
      'Zero-dependency script scanning GitHub orgs (Twilio/Telnyx/Linq), open Ashby Voice AI jobs, and YC hiring tags—filtered to 10 verified company-level rows with runnable code.',
    deliverables: ['Runnable Node scanner', '10 verified company rows', 'Tailored 2-line pitches'],
  },
  {
    index: '03 / 30-DAY PLAYBOOK',
    route: '/playbook',
    icon: FileText,
    title: 'Post-Seed GTM Playbook',
    resultLine: 'Protect ~25% paid conversion across 7,500 users + prioritize GEO, outbound & partners',
    summary:
      'Updated with Dec 9–10 TechCrunch & founder seed metrics ($4.5M, 50M+ calls/texts in 30d), 6 testable hypotheses, 30-day sprint sequence, and 5 open questions.',
    deliverables: ['Sourced Dec 9–10 facts', '6 hypotheses (H1–H6)', '5 sharp founder questions'],
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const hasBookingUrl = Boolean(candidateProfile.bookingUrl.trim());

  const handleOpenCard = (e: React.MouseEvent, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-white/[0.08] bg-grid-subtle">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
          {/* Congratulation bar with one specific detail */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#26b65a]/35 bg-[#26b65a]/10 px-3 py-1 font-mono text-[11px] text-[#4ade80]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#26b65a]" />
              <span>
                Congrats on the Dec 9 $4.5M seed &amp; 50M+ calls/texts in 30 days · Prepared for{' '}
                {candidateProfile.preparedFor}
              </span>
            </div>
            <CopyLinkButton compact />
          </div>

          <h1 className="max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
            GTM work for <span className="text-[#26b65a]">AgentPhone</span> — built before asking for
            15 minutes.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            I&apos;ve studied your business, identified where growth could come from, and have a few
            hypotheses I&apos;d like to discuss with you. Open any card below for sourced results,
            runnable outbound code, and concrete next moves — every number cites a public source or
            my own dated capture.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111114] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/30"
            >
              Explore the work
              <ArrowDownRight className="h-4 w-4 text-[#26b65a]" />
            </a>

            {hasBookingUrl ? (
              <a
                href={candidateProfile.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2.5 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#2ed068]"
              >
                Book 15 min
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#call"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('call')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2.5 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#2ed068]"
              >
                Book 15 min
                <ArrowDownRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Three Work Cards */}
      <section id="work" className="border-b border-white/[0.08] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
                Work Index
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Three pieces of work — pick any card to inspect
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              Dec 8–10, 2026 · Public sources + own captures
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {workCards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.route}
                  href={card.route}
                  onClick={(e) => handleOpenCard(e, card.route)}
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#111114] p-6 transition-colors hover:border-[#26b65a]/55 hover:bg-[#131516]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#4ade80]">
                        {card.index}
                      </span>
                      <Icon className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-[#26b65a]" />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-white">
                      {card.title}
                    </h3>

                    {/* One-line result on the card face */}
                    <div className="mt-3 rounded-lg border border-[#26b65a]/25 bg-[#26b65a]/[0.07] px-3 py-2 font-mono text-xs leading-relaxed text-zinc-100 tabular-nums">
                      {card.resultLine}
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">{card.summary}</p>
                  </div>

                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {card.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#4ade80]">
                      <span>Open {card.route}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* About: Three short proof points tied to the job */}
      <section id="about" className="border-b border-white/[0.08] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7">
            <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
              Why This Role · {candidateProfile.roleTitle}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Three proof points tied directly to the job
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {candidateProfile.proofPoints.map((point) => (
              <div
                key={point.label}
                className="rounded-xl border border-white/[0.08] bg-[#111114] p-5"
              >
                <div className="font-mono text-[11px] text-[#4ade80]">{point.label}</div>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {point.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{point.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15-minute call agenda */}
      <CallCtaBlock id="call" />
    </div>
  );
}
