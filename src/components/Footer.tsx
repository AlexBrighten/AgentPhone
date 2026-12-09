import { Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import { epistemicBanner } from '../data/briefData';
import type { AppRoute } from '../lib/router';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const links = [
    candidateProfile.email
      ? { label: 'Email', href: `mailto:${candidateProfile.email}`, icon: Mail, external: false }
      : null,
    candidateProfile.githubUrl
      ? { label: 'GitHub', href: candidateProfile.githubUrl, icon: Github, external: true }
      : null,
    candidateProfile.xUrl
      ? { label: 'X', href: candidateProfile.xUrl, icon: MessageSquare, external: true }
      : null,
    candidateProfile.linkedinUrl
      ? { label: 'LinkedIn', href: candidateProfile.linkedinUrl, icon: Linkedin, external: true }
      : null,
  ].filter(Boolean) as {
    label: string;
    href: string;
    icon: typeof Mail;
    external: boolean;
  }[];

  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
            <span className="font-mono text-zinc-300">
              Updated {candidateProfile.researchDate}
            </span>
            <span className="text-zinc-700">·</span>
            <a
              href="/geo-audit"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/geo-audit');
              }}
              className="font-mono hover:text-[#4ade80]"
            >
              /geo-audit
            </a>
            <a
              href="/outbound-engine"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/outbound-engine');
              }}
              className="font-mono hover:text-[#4ade80]"
            >
              /outbound-engine
            </a>
            <a
              href="/playbook"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/playbook');
              }}
              className="font-mono hover:text-[#4ade80]"
            >
              /playbook
            </a>
          </div>

          {links.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#26b65a]/40 hover:text-white"
                  >
                    <Icon className="h-3 w-3" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <p className="mt-4 max-w-4xl text-xs leading-relaxed text-zinc-500">
          {epistemicBanner.disclaimer}
        </p>
      </div>
    </footer>
  );
}
