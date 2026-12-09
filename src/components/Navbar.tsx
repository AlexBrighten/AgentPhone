import { ArrowUpRight, PhoneCall } from 'lucide-react';
import { candidateProfile } from '../config/candidate';

interface NavbarProps {
  activeSection: string;
}

const navLinks = [
  { id: 'business', label: '01 Business' },
  { id: 'market', label: '02 Market' },
  { id: 'funnel', label: '03 ICP & Funnel' },
  { id: 'hypotheses', label: '04 Hypotheses' },
  { id: 'roadmap', label: '05 30-Day Plan' },
  { id: 'discuss', label: '06 Discuss' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const hasBookingUrl = Boolean(candidateProfile.bookingUrl.trim());

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#08080a]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#26b65a]/40 bg-[#26b65a]/15 text-[#26b65a]">
            <PhoneCall className="h-3.5 w-3.5" />
          </span>
          <span className="font-display font-semibold tracking-tight">AgentPhone</span>
          <span className="hidden rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
            GTM BRIEF
          </span>
        </a>

        <nav
          aria-label="Brief sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'bg-white/[0.08] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {hasBookingUrl ? (
            <a
              href={candidateProfile.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#26b65a] px-3 py-1.5 text-xs font-semibold text-[#052e16] transition-all hover:bg-[#2ed068]"
            >
              Book 15-min call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href="#discuss"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#26b65a] px-3 py-1.5 text-xs font-semibold text-[#052e16] transition-all hover:bg-[#2ed068]"
            >
              15-min call agenda
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
