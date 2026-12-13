import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCopy } from "@/data/copy";
import { pagePath, pagePaths } from "@/i18n/routes";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/studio/page-hero";
import { ServicesStage } from "@/components/studio/services-stage";
import { getHomeCopy } from "@/data/home-copy";
import { getAreas, areaPaths } from "@/data/studio";
import { areaThemes } from "@/lib/themes";
import { themeStyle } from "@/lib/themes";
import { Lines } from "@/components/motion/text";
import { CtaBanner } from "@/components/shared/cta-banner";

export function solutionsMetadata(locale: Locale): Metadata {
  const t = getCopy(locale).services;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, paths: pagePaths("solutions") });
}

export function SolutionsView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const c = getCopy(locale);
  const t = c.services;
  const h = getHomeCopy(locale);
  const areas = getAreas(locale);

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        lines={[t.title]}
        dim={t.dim}
        lead={t.intro}
        theme={areaThemes.software}
        breadcrumbs={{
          label: dict.a11y.breadcrumb,
          items: [{ label: dict.nav.home, href: pagePath("home", locale) }, { label: c.nav.services }],
        }}
      />

      <section aria-label={t.eyebrow} className="sv-wrap">
        <h2 className="sr-only">{t.eyebrow}</h2>
        <ServicesStage
          copy={h}
          areas={areas.map((a) => ({ id: a.id, number: a.number, title: a.title, tagline: a.tagline, items: a.items, href: areaPaths(a.id)[locale] }))}
        />
      </section>

      <section aria-labelledby="products-note" className="sheet hs py-24 sm:py-32" style={themeStyle(areaThemes.productos)}>
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Lines id="products-note" className="t-xl" lines={[t.productsTitle]} />
          <div data-reveal="">
            <p className="text-lg leading-relaxed">{t.productsText}</p>
            <Link href={pagePath("microapps", locale)} className="link-cta mt-8 w-fit">
              {t.productsCta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner locale={locale} title={t.ctaTitle} description={t.ctaText} />
    </>
  );
}
