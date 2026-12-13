import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCopy } from "@/data/copy";
import { areaPaths, areaSources, getAreas, getWorks } from "@/data/studio";
import { pagePath } from "@/i18n/routes";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/shared/json-ld";
import { absoluteUrl } from "@/lib/metadata";
import { ServicePreview } from "@/components/studio/service-previews";
import { ReelSequence } from "@/components/studio/reel-sequence";
import { PageHero } from "@/components/studio/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { getHomeCopy } from "@/data/home-copy";
import { getIndustries } from "@/data/industries";
import { areaThemes, themeStyle } from "@/lib/themes";
import type { AreaId } from "@/data/studio";
import { WorkTile } from "@/components/studio/work-tile";
import { Lines } from "@/components/motion/text";

export function areaStaticParams(locale: Locale) {
  return areaSources.map((a) => ({ lang: locale, slug: a.slug[locale] }));
}

function findArea(slug: string, locale: Locale) {
  return getAreas(locale).find((a) => a.slug === slug);
}

export function areaMetadata(slug: string, locale: Locale): Metadata {
  const area = findArea(slug, locale);
  if (!area) return {};
  return pageMetadata({
    locale,
    title: area.seoTitle,
    description: area.seoDescription,
    paths: areaPaths(area.id),
  });
}

const itemStyle: Record<string, "list" | "grid" | "chips"> = {
  web: "list",
  software: "grid",
  ia: "chips",
  diseno: "grid",
  video: "chips",
  productos: "list",
  auditoria: "grid",
};

export function AreaDetailView({ slug, locale }: { slug: string; locale: Locale }) {
  const area = findArea(slug, locale);
  if (!area) notFound();
  const dict = getDictionary(locale);
  const c = getCopy(locale);
  const t = c.services;
  const h = getHomeCopy(locale);
  const works = getWorks(locale);
  const related = area.proof.map((id) => works.find((w) => w.id === id)).filter((w) => !!w);
  const others = getAreas(locale).filter((a) => a.id !== area.id);
  const contactHref = `${pagePath("contact", locale)}?area=${area.id}`;
  const theme = areaThemes[area.id];
  const style = itemStyle[area.id];
  const industries = getIndustries(locale).filter((i) => i.areas.includes(area.id as AreaId));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.title,
    description: area.seoDescription,
    provider: { "@type": "Organization", name: "AtajoLab", url: absoluteUrl("/") },
    areaServed: "AR",
    url: absoluteUrl(areaPaths(area.id)[locale]),
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <PageHero
        eyebrow={`(${area.number}) ${t.eyebrow}`}
        lines={[area.title]}
        dim={area.tagline}
        compactAccent
        lead={area.lead}
        theme={theme}
        breadcrumbs={{
          label: dict.a11y.breadcrumb,
          items: [
            { label: dict.nav.home, href: pagePath("home", locale) },
            { label: c.nav.services, href: pagePath("solutions", locale) },
            { label: area.title },
          ],
        }}
        aside={
          <div className="hs-stage" aria-hidden="true">
            <ServicePreview id={area.id} copy={h} />
            <span className="hs-tag label">{h.conceptTag}</span>
          </div>
        }
      >
        <Link href={contactHref} className="hs-btn">
          {t.brief} <span aria-hidden="true">→</span>
        </Link>
      </PageHero>

      <section aria-label={t.includes} className="tone-paper sheet py-20 sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div>
            <h2 className="label chap mb-8 text-muted">{t.includes}</h2>
            {style === "list" && (
              <ul className="border-b border-line-strong">
                {area.items.map((item, i) => (
                  <li key={item} className="flex items-baseline gap-5 border-t border-line-strong py-4" data-reveal="">
                    <span className="label w-8 shrink-0 text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="t-md">{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {style === "grid" && (
              <ul className="grid gap-px overflow-hidden rounded-[10px] border border-line-strong bg-line-strong sm:grid-cols-2">
                {area.items.map((item, i) => (
                  <li key={item} className="flex min-h-28 flex-col justify-between bg-page p-5" data-reveal="">
                    <span className="serif-accent text-3xl" style={{ color: theme.ac === "#ffffff" ? "#c4410f" : theme.ac }}>
                      {i + 1}
                    </span>
                    <span className="t-md">{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {style === "chips" && (
              <ul className="flex flex-wrap gap-3">
                {area.items.map((item, i) => (
                  <li
                    key={item}
                    className="rounded-full border border-current px-5 py-3 font-display text-xl tracking-[-0.02em] sm:text-2xl"
                    style={i % 3 === 0 ? { background: theme.bg, color: theme.fg, borderColor: theme.bg } : undefined}
                    data-reveal=""
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h2 className="label chap mb-8 text-muted">{t.outcomes}</h2>
            <ul className="grid gap-3">
              {area.outcomes.map((outcome, i) => (
                <li key={outcome} className="hs mt-tile !min-h-0 gap-6" style={themeStyle(areaThemes[["diseno", "ia", "productos"][i % 3]])} data-reveal="">
                  <span className="mt-num !text-5xl" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p className="font-display text-xl leading-tight tracking-[-0.03em] sm:text-2xl">{outcome}</p>
                </li>
              ))}
            </ul>
            {area.note && (
              <p className="label mt-8 max-w-md border-l-2 border-volt pl-4 leading-relaxed normal-case tracking-normal text-muted" data-reveal="">
                {area.note}
              </p>
            )}
          </div>
        </div>
      </section>

      {industries.length > 0 && (
        <section aria-label={h.areaIndustries} className="tone-paper border-t border-line pb-20 sm:pb-28">
          <div className="wrap">
            <h2 className="label chap mb-6 pt-14 text-muted">{h.areaIndustries}</h2>
            <ul className="flex flex-wrap gap-2.5">
              {industries.map((ind) => (
                <li key={ind.id}>
                  <Link
                    href={`${pagePath("contact", locale)}?area=${area.id}&brief=${encodeURIComponent(`${area.title} · ${ind.name}: `)}`}
                    className="inline-block rounded-full border border-line-strong px-4 py-2 transition-colors hover:border-ink hover:bg-ink hover:text-page"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {area.id === "video" && (
        <section aria-labelledby="reels-title" className="hs sheet py-20 sm:py-28" style={themeStyle(areaThemes.video)}>
          <div className="wrap">
            <Lines id="reels-title" className="t-xl" lines={[locale === "es" ? "En 14" : "In 14", <span key="a" className="serif-accent">{locale === "es" ? "segundos." : "seconds."}</span>]} />
            <div className="mt-10" />
            <ReelSequence copy={h} contactHref={contactHref} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="tone-dark sheet py-20 sm:py-28">
          <div className="wrap">
            <Lines id="related-title" className="t-xl mb-14 sm:mb-16" lines={[t.related]} />
            <ul className="grid gap-x-8 gap-y-14 lg:grid-cols-2 lg:gap-x-14">
              {related.map((work, i) => (
                <li key={work!.id} data-reveal="">
                  <WorkTile work={work!} locale={locale} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="others-title" className="tone-paper sheet py-20 sm:py-28">
        <div className="wrap">
          <h2 id="others-title" className="label chap mb-8 text-muted">
            {t.otherAreas}
          </h2>
          <ul className="mt-grid">
            {others.slice(0, 4).map((other) => (
              <li key={other.id}>
                <Link href={areaPaths(other.id)[locale]} className="mt-tile h-full" style={themeStyle(areaThemes[other.id])}>
                  <span className="mt-num" aria-hidden="true">
                    {other.number}
                  </span>
                  <span className="font-display text-2xl leading-tight tracking-[-0.03em]">{other.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner locale={locale} />
    </>
  );
}
