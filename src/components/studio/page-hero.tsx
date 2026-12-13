import type { ReactNode } from "react";
import { Lines } from "@/components/motion/text";
import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";
import { areaThemes, themeStyle, type Theme } from "@/lib/themes";

interface PageHeroProps {
  eyebrow: string;
  /** Headline lines in the display face. */
  lines: string[];
  /** Closing phrase of the headline, set in the editorial italic and the theme accent. */
  dim?: string;
  lead?: ReactNode;
  breadcrumbs?: { items: Crumb[]; label: string };
  /** Colour world of the page; any area theme works. */
  theme?: Theme;
  /** Optional visual on the right (a live piece, never decoration for its own sake). */
  aside?: ReactNode;
  /** Smaller italic closing phrase, for long taglines. */
  compactAccent?: boolean;
  children?: ReactNode;
}

/**
 * Header of inner pages. Same language as the home hero: a coloured world, a display headline that
 * ends in an italic accent, and the next section sliding over it like a sheet. Holds the page's only <h1>.
 */
export function PageHero({ eyebrow, lines, dim, lead, breadcrumbs, theme = areaThemes.software, aside, compactAccent, children }: PageHeroProps) {
  return (
    <header className={`hs ph relative overflow-hidden ${compactAccent ? "ph-sm" : ""}`} style={themeStyle(theme)}>
      <div className={`wrap relative grid gap-10 pt-[calc(var(--header-h)+3rem)] pb-24 sm:pt-[calc(var(--header-h)+4.5rem)] sm:pb-32 ${aside ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14" : ""}`}>
        <div>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs.items} label={breadcrumbs.label} className="mb-9 [&_*]:!text-current" />}
          <p className="label chap opacity-85" data-intro="">
            {eyebrow}
          </p>
          <Lines
            as="h1"
            intro
            className="t-xl"
            lines={[...lines, ...(dim ? [<span key="dim" className="serif-accent">{dim}</span>] : [])]}
          />
          {lead && (
            <div className="mt-8 max-w-xl text-lg leading-snug sm:text-xl" data-intro="" style={{ "--d": 250 } as React.CSSProperties}>
              {lead}
            </div>
          )}
          {children && (
            <div className="mt-9" data-intro="" style={{ "--d": 350 } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div data-intro="" style={{ "--d": 200 } as React.CSSProperties}>
            {aside}
          </div>
        )}
      </div>
    </header>
  );
}
