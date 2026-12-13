import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getCopy } from "@/data/copy";
import type { Work } from "@/data/studio";
import { microappPaths, projectPaths } from "@/i18n/routes";
import { cn, isExternalUrl } from "@/lib/utils";

export function workHref(work: Work, locale: Locale): { href: string; external: boolean } {
  if (work.page?.kind === "project") return { href: projectPaths(work.page.id)[locale], external: false };
  if (work.page?.kind === "microapp") return { href: microappPaths(work.page.id)[locale], external: false };
  return { href: work.external ?? "#", external: !!work.external && isExternalUrl(work.external) };
}

interface WorkTileProps {
  work: Work;
  locale: Locale;
  /** Position in the list, shown as a number. */
  index: number;
  className?: string;
  priority?: boolean;
  /** Larger media crop for hero tiles. */
  tall?: boolean;
}

/** A project tile: real screenshot, name, type and one line. The whole tile is one link. */
export function WorkTile({ work, locale, index, className, priority, tall }: WorkTileProps) {
  const c = getCopy(locale);
  const { href, external } = workHref(work, locale);
  const content = (
    <>
      <div
        data-clip=""
        className={cn(
          "relative overflow-hidden border border-line",
          work.tone === "dark" ? "bg-[#0b0f0d]" : "bg-surface",
          tall ? "aspect-[4/5]" : "aspect-[16/11]",
        )}
      >
        <Image
          src={work.cover.src}
          alt={work.cover.alt}
          width={work.cover.width}
          height={work.cover.height}
          sizes="(min-width: 1024px) 48vw, 94vw"
          priority={priority}
          className="size-full object-cover object-top transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-6">
        <div>
          <h3 className="t-md">{work.name}</h3>
          <p className="mt-1 max-w-md text-[0.95rem] leading-snug text-muted">{work.tagline}</p>
        </div>
        <div className="label shrink-0 pt-1.5 text-right text-muted">
          <span className="block">({String(index + 1).padStart(2, "0")})</span>
        </div>
      </div>
    </>
  );

  const classes = cn("group block", className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} data-cursor={c.projects.open}>
        {content}
        <span className="sr-only">{c.a11y.newTab}</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes} data-cursor={c.projects.open}>
      {content}
    </Link>
  );
}
