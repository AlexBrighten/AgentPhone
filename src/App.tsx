import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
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

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  return (
    <div className="flex min-h-screen flex-col bg-[#08080a] text-[#f4f4f5]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/geo-audit' && <GeoAuditPage onNavigate={navigate} />}
        {route === '/outbound-engine' && <OutboundEnginePage onNavigate={navigate} />}
        {route === '/playbook' && <PlaybookPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      <Analytics />
    </div>
  );
}

export default App;
