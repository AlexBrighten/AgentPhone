import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import { callAgenda, epistemicBanner } from '../data/briefData';

export function DiscussSection() {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyCallBrief = async () => {
    const lines = [
      '15-min call agenda — AgentPhone GTM Brief (Manav & Meet)',
      '',
      'Focus:',
      ...callAgenda.slots.map(
        (slot, idx) => `${idx + 1}. ${slot.title} (${slot.time}): ${slot.detail}`
      ),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be blocked in insecure contexts
    }
  };

  const hasBookingUrl = Boolean(candidateProfile.bookingUrl.trim());
  const hasEmail = Boolean(candidateProfile.email.trim());
  const hasX = Boolean(candidateProfile.xUrl.trim());
  const hasGithub = Boolean(candidateProfile.githubUrl.trim());
  const hasLinkedin = Boolean(candidateProfile.linkedinUrl.trim());

  return (
    <section id="discuss" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-[#26b65a]/35 bg-gradient-to-b from-[#131815] to-[#0f1012] p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#26b65a]/15 blur-3xl"
          />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#4ade80]">
                06 / What I’d like to discuss
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#26b65a]/35 bg-[#26b65a]/15 px-3 py-1 font-mono text-xs text-[#4ade80]">
                <Clock className="h-3.5 w-3.5" />
                15-minute founder conversation
              </span>
            </div>

            <h2 className="mt-3 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {callAgenda.headline}
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-200 sm:text-base">
              {callAgenda.narrative}
            </p>

            {/* 3-slot 15-min agenda */}
            <div className="mt-7 grid gap-3 md:grid-cols-3">
              {callAgenda.slots.map((slot) => (
                <div
                  key={slot.time}
                  className="rounded-xl border border-white/10 bg-[#0b0c0e]/80 p-4"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#4ade80]">
                    {slot.time}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-white">{slot.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{slot.detail}</p>
                </div>
              ))}
            </div>

            {/* Action row */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              {hasBookingUrl && (
                <a
                  href={candidateProfile.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2.5 text-sm font-semibold text-[#052e16] transition-all hover:bg-[#2ed068]"
                >
                  Book 15 min with {candidateProfile.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyCallBrief}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  hasBookingUrl
                    ? 'border border-white/15 bg-[#16161a] text-zinc-100 hover:border-white/25'
                    : 'bg-[#26b65a] text-[#052e16] hover:bg-[#2ed068]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied 15-min call agenda
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy 15-min call agenda
                  </>
                )}
              </button>

              {hasEmail && (
                <a
                  href={`mailto:${candidateProfile.email}?subject=AgentPhone%20GTM%20Brief%20%E2%80%94%2015-min%20call`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3.5 py-2.5 text-xs font-medium text-zinc-200 hover:border-white/30"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
              )}

              {hasX && (
                <a
                  href={candidateProfile.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3.5 py-2.5 text-xs font-medium text-zinc-200 hover:border-white/30"
                >
                  <MessageSquare className="h-3.5 w-3.5" />X
                </a>
              )}

              {hasGithub && (
                <a
                  href={candidateProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3.5 py-2.5 text-xs font-medium text-zinc-200 hover:border-white/30"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}

              {hasLinkedin && (
                <a
                  href={candidateProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3.5 py-2.5 text-xs font-medium text-zinc-200 hover:border-white/30"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
            </div>

            <p className="mt-4 text-xs text-zinc-400">{candidateProfile.senderNote}</p>
          </div>
        </div>

        {/* Epistemic Footer */}
        <footer className="mt-10 border-t border-white/[0.08] pt-6 text-xs leading-relaxed text-zinc-500">
          <p>{epistemicBanner.disclaimer}</p>
        </footer>
      </div>
    </section>
  );
}
