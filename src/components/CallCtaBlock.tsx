import { ArrowUpRight, Clock, FileText, Github, Globe, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { candidateProfile } from '../config/candidate';

interface CallCtaBlockProps {
  id?: string;
}

export function CallCtaBlock({ id = 'call' }: CallCtaBlockProps) {
  const { callAsk, otherWorks, aboutBrief } = candidateProfile;
  const hasBookingUrl = Boolean(candidateProfile.bookingUrl.trim());
  const mailHref = `mailto:${candidateProfile.email}?subject=AgentPhone%20Founding%20GTM%20Engineer%20%E2%80%94%2015-min%20call`;

  return (
    <section id={id} className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        {/* 15-minute call & GTM role ask */}
        <div className="rounded-xl border border-[#26b65a]/35 bg-[#101311] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#4ade80]">
              {callAsk.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-[#26b65a]/30 bg-[#26b65a]/10 px-2.5 py-1 font-mono text-[11px] text-[#4ade80]">
              <Clock className="h-3 w-3" />
              Ready to start immediately
            </span>
          </div>

          <h2 className="mt-3 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {callAsk.headline}
          </h2>

          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-300">
            {callAsk.body}
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {callAsk.availability.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/[0.08] bg-[#0b0c0e] p-4"
              >
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ade80]">
                  {item.label}
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-white">{item.value}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
            {hasBookingUrl ? (
              <a
                href={candidateProfile.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#2ed068]"
              >
                Book 15-min call
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <a
                href={mailHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#26b65a] px-4 py-2 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#2ed068]"
              >
                <Mail className="h-4 w-4" />
                Ask for 15-min call
              </a>
            )}

            {candidateProfile.xUrl && (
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

            {candidateProfile.githubUrl && (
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

            {candidateProfile.linkedinUrl && (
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

        {/* Beneath it: My Works + Brief About Me */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Other GTM Work */}
          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#4ade80]">
                  My Work
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  Five earlier unprompted briefs &amp; GTM samples
                </h3>
              </div>
              <a
                href={candidateProfile.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300 hover:text-[#4ade80]"
              >
                All projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-4 divide-y divide-white/[0.06] rounded-lg border border-white/[0.07] bg-[#0b0c0e]">
              {otherWorks.map((work) => (
                <a
                  key={work.url}
                  href={work.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-3 p-3.5 no-underline transition-colors hover:bg-white/[0.03]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white group-hover:text-[#4ade80]">
                        {work.name}
                      </span>
                      <span className="rounded border border-white/10 bg-[#16161a] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                        {work.tag}
                      </span>
                      <span className="truncate font-mono text-[10.5px] text-zinc-500">
                        {work.displayUrl}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{work.summary}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ade80]" />
                </a>
              ))}
            </div>
          </div>

          {/* Brief About Me */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6 lg:col-span-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#4ade80]">
                About Me
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-white">
                {aboutBrief.headline}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {aboutBrief.summary}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {aboutBrief.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-white/[0.07] bg-[#0b0c0e] p-3"
                  >
                    <div className="font-mono text-sm font-bold text-[#4ade80] tabular-nums">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-300">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
              <a
                href={candidateProfile.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#16161a] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#26b65a]/45 hover:text-white"
              >
                <Globe className="h-3.5 w-3.5 text-[#4ade80]" />
                Portfolio
              </a>
              <a
                href={candidateProfile.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#16161a] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#26b65a]/45 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5 text-[#4ade80]" />
                Full CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
