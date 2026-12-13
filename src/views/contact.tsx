import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCopy } from "@/data/copy";
import { getAreas } from "@/data/studio";
import { pagePath, pagePaths } from "@/i18n/routes";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { PreviewStage } from "@/components/studio/preview-stage";
import { getHomeCopy } from "@/data/home-copy";
import { PageHero } from "@/components/studio/page-hero";
import { areaThemes } from "@/lib/themes";
import { ContactForm } from "@/components/studio/contact-form";

export function contactMetadata(locale: Locale): Metadata {
  const t = getCopy(locale).contact;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, paths: pagePaths("contact") });
}

export function ContactView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const c = getCopy(locale);
  const t = c.contact;
  const areas = [
    ...getAreas(locale).map((a) => ({ id: a.id, label: a.title, brief: a.brief })),
    { id: "otro", label: t.other, brief: "" },
  ];
  const whatsapp = site.whatsapp ? `https://wa.me/${site.whatsapp}` : null;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        lines={[t.title]}
        dim={t.titleLine2}
        lead={t.lead}
        theme={areaThemes.diseno}
        aside={<PreviewStage copy={getHomeCopy(locale)} only="ia" />}
        breadcrumbs={{
          label: dict.a11y.breadcrumb,
          items: [{ label: dict.nav.home, href: pagePath("home", locale) }, { label: c.nav.contact }],
        }}
      />

      <section aria-label={t.eyebrow} className="tone-paper sheet py-20 sm:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-24">
          <Suspense fallback={<div aria-hidden="true" className="min-h-[44rem] sm:min-h-[38rem]" />}>
            <ContactForm
              email={site.email}
              areas={areas}
              labels={{
                area: t.areaLabel,
                name: t.nameLabel,
                email: t.emailLabel,
                message: t.messageLabel,
                placeholder: t.messagePlaceholder,
                send: t.send,
                hint: t.sendHint,
                copy: t.copy,
                copied: t.copied,
                required: t.required,
                subjectPrefix: t.subjectPrefix,
                greeting: t.greeting,
                replyTo: t.replyTo,
              }}
            />
          </Suspense>

          <aside className="space-y-14">
            <div>
              <h2 className="label mb-4 text-muted">/ {t.emailTitle}</h2>
              <a href={`mailto:${site.email}`} className="t-md break-all underline decoration-volt decoration-2 underline-offset-[6px]">
                {site.email}
              </a>
              {whatsapp && (
                <p className="mt-6">
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-cta">
                    {t.whatsapp} <span aria-hidden="true">↗</span>
                    <span className="sr-only">{c.a11y.newTab}</span>
                  </a>
                </p>
              )}
            </div>
            <div>
              <h2 className="label mb-5 text-muted">/ {t.nextTitle}</h2>
              <ol className="space-y-5">
                {t.next.map((step, i) => (
                  <li key={step} className="flex gap-5">
                    <span className="label shrink-0 pt-1 text-muted">({String(i + 1).padStart(2, "0")})</span>
                    <span className="text-lg leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p>
              <Link href={pagePath("faq", locale)} className="link-cta">
                {t.faq} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
