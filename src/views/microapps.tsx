import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pagePath, pagePaths } from "@/i18n/routes";
import { getMicroapps } from "@/data/microapps";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/shared/container";
import { areaThemes } from "@/lib/themes";
import { PreviewStage } from "@/components/studio/preview-stage";
import { getHomeCopy } from "@/data/home-copy";
import { PageHero } from "@/components/studio/page-hero";
import { getCopy } from "@/data/copy";
import { CtaBanner } from "@/components/shared/cta-banner";
import { ShopBanner } from "@/components/shared/shop-showcase";
import { MicroappCatalog } from "@/components/microapps/microapp-catalog";

export function microappsMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).catalog;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, paths: pagePaths("microapps") });
}

export function MicroappsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = getCopy(locale);
  const apps = getMicroapps(locale);
  const available = apps.filter((app) => app.status === "AVAILABLE").length;
  const upcoming = apps.filter((app) => app.status === "COMING_SOON").length;

  return (
    <>
      <PageHero
        eyebrow={c.products.eyebrow}
        lines={[c.products.title]}
        dim={c.products.dim}
        lead={`${c.products.text} ${t.catalog.counts(available, upcoming)}`}
        theme={areaThemes.productos}
        aside={<PreviewStage copy={getHomeCopy(locale)} only="productos" />}
        breadcrumbs={{
          label: t.a11y.breadcrumb,
          items: [{ label: t.nav.home, href: pagePath("home", locale) }, { label: c.nav.products }],
        }}
      />
      <section aria-label={t.catalog.sectionLabel} className="tone-paper sheet pt-20 pb-14 sm:pb-20">
        <Container>
          <MicroappCatalog apps={apps} locale={locale} contactHref={pagePath("contact", locale)} />
        </Container>
      </section>
      <ShopBanner locale={locale} />
      <CtaBanner locale={locale} title={t.catalog.bannerTitle} description={t.catalog.bannerDescription} />
    </>
  );
}
