import { useState } from 'react';
import { ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import { BusinessSection } from '../components/BusinessSection';
import { CallCtaBlock } from '../components/CallCtaBlock';
import { CopyLinkButton } from '../components/CopyLinkButton';
import { HypothesesSection } from '../components/HypothesesSection';
import { IcpFunnelSection } from '../components/IcpFunnelSection';
import { MarketMapSection } from '../components/MarketMapSection';
import { RoadmapSection } from '../components/RoadmapSection';
import { epistemicBanner, openQuestions, type HypothesisCategory } from '../data/briefData';
import type { AppRoute } from '../lib/router';

interface PlaybookPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const sectionAnchors = [
  { id: 'business', label: '01 Business' },
  { id: 'market', label: '02 Market' },
  { id: 'funnel', label: '03 ICP & Funnel' },
  { id: 'hypotheses', label: '04 Hypotheses' },
  { id: 'roadmap', label: '05 30-Day Plan' },
  { id: 'questions', label: '06 Open Questions (5)' },
];

export function PlaybookPage({ onNavigate }: PlaybookPageProps) {
  const [hypothesisCategory, setHypothesisCategory] = useState<HypothesisCategory>('all');
  const [highlightedHypothesis, setHighlightedHypothesis] = useState<string | null>(null);

  const handleSelectHypothesis = (code: string) => {
    setHypothesisCategory('all');
    setHighlightedHypothesis(code);
    requestAnimationFrame(() => {
      document.getElementById(`hypothesis-${code}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    });
    setTimeout(() => {
      setHighlightedHypothesis((current) => (current === code ? null : current));
    }, 2800);
  };

  return (
    <div>
      {/* Playbook header */}
      <section className="border-b border-white/[0.08] bg-grid-subtle">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-[#4ade80]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to overview
            </a>
            <div className="flex items-center gap-2">
              <span className="rounded border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                Updated Dec 10, 2026
              </span>
              <CopyLinkButton compact />
            </div>
          </div>

          <span className="mt-6 block font-mono text-xs uppercase tracking-widest text-[#26b65a]">
            Card 03 / Post-Seed GTM Playbook
          </span>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Where growth could come from — and the 30-day test sequence
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {epistemicBanner.lead} {epistemicBanner.context}
          </p>

          {/* In-page anchor strip */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {sectionAnchors.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-md border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#26b65a]/45 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <BusinessSection />
      <MarketMapSection />
      <IcpFunnelSection onSelectHypothesis={handleSelectHypothesis} />
      <HypothesesSection
        category={hypothesisCategory}
        onCategoryChange={setHypothesisCategory}
        highlightedCode={highlightedHypothesis}
      />
      <RoadmapSection onSelectHypothesis={handleSelectHypothesis} />

      {/* 06 / Five Sharp Questions (trimmed of facts already answered by Dec 9-10 news) */}
      <section id="questions" className="border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-widest text-[#26b65a]">
              06 / What I still cannot see from outside
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Five sharp questions (trimmed of anything TechCrunch already answered)
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {openQuestions.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/[0.08] bg-[#111114] p-5"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#4ade80]">
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>QUESTION 0{idx + 1}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {item.question}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.whyItMatters}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <a
              href="/geo-audit"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/geo-audit');
              }}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#4ade80] hover:underline"
            >
              Inspect 01 / GEO Audit (/geo-audit)
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/outbound-engine"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/outbound-engine');
              }}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#4ade80] hover:underline"
            >
              Inspect 02 / Outbound Engine (/outbound-engine)
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <CallCtaBlock id="playbook-call" />
    </div>
  );
}
