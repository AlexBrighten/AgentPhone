import { useEffect, useState } from 'react';
import {
  FileText,
  LayoutGrid,
  Mail,
  Menu,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import type { AppRoute } from '../lib/router';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS: {
  label: string;
  route: AppRoute;
  hash?: string;
  icon: typeof LayoutGrid;
}[] = [
  { label: 'Overview', route: '/', icon: LayoutGrid },
  { label: 'GEO Audit', route: '/geo-audit', icon: Search },
  { label: 'Outbound', route: '/outbound-engine', icon: Terminal },
  { label: 'Playbook', route: '/playbook', icon: FileText },
  { label: 'Discuss', route: '/', hash: 'call', icon: Sparkles },
];

export function Navbar({ currentRoute, onNavigate, onOpenCommandPalette }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const mailHref = `mailto:${candidateProfile.email}?subject=AgentPhone%20Founding%20GTM%20Engineer%20-%20Alex%20Job%20A`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#222222] bg-[#08080a]/95 font-sans backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        {/* Left: Alex Job A X AgentPhone Logo */}
        <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-3">
          <a
            href="/"
            onClick={(e) => handleRouteClick(e, '/')}
            title="Alex Job A — Overview"
            className="whitespace-nowrap text-xs font-bold tracking-tight text-white no-underline transition-colors hover:text-[#26b65a] sm:text-[15px]"
          >
            {candidateProfile.name}
          </a>

          <span className="select-none font-mono text-[10px] text-zinc-500 sm:text-xs">X</span>

          <a
            href="https://agentphone.ai"
            target="_blank"
            rel="noopener noreferrer"
            title="AgentPhone Official Website"
            className="group flex items-center gap-1.5 whitespace-nowrap no-underline sm:gap-2"
          >
            <img
              src="/agentphone.svg"
              alt="AgentPhone logo"
              className="h-5 w-5 shrink-0 object-contain transition-transform group-hover:scale-105 sm:h-6 sm:w-6"
            />
            <span className="text-xs font-bold tracking-tight text-white transition-colors group-hover:text-[#26b65a] sm:text-[15px]">
              AgentPhone
            </span>
          </a>

          <div className="ml-1 hidden h-4 w-[1px] bg-[#262626] lg:block xl:ml-2" />
        </div>

        {/* Center: Desktop Navigation Links with vertical hairlines */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-0.5 text-xs text-zinc-300 lg:flex"
        >
          {NAV_ITEMS.map((item, index) => {
            const Icon = item.icon;
            const isActive =
              !item.hash && currentRoute === item.route;
            const href = item.hash ? `${item.route}#${item.hash}` : item.route;
            return (
              <div key={item.label} className="flex items-center">
                <a
                  href={href}
                  onClick={(e) => handleRouteClick(e, item.route, item.hash)}
                  className={`group flex items-center gap-1.5 whitespace-nowrap px-1.5 py-1.5 text-[11.5px] no-underline transition-all hover:-translate-y-0.5 xl:px-2.5 xl:text-[12.5px] ${
                    isActive ? 'font-semibold text-[#4ade80]' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <Icon
                    className={`hidden h-3.5 w-3.5 shrink-0 transition-colors xl:block ${
                      isActive
                        ? 'text-[#26b65a]'
                        : 'text-zinc-400 group-hover:text-[#26b65a]'
                    }`}
                  />
                  <span>{item.label}</span>
                </a>

                {index < NAV_ITEMS.length - 1 && (
                  <div className="h-3.5 w-[1px] bg-[#262626]" />
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Action Buttons */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* ⌘K Index Trigger */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Open Document Index (⌘K or Ctrl+K)"
            className="hidden cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[#383838] bg-[#141414] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#26b65a]/60 hover:bg-white/[0.04] hover:text-white sm:inline-flex"
          >
            <kbd className="font-bold text-[#4ade80]">⌘K</kbd>
            <span>Index</span>
          </button>

          {/* PORTFOLIO */}
          <a
            href={candidateProfile.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Alex Job A. Portfolio"
            className="hidden cursor-pointer items-center justify-center whitespace-nowrap border border-[#383838] bg-transparent px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-100 no-underline transition-colors hover:border-[#26b65a]/60 hover:bg-white/[0.04] hover:text-white sm:inline-flex"
          >
            PORTFOLIO
          </a>

          {/* EMAIL (Signature Green Button) */}
          <a
            href={mailHref}
            title="Email Alex Job A."
            className="inline-flex cursor-pointer items-center justify-center gap-1 whitespace-nowrap bg-[#26b65a] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#052e16] no-underline shadow-xs transition-colors hover:bg-[#2ed068] sm:gap-1.5 sm:px-3.5 sm:text-xs"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>EMAIL</span>
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="cursor-pointer border border-[#383838] bg-[#141414] p-1.5 text-zinc-400 transition-colors hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="space-y-3 border-t border-[#222222] bg-[#08080a] px-4 py-4 font-sans lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = !item.hash && currentRoute === item.route;
              const href = item.hash ? `${item.route}#${item.hash}` : item.route;
              return (
                <a
                  key={item.label}
                  href={href}
                  onClick={(e) => handleRouteClick(e, item.route, item.hash)}
                  className={`flex items-center gap-2 p-2 text-xs no-underline transition-colors ${
                    isActive
                      ? 'bg-[#26b65a]/10 font-semibold text-[#4ade80]'
                      : 'text-zinc-300 hover:bg-[#141414] hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${isActive ? 'text-[#26b65a]' : 'text-zinc-400'}`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[#222222] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#383838] bg-[#141414] py-2 font-mono text-xs font-semibold tracking-wider text-zinc-200 transition-colors hover:border-[#26b65a]/50"
            >
              <kbd className="font-bold text-[#4ade80]">⌘K</kbd>
              <span>Index</span>
            </button>
            <a
              href={candidateProfile.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex flex-1 items-center justify-center border border-[#383838] bg-transparent py-2 text-center font-mono text-xs font-semibold uppercase tracking-wider text-zinc-100 no-underline transition-colors hover:border-zinc-400"
            >
              PORTFOLIO
            </a>
            <a
              href={mailHref}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#26b65a] py-2 text-center font-mono text-xs font-bold uppercase tracking-wider text-[#052e16] no-underline shadow-xs transition-colors hover:bg-[#2ed068]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>EMAIL</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
