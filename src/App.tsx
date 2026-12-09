import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { BusinessSection } from './components/BusinessSection';
import { HeroSection } from './components/HeroSection';
import { HypothesesSection } from './components/HypothesesSection';
import { IcpFunnelSection } from './components/IcpFunnelSection';
import { MarketMapSection } from './components/MarketMapSection';
import { Navbar } from './components/Navbar';
import { DiscussSection } from './components/DiscussSection';
import { RoadmapSection } from './components/RoadmapSection';
import type { HypothesisCategory } from './data/briefData';

const sectionIds = [
  'business',
  'market',
  'funnel',
  'hypotheses',
  'roadmap',
  'discuss',
];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('business');
  const [hypothesisCategory, setHypothesisCategory] = useState<HypothesisCategory>('all');
  const [highlightedHypothesis, setHighlightedHypothesis] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.3],
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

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
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5]">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <BusinessSection />
        <MarketMapSection />
        <IcpFunnelSection onSelectHypothesis={handleSelectHypothesis} />
        <HypothesesSection
          category={hypothesisCategory}
          onCategoryChange={setHypothesisCategory}
          highlightedCode={highlightedHypothesis}
        />
        <RoadmapSection onSelectHypothesis={handleSelectHypothesis} />
        <DiscussSection />
      </main>
      <Analytics />
    </div>
  );
}

export default App;
