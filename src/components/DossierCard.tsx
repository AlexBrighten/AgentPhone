import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export type DossierThemeKey = 'emerald' | 'cyan' | 'amber';

export interface DossierMetricTile {
  value: string;
  label: string;
}

interface CardThemeClasses {
  backCard: string;
  frontCard: string;
  frontCardHover: string;
  screenBg: string;
  pillContainer: string;
  pillHighlight: string;
  tileLabel: string;
  tagNumber: string;
  ctaHover: string;
}

export const DOSSIER_THEMES: Record<DossierThemeKey, CardThemeClasses> = {
  emerald: {
    backCard: 'border-[#26b65a]/25 bg-[#09120d]',
    frontCard: 'border-[#26b65a]/25 bg-[#0e1411]',
    frontCardHover: 'group-hover:border-[#26b65a]/65',
    screenBg: 'bg-screen-emerald border-[#26b65a]/30',
    pillContainer: 'border-[#26b65a]/35 bg-[#08160f]/90',
    pillHighlight: 'bg-[#26b65a] text-[#052e16]',
    tileLabel: 'text-[#4ade80]',
    tagNumber: 'text-[#4ade80]',
    ctaHover: 'group-hover:text-[#4ade80]',
  },
  cyan: {
    backCard: 'border-sky-500/25 bg-[#081016]',
    frontCard: 'border-sky-500/25 bg-[#0d1217]',
    frontCardHover: 'group-hover:border-sky-400/65',
    screenBg: 'bg-screen-cyan border-sky-500/30',
    pillContainer: 'border-sky-500/35 bg-[#071119]/90',
    pillHighlight: 'bg-sky-400 text-sky-950',
    tileLabel: 'text-sky-400',
    tagNumber: 'text-sky-400',
    ctaHover: 'group-hover:text-sky-400',
  },
  amber: {
    backCard: 'border-amber-500/25 bg-[#130f07]',
    frontCard: 'border-amber-500/25 bg-[#15110b]',
    frontCardHover: 'group-hover:border-amber-400/65',
    screenBg: 'bg-screen-amber border-amber-500/30',
    pillContainer: 'border-amber-500/35 bg-[#150e04]/90',
    pillHighlight: 'bg-amber-400 text-amber-950',
    tileLabel: 'text-amber-400',
    tagNumber: 'text-amber-400',
    ctaHover: 'group-hover:text-amber-400',
  },
};

export interface DossierCardProps {
  num: string;
  total: string;
  theme: DossierThemeKey;
  pillLeft?: string;
  pillRight?: string;
  screenCaption?: string;
  tiles?: readonly DossierMetricTile[];
  tag: string;
  title: string;
  body: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  ctaLabel?: string;
  footerSlot?: ReactNode;
}

export function DossierCard({
  num,
  total,
  theme,
  pillLeft,
  pillRight,
  screenCaption,
  tiles,
  tag,
  title,
  body,
  href,
  onClick,
  ctaLabel,
  footerSlot,
}: DossierCardProps) {
  const palette = DOSSIER_THEMES[theme];
  const isInteractive = Boolean(href);
  const hasScreen = Boolean(tiles && tiles.length > 0);

  const inner = (
    <div className="relative h-full">
      {/* Stacked back card */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 translate-x-1.5 translate-y-2 rounded-2xl border transition-transform duration-200 ${
          isInteractive ? 'group-hover:translate-x-2 group-hover:translate-y-2.5' : ''
        } ${palette.backCard}`}
      />

      {/* Foreground dossier card */}
      <div
        className={`relative flex h-full flex-col justify-between rounded-2xl border p-4 transition-colors duration-200 sm:p-5 ${
          palette.frontCard
        } ${isInteractive ? palette.frontCardHover : ''}`}
      >
        <div>
          {hasScreen && tiles && (
            <div className="relative rounded-xl border border-white/[0.1] bg-[#060807] p-2.5 shadow-inner">
              <div
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-xs border border-white/15 bg-white/15 backdrop-blur-xs"
              />

              <div className={`rounded-lg border px-3 pb-3 pt-4 ${palette.screenBg}`}>
                {(pillLeft || pillRight) && (
                  <div
                    className={`mx-auto flex w-fit max-w-full items-center overflow-hidden rounded-full border p-0.5 font-mono text-[10px] tabular-nums ${palette.pillContainer}`}
                  >
                    <span className="truncate px-2.5 py-1 text-zinc-300">{pillLeft}</span>
                    <span
                      className={`truncate rounded-full px-2.5 py-1 font-semibold ${palette.pillHighlight}`}
                    >
                      {pillRight}
                    </span>
                  </div>
                )}

                {/* 3x2 metric tiles */}
                <div className="mt-3.5 grid grid-cols-3 gap-1.5">
                  {tiles.map((tile) => (
                    <div
                      key={tile.label}
                      className="rounded-md border border-white/[0.08] bg-[#161918]/95 px-1.5 py-2 text-center shadow-xs"
                    >
                      <div className="truncate font-mono text-xs font-bold text-white tabular-nums sm:text-[13px]">
                        {tile.value}
                      </div>
                      <div
                        className={`mt-0.5 truncate font-mono text-[8.5px] uppercase tracking-wider ${palette.tileLabel}`}
                      >
                        {tile.label}
                      </div>
                    </div>
                  ))}
                </div>

                {screenCaption && (
                  <div className="mt-3 truncate text-center font-mono text-[9.5px] text-zinc-400">
                    {screenCaption}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Numbered tag pill */}
          <div
            className={`${hasScreen ? 'mt-5' : 'mt-1'} inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#171a18] px-2.5 py-1 font-mono text-[10.5px] text-zinc-300`}
          >
            <span className={`font-bold ${palette.tagNumber}`}>{num}</span>
            <span className="text-zinc-600">·</span>
            <span>{tag}</span>
          </div>

          {/* Uppercase Display Card Title */}
          <h3 className="mt-3 font-display text-xl font-bold uppercase leading-tight tracking-tight text-white">
            {title}
          </h3>

          {/* Card body */}
          <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-400">{body}</p>
        </div>

        {/* Bottom section */}
        {footerSlot ? (
          <div className="mt-5 border-t border-white/[0.08] pt-3.5">{footerSlot}</div>
        ) : (
          <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5 font-mono text-xs">
            <span
              className={`inline-flex items-center gap-1.5 font-bold tracking-wide text-white transition-colors ${palette.ctaHover}`}
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-[11px] text-zinc-500 tabular-nums">
              {num} / {total}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className="group block h-full no-underline">
        {inner}
      </a>
    );
  }

  return <article className="h-full">{inner}</article>;
}
