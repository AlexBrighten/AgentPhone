import { ArrowUpRight, PhoneCall } from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import type { AppRoute } from '../lib/router';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const routeLinks: { route: AppRoute; label: string; shortLabel: string }[] = [
  { route: '/', label: 'Overview', shortLabel: 'Home' },
  { route: '/geo-audit', label: '01 GEO Audit', shortLabel: '01 GEO' },
  { route: '/outbound-engine', label: '02 Outbound', shortLabel: '02 Outbound' },
  { route: '/playbook', label: '03 Playbook', shortLabel: '03 Playbook' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const hasBookingUrl = Boolean(candidateProfile.bookingUrl.trim());

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#08080a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#26b65a]/40 bg-[#26b65a]/15 text-[#26b65a]">
            <PhoneCall className="h-3.5 w-3.5" />
          </span>
          <span className="font-display font-semibold tracking-tight">AgentPhone</span>
          <span className="hidden rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
            GTM WORK
          </span>
        </a>

        <nav aria-label="Primary routes" className="hidden items-center gap-1 md:flex">
          {routeLinks.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'border border-[#26b65a]/35 bg-[#26b65a]/15 text-[#4ade80]'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                }`}
              >
                {item.label}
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
              className="inline-flex items-center gap-1.5 rounded-md bg-[#26b65a] px-3 py-1.5 text-xs font-semibold text-[#052e16] transition-colors hover:bg-[#2ed068]"
            >
              Book 15 min
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href="/#call"
              onClick={(e) => handleLinkClick(e, '/', 'call')}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#26b65a] px-3 py-1.5 text-xs font-semibold text-[#052e16] transition-colors hover:bg-[#2ed068]"
            >
              Book 15 min
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Mobile compact route bar */}
      <nav
        aria-label="Mobile routes"
        className="flex items-center gap-1 overflow-x-auto border-t border-white/[0.06] px-4 py-2 md:hidden"
      >
        {routeLinks.map((item) => {
          const isActive = currentRoute === item.route;
          return (
            <a
              key={item.route}
              href={item.route}
              onClick={(e) => handleLinkClick(e, item.route)}
              className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                isActive
                  ? 'border border-[#26b65a]/35 bg-[#26b65a]/15 text-[#4ade80]'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {item.shortLabel}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
