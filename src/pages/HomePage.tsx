import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { CallCtaBlock } from '../components/CallCtaBlock';
import { DossierCard, type DossierMetricTile, type DossierThemeKey } from '../components/DossierCard';
import { candidateProfile } from '../config/candidate';
import type { AppRoute } from '../lib/router';

interface HomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

interface WorkCardItem {
  num: string;
  total: string;
  theme: DossierThemeKey;
  route: AppRoute;
  pillLeft: string;
  pillRight: string;
  screenCaption: string;
  tiles: [
    DossierMetricTile,
    DossierMetricTile,
    DossierMetricTile,
    DossierMetricTile,
    DossierMetricTile,
    DossierMetricTile,
  ];
  tag: string;
  title: string;
  resultLine: string;
  ctaLabel: string;
}

const workCards: WorkCardItem[] = [
  {
    num: '01',
    total: '03',
    theme: 'emerald',
    route: '/geo-audit',
    pillLeft: 'Overall: 27 / 60',
    pillRight: 'ChatGPT: 1 / 10',
    screenCaption: 'GEO Audit · 6 AI Tools × 10 Buying Prompts (Dec 8–10)',
    tiles: [
      { value: '27 / 60', label: 'ALL MENTIONS' },
      { value: '1 / 10', label: 'CHATGPT' },
      { value: '6 / 6', label: 'MCP PROMPT' },
      { value: '9 / 60', label: '#1 OR CO-#1' },
      { value: '11 / 33', label: 'OFFICIAL URLS' },
      { value: '0 / 6', label: 'INFRA Q10' },
    ],
    tag: 'AI Visibility Intelligence',
    title: 'AGENTPHONE GEO AUDIT & TWILIO DRAFT',
    resultLine:
      'Mentioned in 27 of 60 live answers (1 of 10 on ChatGPT), plus a draft Twilio + Agent Connect comparison.',
    ctaLabel: 'EXPLORE GEO AUDIT',
  },
  {
    num: '02',
    total: '03',
    theme: 'cyan',
    route: '/outbound-engine',
    pillLeft: 'Raw Scan: 48',
    pillRight: 'Verified: 10',
    screenCaption: 'Outbound Engine · scripts/signal_scanner.mjs (Dec 10)',
    tiles: [
      { value: '48', label: 'RAW SIGNALS' },
      { value: '10', label: 'VERIFIED ROWS' },
      { value: '8', label: 'GITHUB ORGS' },
      { value: '6', label: 'VOICE AI JOBS' },
      { value: '34', label: 'YC HIRING' },
      { value: '0', label: 'PRIVATE EMAILS' },
    ],
    tag: 'Signal-Based Outbound',
    title: 'LIVE SIGNAL SCANNER & 10 VERIFIED PITCHES',
    resultLine:
      'Zero-dependency script pulling 48 live public buying triggers, hand-verified down to 10 company-level pitches.',
    ctaLabel: 'EXPLORE OUTBOUND ENGINE',
  },
  {
    num: '03',
    total: '03',
    theme: 'amber',
    route: '/playbook',
    pillLeft: '7,500 Customers',
    pillRight: '~25% Paid',
    screenCaption: 'GTM Playbook · TechCrunch + Dec 10 Seed Post',
    tiles: [
      { value: '$4.5M', label: 'DEC 9 SEED' },
      { value: '50M+', label: '30D CALLS/TEXTS' },
      { value: '~25%', label: 'PAID SHARE' },
      { value: 'TEST #1', label: 'ONBOARDING' },
      { value: '6', label: 'EXPERIMENTS' },
      { value: '5', label: 'SHARP QUESTIONS' },
    ],
    tag: 'Post-Seed GTM Strategy',
    title: '30-DAY PLAYBOOK & EXPERIMENT ROADMAP',
    resultLine:
      'Keep the ~25% paid share across 7,500 customers while scaling signups, fix AI answer gaps, and test signal outbound.',
    ctaLabel: 'EXPLORE 30-DAY PLAYBOOK',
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
      {/* Centered Emerald Hero */}
      <section className="bg-hero-emerald relative overflow-hidden border-b border-white/[0.08]">
        <div className="mx-auto max-w-5xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pb-24 sm:pt-20">
          {/* Eyebrow line */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-zinc-300">
            <span>Unprompted task for GTM role by</span>
            <a
              href="https://alexjobbrighten.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#4ade80] underline decoration-[#26b65a]/50 underline-offset-4 transition-colors hover:text-white"
            >
              Alex Job Brighten
            </a>
          </div>

          {/* 2-line Centered Display Headline */}
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold tracking-[-0.035em] text-white sm:text-6xl sm:leading-[1.03]">
            Where growth comes from
            <br />
            for AgentPhone
          </h1>

          {/* Concise Centered Subtitle */}
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            I&apos;ve studied your business, audited 60 live AI answers, built a runnable
            signal-outbound scanner, and updated a 30-day plan around your Dec 9 seed news.
          </p>

          {/* Top Proof Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
            <a
              href="/geo-audit"
              onClick={(e) => handleOpenCard(e, '/geo-audit')}
              className="rounded-full border border-[#26b65a]/35 bg-[#0d1912]/90 px-3 py-1 text-zinc-200 transition-colors hover:border-[#26b65a]/70 hover:text-white"
            >
              <span className="font-bold text-[#4ade80]">27/60</span> mentions
            </a>
            <a
              href="/geo-audit"
              onClick={(e) => handleOpenCard(e, '/geo-audit')}
              className="rounded-full border border-white/15 bg-[#0d1210]/90 px-3 py-1 text-zinc-200 transition-colors hover:border-[#26b65a]/60 hover:text-white"
            >
              <span className="font-bold text-amber-300">1/10</span> on ChatGPT
            </a>
            <a
              href="/geo-audit"
              onClick={(e) => handleOpenCard(e, '/geo-audit')}
              className="rounded-full border border-[#26b65a]/35 bg-[#0d1912]/90 px-3 py-1 text-zinc-200 transition-colors hover:border-[#26b65a]/70 hover:text-white"
            >
              <span className="font-bold text-[#4ade80]">6/6</span> on MCP prompt
            </a>
          </div>

          {/* Clean Dual Pill CTA Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#26b65a] px-6 py-2.5 text-sm font-semibold text-[#052e16] shadow-[0_0_28px_rgba(38,182,90,0.3)] transition-colors hover:bg-[#2ed068]"
            >
              Explore the work
              <ArrowDownRight className="h-4 w-4" />
            </a>

            {hasBookingUrl ? (
              <a
                href={candidateProfile.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a120d]/90 px-6 py-2.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors hover:border-[#26b65a]/50 hover:text-white"
              >
                Let&apos;s discuss
                <ArrowRight className="h-4 w-4 text-[#4ade80]" />
              </a>
            ) : (
              <a
                href="#call"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('call')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a120d]/90 px-6 py-2.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors hover:border-[#26b65a]/50 hover:text-white"
              >
                Let&apos;s discuss
                <ArrowRight className="h-4 w-4 text-[#4ade80]" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Three Stacked Dossier Work Cards */}
      <section id="work" className="border-b border-white/[0.08] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
                Work Index
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                What I&apos;ve already built for AgentPhone
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              Dec 8–10, 2026 · Public sources + own captures
            </span>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {workCards.map((card) => (
              <DossierCard
                key={card.route}
                num={card.num}
                total={card.total}
                theme={card.theme}
                pillLeft={card.pillLeft}
                pillRight={card.pillRight}
                screenCaption={card.screenCaption}
                tiles={card.tiles}
                tag={card.tag}
                title={card.title}
                body={card.resultLine}
                href={card.route}
                onClick={(e) => handleOpenCard(e, card.route)}
                ctaLabel={card.ctaLabel}
              />
            ))}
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
