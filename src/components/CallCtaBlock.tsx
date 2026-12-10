import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { candidateProfile } from '../config/candidate';
import { callAgenda } from '../data/briefData';

interface CallCtaBlockProps {
  id?: string;
}

export function CallCtaBlock({ id = 'call' }: CallCtaBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAgenda = async () => {
    const lines = [
      '15-min call agenda — AgentPhone GTM Work (Manav & Meet)',
      '',
      ...callAgenda.slots.map(
        (slot, idx) => `${idx + 1}. ${slot.title} (${slot.time}): ${slot.detail}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in non-secure contexts
    }
  };

  const hasBookingUrl = Boolean(candidateProfile.bookingUrl.trim());
  const hasEmail = Boolean(candidateProfile.email.trim());
  const hasX = Boolean(candidateProfile.xUrl.trim());
  const hasGithub = Boolean(candidateProfile.githubUrl.trim());
  const hasLinkedin = Boolean(candidateProfile.linkedinUrl.trim());

  return (
    <section id={id} className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-xl border border-[#26b65a]/35 bg-[#101311] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#4ade80]">
              15-Minute Agenda
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-[#26b65a]/30 bg-[#26b65a]/10 px-2.5 py-1 font-mono text-[11px] text-[#4ade80]">
              <Clock className="h-3 w-3" />
              15 min · Founder discussion
            </span>
          </div>

          <h2 className="mt-3 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {callAgenda.headline}
          </h2>

          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-300">
            {callAgenda.narrative}
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {callAgenda.slots.map((slot) => (
              <div
                key={slot.title}
                className="rounded-lg border border-white/[0.08] bg-[#0b0c0e] p-4"
              >
                <div className="font-mono text-[11px] font-semibold text-[#4ade80]">
                  {slot.time}
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-white">{slot.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{slot.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
            {hasBookingUrl && (
              <a
                href={candidateProfile.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#2ed068]"
              >
                Schedule time to discuss
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyAgenda}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                hasBookingUrl
                  ? 'border border-white/15 bg-[#16161a] text-zinc-100 hover:border-white/30'
                  : 'bg-[#26b65a] text-[#052e16] hover:bg-[#2ed068]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied 15-min agenda
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy 15-min agenda
                </>
              )}
            </button>

            {hasEmail && (
              <a
                href={`mailto:${candidateProfile.email}?subject=AgentPhone%20GTM%20Work%20%E2%80%94%2015-min%20call`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3 py-2 font-mono text-xs text-zinc-200 hover:border-white/30"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3 py-2 font-mono text-xs text-zinc-200 hover:border-white/30"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                X
              </a>
            )}

            {hasGithub && (
              <a
                href={candidateProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3 py-2 font-mono text-xs text-zinc-200 hover:border-white/30"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#16161a] px-3 py-2 font-mono text-xs text-zinc-200 hover:border-white/30"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            )}
          </div>

          <p className="mt-3 text-xs text-zinc-400">{candidateProfile.senderNote}</p>
        </div>
      </div>
    </section>
  );
}
