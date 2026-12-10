import { ArrowRight, ExternalLink } from 'lucide-react';
import type { SourceLink } from '../data/briefData';
import type { AppRoute } from '../lib/router';

interface SourceLinksProps {
  sources: SourceLink[];
  onNavigate?: (route: AppRoute, hash?: string) => void;
  className?: string;
}

/** Renders compact source badges right beside the claims they support. */
export function SourceLinks({ sources, onNavigate, className = '' }: SourceLinksProps) {
  if (sources.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {sources.map((src) => {
        if (src.internalRoute && onNavigate) {
          const targetRoute = src.internalRoute;
          return (
            <a
              key={`${src.label}-${src.url}`}
              href={targetRoute}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigate(targetRoute);
              }}
              className="inline-flex items-center gap-1 rounded border border-[#26b65a]/30 bg-[#26b65a]/10 px-2 py-0.5 font-mono text-[10.5px] text-[#4ade80] transition-colors hover:border-[#26b65a]/60 hover:bg-[#26b65a]/20"
            >
              {src.label}
              <ArrowRight className="h-2.5 w-2.5" />
            </a>
          );
        }

        return (
          <a
            key={`${src.label}-${src.url}`}
            href={src.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#16161a] px-2 py-0.5 font-mono text-[10.5px] text-zinc-300 transition-colors hover:border-[#26b65a]/45 hover:text-[#4ade80]"
          >
            {src.label}
            <ExternalLink className="h-2.5 w-2.5 text-zinc-500" />
          </a>
        );
      })}
    </div>
  );
}
