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
  '/': 'Alex Job A, applicant for Founding GTM Engineer — Work for AgentPhone',
  '/geo-audit': '01 GEO Audit — Alex Job A, applicant for Founding GTM Engineer',
  '/outbound-engine': '02 Outbound List — Alex Job A, applicant for Founding GTM Engineer',
  '/playbook': '03 30-Day Playbook — Alex Job A, applicant for Founding GTM Engineer',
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
        <div className="mx-auto max-w-6xl font-mono text-[11px] font-bold leading-snug">
          Congrats on your $4.5M seed round and 50M+ calls and texts in 30 days!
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

      <Footer
        onNavigate={navigate}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
      />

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
