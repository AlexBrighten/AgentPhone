import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useAppRouter } from './lib/router';
import { GeoAuditPage } from './pages/GeoAuditPage';
import { HomePage } from './pages/HomePage';
import { OutboundEnginePage } from './pages/OutboundEnginePage';
import { PlaybookPage } from './pages/PlaybookPage';

const ROUTE_TITLES = {
  '/': 'AgentPhone — GTM Work Prepared for Manav & Meet',
  '/geo-audit': '01 GEO Audit — AgentPhone GTM Work',
  '/outbound-engine': '02 Signal-Based Outbound — AgentPhone GTM Work',
  '/playbook': '03 30-Day Playbook — AgentPhone GTM Work',
} as const;

export function App() {
  const { route, navigate } = useAppRouter();
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <div className="bg-[#26b65a] px-4 py-2 text-center text-[#052e16]">
        <div className="mx-auto inline-flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[11px] font-bold leading-snug">
          <span>Congrats on the Dec 9 $4.5M seed &amp; 50M+ calls/texts in 30 days</span>
          <a
            href="https://agentphone.ai/blog/seed-round"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-[#052e16]/35 bg-[#052e16]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#052e16] transition-colors hover:bg-[#052e16]/20"
          >
            Read announcement →
          </a>
        </div>
      </div>

      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
      />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/geo-audit' && <GeoAuditPage onNavigate={navigate} />}
        {route === '/outbound-engine' && <OutboundEnginePage onNavigate={navigate} />}
        {route === '/playbook' && <PlaybookPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onNavigate={navigate}
      />
      <Analytics />
    </div>
  );
}

export default App;
