import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { htmlLang } from "@/i18n/config";
import { getCopy } from "@/data/copy";
import { getAreas, getWorks } from "@/data/studio";
import { getMicroapps } from "@/data/microapps";
import { microappPath, pagePath, pagePaths } from "@/i18n/routes";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import { shop, site } from "@/data/site";
import { JsonLd } from "@/components/shared/json-ld";
import { Lines } from "@/components/motion/text";
import { WorkTile } from "@/components/studio/work-tile";
import { BriefStart } from "@/components/studio/brief-start";
import { HeroStage } from "@/components/studio/hero-stage";
import { ServicesStage } from "@/components/studio/services-stage";
import { areaThemes, themeStyle } from "@/lib/themes";
import { Experiences } from "@/components/studio/experiences";
import { IndustriesExplorer } from "@/components/studio/industries-explorer";
import { ReelSequence } from "@/components/studio/reel-sequence";
import { getHomeCopy } from "@/data/home-copy";
import { getPortfolioCopy, getPortfolioItems } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button";
import { PortfolioRail } from "@/components/studio/portfolio-rail";
import { getIndustries } from "@/data/industries";
import { areaPaths, type AreaId } from "@/data/studio";

export function homeMetadata(locale: Locale): Metadata {
  const t = getCopy(locale).home;
  return pageMetadata({
    locale,
    title: t.metaTitle,
    description: t.metaDescription,
    paths: pagePaths("home"),
    absoluteTitle: true,
  });
}

const HOME_WORKS = ["agendia", "shop", "atajolab-qr"];

export function HomeView({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const t = c.home;
  const h = getHomeCopy(locale);
  const industries = getIndustries(locale);
  const works = getWorks(locale);
  const pf = getPortfolioCopy(locale);
  const areas = getAreas(locale);
  const homeWorks = HOME_WORKS.map((id) => works.find((w) => w.id === id)!);
  const products = getMicroapps(locale).filter((app) => app.status === "AVAILABLE");

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        email: site.email,
        logo: absoluteUrl("/brand/atajolab-icon-512.png"),
        description: t.metaDescription,
        sameAs: ["https://www.linkedin.com/in/morelalejandro/", "https://github.com/AlejandroM12"],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: absoluteUrl(pagePaths("home")[locale]),
        inLanguage: htmlLang[locale],
        publisher: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "OnlineStore",
        "@id": `${site.url}/#shop`,
        name: shop.name,
        url: shop.url,
        image: absoluteUrl(shop.image.src),
        parentOrganization: { "@id": `${site.url}/#organization` },
      },
    ],
  };

  const areaNames = Object.fromEntries(areas.map((a) => [a.id, a.title])) as Record<AreaId, string>;
  const industryNames = Object.fromEntries(industries.map((i) => [i.id, i.name]));
  const contactHref = pagePath("contact", locale);
  const accent = (text: string, key = "a") => (
    <span key={key} className="serif-accent">
      {text}
    </span>
  );
  const chapter = (n: string, label: string) => (
    <p className="label chap opacity-85" data-reveal="">
      {n} / {label}
    </p>
  );

  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero: the page itself changes with the industry */}
      <HeroStage copy={h} industryNames={industryNames} contactHref={contactHref} servicesHref={pagePath("solutions", locale)} />

      {/* 01 — Services: a band that takes the colour of the selected service */}
      <section id="servicios" aria-labelledby="caps-title" className="scroll-mt-16">
        <ServicesStage
          copy={h}
          header={
            <>
              {chapter("01", c.nav.services)}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <Lines id="caps-title" className="t-xl" lines={[h.servicesTitle, accent(h.servicesAccent)]} />
                <p className="max-w-xs text-lg leading-snug opacity-85" data-reveal="">
                  {h.servicesNote}
                </p>
              </div>
            </>
          }
          areas={areas.map((a) => ({ id: a.id, number: a.number, title: a.title, tagline: a.tagline, items: a.items, href: areaPaths(a.id)[locale] }))}
        />
      </section>

      {/* 02 — Digital experiences (conceptual) */}
      <section aria-labelledby="exp-title" className="tone-dark sheet py-20 sm:py-32">
        <div className="wrap">
          {chapter("02", h.expTitle)}
          <Lines id="exp-title" className="t-xl" lines={[h.expTitle, accent(h.expAccent)]} />
          <p className="label mt-6 mb-10 inline-block max-w-2xl border border-current px-3 py-2 leading-relaxed normal-case tracking-normal" data-reveal="">
            {h.expNote}
          </p>
          <Experiences copy={h} contactHref={contactHref} />
        </div>
      </section>

      {/* 03 — Industries: same language as the hero, colour follows the sector */}
      <section id="industrias" aria-labelledby="ind-title" className="scroll-mt-16">
        <IndustriesExplorer
          industries={industries}
          areaNames={areaNames}
          copy={h}
          contactHref={contactHref}
          header={
            <div className="mb-10 sm:mb-14">
              {chapter("03", c.nav.industries)}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <Lines id="ind-title" className="t-xl" lines={[h.indTitle, accent(h.indAccent)]} />
                <p className="max-w-xs text-lg leading-snug opacity-85" data-reveal="">
                  {h.indNote}
                </p>
              </div>
            </div>
          }
        />
      </section>

      {/* 04 — Video and creativity: one protagonist, a short automatic sequence */}
      <section aria-labelledby="av-title">
        <div className="av-band hs" style={themeStyle(areaThemes.video)}>
          <div className="wrap py-16 sm:py-24">
            {chapter("04", areas.find((a) => a.id === "video")!.title)}
            <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Lines id="av-title" className="t-xl" lines={[h.avTitle, accent(h.avAccent)]} />
                <p className="mt-5 max-w-lg text-lg leading-snug opacity-85" data-reveal="">
                  {h.avNote}
                </p>
              </div>
              <ul className="flex max-w-xl flex-wrap gap-2.5 lg:justify-end" data-reveal="">
                {h.avFormats.map((f) => (
                  <li key={f} className="av-chip">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <ReelSequence copy={h} contactHref={contactHref} />
            <Link href={areaPaths("video")[locale]} className="link-cta mt-10 w-fit">
              {h.avCta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 05 — Selected work (three) and own products, in the background */}
      <section aria-labelledby="works-title" className="tone-paper sheet pt-20 pb-10 sm:pt-28">
        <div className="wrap">
          {chapter("05", c.nav.projects)}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Lines id="works-title" className="t-xl" lines={[h.workTitle, accent(h.workAccent)]} />
            <Link href={pagePath("projects", locale)} className="link-cta w-fit shrink-0" data-reveal="">
              {h.workAll} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {homeWorks.map((work, i) => (
              <li key={work.id} data-reveal="" style={{ "--d": i * 90 } as React.CSSProperties}>
                <WorkTile work={work} locale={locale} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 — Selected projects: sector proposals and demonstrations, then the own product */}
      <section id="proyectos-seleccionados" aria-labelledby="pf-title" className="tone-paper sheet scroll-mt-16 border-t border-line py-20 sm:py-28">
        <div className="wrap">
          {chapter("06", pf.eyebrow)}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Lines id="pf-title" className="t-xl max-w-[16ch]" lines={[pf.titleLead, accent(pf.titleAccent)]} />
            <p className="max-w-sm text-lg leading-snug opacity-85" data-reveal="">
              {pf.note}
            </p>
          </div>
          <div className="mt-12">
            <PortfolioRail items={getPortfolioItems(locale)} copy={pf} />
          </div>

          <article className="pf-own" aria-labelledby="pf-own-title">
            <div className="pf-shot">
              <Image src={pf.own.image.src} alt={pf.own.alt} width={pf.own.image.width} height={pf.own.image.height} sizes="(min-width: 1024px) 55vw, 94vw" loading="lazy" className="pf-img" />
              <span className="pf-badge pf-badge--own">{pf.ownLabel}</span>
            </div>
            <div className="pf-body">
              <p className="label text-muted">{pf.own.badge}</p>
              <h3 id="pf-own-title" className="t-lg mt-3">
                {pf.own.name}
              </h3>
              <p className="mt-4 leading-snug text-muted">{pf.own.description}</p>
              <ul className="pf-tags">
                {pf.own.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ButtonLink href={pf.own.href} locale={locale} className="mt-6 w-fit">
                {pf.own.cta}
              </ButtonLink>
            </div>
          </article>

          <Link href={contactHref} className="link-cta mt-10 w-fit">
            {pf.cta} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section id="products-title" aria-label={h.prodTitle} className="tone-paper border-b border-line py-10 sm:py-14">
        <div className="wrap flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
          <p className="label shrink-0 text-muted">/ {h.prodTitle}</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {products.map((app) => (
              <li key={app.id}>
                <Link href={microappPath(app.slug, locale)} className="font-display text-xl tracking-[-0.03em] underline decoration-[#ff5a1f] decoration-2 underline-offset-[5px] hover:opacity-85">
                  {app.name}
                </Link>
              </li>
            ))}
            <li>
              <a href={shop.url} target="_blank" rel="noopener noreferrer" className="font-display text-xl tracking-[-0.03em] underline decoration-[#ff5a1f] decoration-2 underline-offset-[5px] hover:opacity-85">
                {shop.name}
                <span className="sr-only">{c.a11y.newTab}</span>
              </a>
            </li>
          </ul>
          <Link href={pagePath("microapps", locale)} className="link-cta w-fit sm:ml-auto">
            {h.prodAll} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* 06 — Method and studio */}
      <section aria-labelledby="studio-title" className="tone-paper py-20 sm:py-28">
        <div className="wrap">
          {chapter("07", c.nav.studio)}
          <Lines id="studio-title" className="t-xl max-w-[14ch]" lines={[h.methodTitle, accent(h.methodAccent)]} />
          <ol className="mt-12 mt-grid">
            {h.methodSteps.map((step, i) => {
              const th = areaThemes[["web", "diseno", "ia", "productos"][i]];
              return (
                <li key={step.t} className="mt-tile" style={themeStyle(th)} data-reveal="" data-delay={i}>
                  <span className="mt-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl tracking-[-0.03em]">{step.t}</h3>
                    <p className="mt-2 leading-snug opacity-80">{step.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-14 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between" data-reveal="">
            <p className="max-w-xl font-display text-xl leading-snug tracking-[-0.02em] sm:text-2xl">{h.studioLine}</p>
            <Link href={pagePath("studio", locale)} className="link-cta w-fit shrink-0">
              {h.studioCta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 07 — Brief: free text first */}
      <section aria-labelledby="brief-title" className="sheet relative overflow-hidden bg-[#ff5a1f] py-20 text-[#140600] sm:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
          <div>
          <Lines id="brief-title" className="t-xl mb-10" lines={[h.briefTitle, <span key="a" className="font-serif italic font-normal">{h.briefAccent}</span>]} />
          <div data-reveal="">
            <BriefStart
              contactHref={contactHref}
              label={h.briefLabel}
              placeholder={h.briefPlaceholder}
              hint={h.briefHint}
              cta={h.briefCta}
              options={areas.map((a) => ({ id: a.id, label: a.title }))}
            />
          </div>
          </div>
          <aside className="lg:pt-24" data-reveal="">
            <h2 className="label chap mb-6">{c.contact.nextTitle}</h2>
            <ol className="grid gap-6">
              {c.contact.next.map((step, i) => (
                <li key={step} className="flex gap-4 border-t border-[#140600]/40 pt-4">
                  <span className="font-serif text-4xl leading-none italic">{i + 1}</span>
                  <span className="text-lg leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
