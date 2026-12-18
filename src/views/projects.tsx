import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCopy } from "@/data/copy";
import { getAreas, getWorks } from "@/data/studio";
import { pagePath, pagePaths } from "@/i18n/routes";
import { pageMetadata } from "@/lib/metadata";
import { areaThemes } from "@/lib/themes";
import { CoverFan } from "@/components/studio/cover-fan";
import { PageHero } from "@/components/studio/page-hero";
import { WorkFilter } from "@/components/studio/work-filter";
import { WorkTile } from "@/components/studio/work-tile";
import { CtaBanner } from "@/components/shared/cta-banner";

export function projectsMetadata(locale: Locale): Metadata {
  const t = getCopy(locale).projects;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, paths: pagePaths("projects") });
}

export function ProjectsView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const c = getCopy(locale);
  const t = c.projects;
  const works = getWorks(locale);
  const areas = getAreas(locale).filter((area) => works.some((w) => w.areas.includes(area.id)));

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        lines={[t.title]}
        dim={t.dim}
        lead={t.note}
        theme={areaThemes.web}
        aside={<CoverFan works={["agendia", "shop", "atajolab-qr"].map((id) => works.find((w) => w.id === id)!)} />}
        breadcrumbs={{
          label: dict.a11y.breadcrumb,
          items: [{ label: dict.nav.home, href: pagePath("home", locale) }, { label: c.nav.projects }],
        }}
      />
      <section className="tone-paper sheet py-20 sm:py-28">
        <div className="wrap">
          <h2 className="sr-only">{t.eyebrow}</h2>
          <WorkFilter
            filters={areas.map((a) => ({ id: a.id, label: a.title }))}
            allLabel={t.all}
            legend={t.filterLabel}
            counts={Object.fromEntries([["all", works.length], ...areas.map((a) => [a.id, works.filter((w) => w.areas.includes(a.id)).length])])}
            countOne={t.countOne}
            countMany={t.countMany}
          >
            {works.map((work, i) => (
              <li key={work.id} data-areas={work.areas.join(" ")} data-reveal="">
                <WorkTile work={work} locale={locale} index={i} />
              </li>
            ))}
          </WorkFilter>
        </div>
      </section>
      <CtaBanner locale={locale} title={t.ctaTitle} />
    </>
  );
}
