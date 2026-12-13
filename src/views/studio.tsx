import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCopy } from "@/data/copy";
import { profile } from "@/data/studio";
import { pagePath, pagePaths } from "@/i18n/routes";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { JsonLd } from "@/components/shared/json-ld";
import { areaThemes } from "@/lib/themes";
import { PreviewStage } from "@/components/studio/preview-stage";
import { getHomeCopy } from "@/data/home-copy";
import { ReelSequence } from "@/components/studio/reel-sequence";
import { PageHero } from "@/components/studio/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Lines } from "@/components/motion/text";

export function studioMetadata(locale: Locale): Metadata {
  const t = getCopy(locale).studio;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, paths: pagePaths("studio") });
}

export function StudioView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const c = getCopy(locale);
  const t = c.studio;

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    founder: { "@type": "Person", name: profile.name },
    sameAs: [profile.linkedin, profile.github],
  };

  const profiles = [
    { label: t.linkedin, href: profile.linkedin },
    { label: t.github, href: profile.github },
  ];

  return (
    <>
      <JsonLd data={org} />
      <PageHero
        eyebrow={t.eyebrow}
        lines={[t.title]}
        dim={t.titleLine2}
        lead={t.lead}
        theme={areaThemes.ia}
        aside={<PreviewStage copy={getHomeCopy(locale)} />}
        breadcrumbs={{
          label: dict.a11y.breadcrumb,
          items: [{ label: dict.nav.home, href: pagePath("home", locale) }, { label: c.nav.studio }],
        }}
      />

      <section aria-labelledby="reel-title" className="tone-dark sheet pt-16 pb-20 sm:pt-20 sm:pb-32">
        <div className="wrap">
          <Lines id="reel-title" className="t-lg mb-10" lines={[t.reelTitle, <span key="d" className="text-muted">{t.reelDim}</span>]} />
          <ReelSequence copy={getHomeCopy(locale)} contactHref={pagePath("contact", locale)} />
        </div>
      </section>

      <section aria-label={t.eyebrow} className="tone-paper sheet py-16 sm:py-24">
        <div className="wrap max-w-4xl" data-reveal="">
          <p className="font-display text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">{t.whoText}</p>
          <p className="label mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted normal-case tracking-normal">
            <span>{t.founded}</span>
            {profiles.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink">
                {link.label}
                <span className="sr-only">{c.a11y.newTab}</span>
              </a>
            ))}
          </p>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="tone-dark sheet py-20 sm:py-32">
        <div className="wrap">
          <Lines id="principles-title" className="t-xl mb-16 sm:mb-24" lines={[t.principlesTitle]} />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
            {t.principles.map((p, i) => (
              <li key={p.title} className="border-t border-line-strong pt-6" data-reveal="" style={{ "--d": i * 120 } as React.CSSProperties}>
                <span className="label text-muted">({String(i + 1).padStart(2, "0")})</span>
                <h3 className="t-md mt-4">{p.title}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="honest-title" className="tone-paper border-t border-line py-20 sm:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Lines id="honest-title" className="t-lg" lines={[t.honestTitle]} />
          <p className="max-w-2xl text-xl leading-relaxed" data-reveal="">
            {t.honestText}
          </p>
        </div>
      </section>

      <CtaBanner locale={locale} title={t.ctaTitle} />
    </>
  );
}
