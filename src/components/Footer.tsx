import { ArrowUpRight } from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import { epistemicBanner } from '../data/briefData';
import type { AppRoute } from '../lib/router';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
  onOpenCommandPalette: () => void;
}

interface FooterLinkItem {
  label: string;
  href: string;
  route?: AppRoute;
  hash?: string;
  external?: boolean;
  backToTop?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Work Pages',
    links: [
      { label: 'Overview', href: '/', route: '/' },
      { label: '01 · GEO Audit', href: '/geo-audit', route: '/geo-audit' },
      { label: '02 · Outbound List', href: '/outbound-engine', route: '/outbound-engine' },
      { label: '03 · 30-Day Plan', href: '/playbook', route: '/playbook' },
      { label: '15-Minute Call', href: '/#call', route: '/', hash: 'call' },
    ],
  },
  {
    title: 'AgentPhone Links',
    links: [
      { label: 'agentphone.ai', href: 'https://agentphone.ai', external: true },
      { label: 'Seed Post (Dec 10)', href: 'https://agentphone.ai/blog/seed-round', external: true },
      {
        label: 'TechCrunch ($4.5M)',
        href: 'https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/',
        external: true,
      },
      { label: 'GitHub', href: 'https://github.com/AgentPhone-AI', external: true },
      { label: 'YC Company Page', href: 'https://www.ycombinator.com/companies/agentphone', external: true },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: candidateProfile.email, href: `mailto:${candidateProfile.email}` },
      { label: 'LinkedIn Profile', href: candidateProfile.linkedinUrl, external: true },
      { label: 'GitHub Profile', href: candidateProfile.githubUrl, external: true },
      { label: 'X (Twitter)', href: candidateProfile.xUrl, external: true },
    ],
  },
  {
    title: candidateProfile.name,
    links: [
      { label: 'Full Portfolio', href: candidateProfile.portfolioUrl, external: true },
      { label: 'Back to Top ↑', href: '#top', backToTop: true },
    ],
  },
];

export function Footer({ onNavigate, onOpenCommandPalette }: FooterProps) {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-10 w-full border-t border-white/10 bg-[#0d0f0e] text-white">
      {/* ⌘K Command Palette Navigation Trigger Bar */}
      <div className="border-b border-white/[0.08] bg-[#080909] px-4 py-3.5 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-xs select-none">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#26b65a] shadow-[0_0_8px_#26b65a]" />
            <span className="font-bold tracking-[0.18em] text-white uppercase">
              DOCUMENT INDEX
            </span>
            <span className="hidden text-zinc-600 sm:inline">|</span>
            <span className="hidden text-xs tracking-wider text-zinc-400 sm:inline">
              APPLICANT, FOUNDING GTM ENGINEER · AGENTPHONE
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Open Document Index (Press ⌘K or Ctrl+K)"
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-white/15 bg-black/60 px-3.5 py-1.5 text-zinc-300 transition-all hover:border-[#26b65a] hover:bg-black hover:text-white hover:shadow-[0_0_16px_rgba(38,182,90,0.28)]"
          >
            <span className="text-[11px] font-medium text-zinc-400 group-hover:text-zinc-200">
              PRESS
            </span>
            <kbd className="rounded-xs border border-white/20 bg-[#111412] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#4ade80] transition-colors group-hover:border-[#26b65a]">
              ⌘K
            </kbd>
            <span className="text-[11px] font-bold tracking-wider text-white">TO NAVIGATE</span>
          </button>
        </div>
      </div>

      {/* Main Formal Footer Body */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identity & Summary */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <img
                  src="/agentphone.svg"
                  alt="AgentPhone logo"
                  className="h-6 w-6 shrink-0 object-contain"
                />
                <span className="font-display text-xl font-bold tracking-tight text-white uppercase sm:text-2xl">
                  {candidateProfile.name}
                </span>
                <span className="rounded-full border border-[#26b65a]/40 bg-[#26b65a]/15 px-2.5 py-0.5 font-mono text-[10.5px] font-bold tracking-wider text-[#4ade80] uppercase">
                  {candidateProfile.roleTitle}
                </span>
              </div>

              <p className="max-w-md text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Unprompted GTM work prepared after AgentPhone&apos;s Dec 9 $4.5M seed announcement:
                60 live AI visibility checks, a runnable 10-company outbound list, and a 30-day plan.
              </p>

              <div className="mt-4 flex items-center gap-2 font-mono text-xs text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-[#26b65a]" />
                <span>Updated {candidateProfile.researchDate}</span>
              </div>
            </div>

            {/* Quick Action Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-white/15"
              >
                <span>Document Index</span>
                <kbd className="rounded bg-black/50 px-1.5 py-0.5 text-[11px] text-[#4ade80]">
                  ⌘K
                </kbd>
              </button>
              <a
                href={candidateProfile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-transparent px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-300 no-underline transition-colors hover:bg-white/10 hover:text-white"
              >
                <span>Full Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right Columns: Structured Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#4ade80] uppercase">
                  {col.title}
                </span>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 text-xs sm:text-[13px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.route ? (
                        <a
                          href={link.href}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            onNavigate(link.route!, link.hash);
                          }}
                          className="text-zinc-400 no-underline transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      ) : link.backToTop ? (
                        <a
                          href="#top"
                          onClick={scrollToTop}
                          className="text-zinc-400 no-underline transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <a
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          className="group inline-flex items-center gap-1 break-all text-zinc-400 no-underline transition-colors hover:text-white"
                        >
                          <span>{link.label}</span>
                          {link.external && (
                            <ArrowUpRight className="h-3 w-3 shrink-0 text-zinc-500 transition-colors group-hover:text-white" />
                          )}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Outside-in Research Note */}
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-zinc-400 md:flex-row md:items-center">
          <div className="flex items-start gap-2 md:items-center">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#26b65a] md:mt-0" />
            <span>{epistemicBanner.disclaimer}</span>
          </div>
          <div className="shrink-0 text-xs text-zinc-400">
            Prepared by {candidateProfile.name} for{' '}
            <a
              href="https://agentphone.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#4ade80] hover:underline"
            >
              AgentPhone
            </a>
            .
          </div>
        </div>

        {/* Unofficial Site Disclaimer */}
        <div className="mt-5 rounded border border-white/10 bg-[#080909] px-4 py-3 text-xs leading-relaxed text-zinc-400">
          <strong className="mr-2 font-mono text-[11px] tracking-wider text-zinc-200 uppercase">
            Unofficial Site Disclaimer:
          </strong>
          This is an unprompted application micro-site created independently by {candidateProfile.name}.
          It is not an official website of AgentPhone (Relay Innovations, Inc.) and is not affiliated
          with or endorsed by AgentPhone.
        </div>

        {/* Bottom Legal & Navigation Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <div>
            <span className="text-zinc-400">
              {candidateProfile.name}, applicant for Founding GTM Engineer
            </span>
            <span className="mx-2 text-zinc-700">·</span>
            <span>Research date: {candidateProfile.researchDate}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://agentphone.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 no-underline transition-colors hover:text-white"
            >
              Official agentphone.ai ↗
            </a>
            <a
              href="#top"
              onClick={scrollToTop}
              className="text-zinc-400 no-underline transition-colors hover:text-white"
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
