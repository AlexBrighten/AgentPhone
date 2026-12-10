import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Search, X } from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import type { AppRoute } from '../lib/router';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

interface IndexEntry {
  code: string;
  title: string;
  desc: string;
  keywords: string[];
  action:
    | { type: 'route'; route: AppRoute; hash?: string }
    | { type: 'link'; href: string }
    | { type: 'copy'; text: string; isCurrentUrl?: boolean };
}

const INDEX_ENTRIES: IndexEntry[] = [
  {
    code: 'RT-00',
    title: 'Overview & Work Index',
    desc: 'Hero signal summary, 3 work cards, proof points, and 15-min agenda',
    keywords: ['home', 'hero', 'overview', 'work', 'cards', 'about', 'alex'],
    action: { type: 'route', route: '/' },
  },
  {
    code: 'RT-01',
    title: '01 / GEO Audit (60 Captures)',
    desc: '27/60 AI mentions, 1/10 ChatGPT, filterable table & Twilio + TAC draft',
    keywords: ['geo', 'audit', 'chatgpt', 'claude', 'perplexity', 'twilio', 'table', 'seo'],
    action: { type: 'route', route: '/geo-audit' },
  },
  {
    code: 'RT-02',
    title: '02 / Signal-Based Outbound Engine',
    desc: '48 live signals → 10 hand-verified companies + runnable Node scanner',
    keywords: ['outbound', 'signals', 'github', 'ashby', 'yc', 'pitch', 'script', 'scanner'],
    action: { type: 'route', route: '/outbound-engine' },
  },
  {
    code: 'RT-03',
    title: '03 / Post-Seed GTM Playbook',
    desc: 'Dec 9–10 traction, market map, ICP & funnel, H1–H6, 30-day plan & 5 questions',
    keywords: ['playbook', 'hypotheses', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'icp', 'funnel'],
    action: { type: 'route', route: '/playbook' },
  },
  {
    code: 'SEC-01',
    title: 'Five Sharp Open Questions',
    desc: 'What cannot be observed outside-in after the Dec 9–10 announcements',
    keywords: ['questions', 'open', 'founder', 'call', '10dlc', 'conversion'],
    action: { type: 'route', route: '/playbook', hash: 'questions' },
  },
  {
    code: 'SEC-02',
    title: '15-Minute Call, Work & About',
    desc: 'GTM role ask, immediate remote cadence, 5 work links & brief bio',
    keywords: ['agenda', 'discuss', 'call', '15', 'meeting', 'about', 'works', 'cv'],
    action: { type: 'route', route: '/', hash: 'call' },
  },
  {
    code: 'ACT-01',
    title: 'Copy Current Page Link',
    desc: 'Copy exact URL of the route you are viewing',
    keywords: ['copy', 'link', 'url', 'share'],
    action: { type: 'copy', text: '', isCurrentUrl: true },
  },
  {
    code: 'ACT-02',
    title: 'Copy Email Address',
    desc: candidateProfile.email,
    keywords: ['email', 'mail', 'copy', 'alex', 'contact'],
    action: { type: 'copy', text: candidateProfile.email },
  },
  {
    code: 'EXT-01',
    title: 'AgentPhone Official Site',
    desc: 'agentphone.ai',
    keywords: ['agentphone', 'official', 'site', 'product'],
    action: { type: 'link', href: 'https://agentphone.ai' },
  },
  {
    code: 'EXT-02',
    title: 'Alex Job A — Portfolio',
    desc: 'alexjobbrighten.vercel.app',
    keywords: ['portfolio', 'alex', 'website'],
    action: { type: 'link', href: candidateProfile.portfolioUrl },
  },
  {
    code: 'EXT-03',
    title: 'GitHub Profile',
    desc: 'github.com/AlexBrighten',
    keywords: ['github', 'code', 'git'],
    action: { type: 'link', href: candidateProfile.githubUrl },
  },
  {
    code: 'EXT-04',
    title: 'LinkedIn Profile',
    desc: 'linkedin.com/in/alexjob3606',
    keywords: ['linkedin', 'social', 'profile'],
    action: { type: 'link', href: candidateProfile.linkedinUrl },
  },
  {
    code: 'EXT-05',
    title: 'X (Twitter) Profile',
    desc: 'x.com/alex_brighten',
    keywords: ['x', 'twitter', 'social'],
    action: { type: 'link', href: candidateProfile.xUrl },
  },
];

export function CommandPalette({ isOpen, onClose, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDEX_ENTRIES;
    return INDEX_ENTRIES.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    );
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
    setCopiedCode(null);
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const runEntry = async (entry: IndexEntry) => {
    if (entry.action.type === 'route') {
      onClose();
      onNavigate(entry.action.route, entry.action.hash);
      return;
    }
    if (entry.action.type === 'link') {
      onClose();
      window.open(entry.action.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (entry.action.type === 'copy') {
      const value = entry.action.isCurrentUrl ? window.location.href : entry.action.text;
      try {
        await navigator.clipboard.writeText(value);
        setCopiedCode(entry.code);
        setTimeout(() => {
          setCopiedCode(null);
          onClose();
        }, 900);
      } catch {
        onClose();
      }
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        void runEntry(filtered[selectedIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Document index"
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden border border-[#2b2b2e] bg-[#0d0d0f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#26b65a]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to route, section, or link..."
            className="w-full bg-transparent font-mono text-xs text-white placeholder:text-zinc-500 focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close index"
            className="border border-white/10 bg-[#141417] p-1 text-zinc-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto divide-y divide-white/[0.05]">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-zinc-500">
              No matching entries.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const isCopied = copiedCode === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => void runEntry(item)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                    isSelected ? 'bg-[#26b65a]/10' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 shrink-0 border border-white/10 bg-[#141417] px-1.5 py-0.5 font-mono text-[10px] text-[#4ade80]">
                      {item.code}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white sm:text-sm">
                        {item.title}
                      </div>
                      <div className="truncate text-[11px] text-zinc-400">{item.desc}</div>
                    </div>
                  </div>
                  <div className="shrink-0 text-zinc-500">
                    {item.action.type === 'copy' ? (
                      isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[#26b65a]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#111114] px-4 py-2 font-mono text-[10px] text-zinc-500">
          <span>↑↓ navigate · ↵ open</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  );
}
