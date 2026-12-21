import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { htmlLang, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCopy } from "@/data/copy";
import { microappPath, pagePath, projectPaths } from "@/i18n/routes";
import { getProjects, projectSources } from "@/data/projects";
import { getMicroapps } from "@/data/microapps";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import { displayHost } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { ColdStartNote } from "@/components/shared/cold-start-note";
import { CtaBanner } from "@/components/shared/cta-banner";
import { ProjectDisclaimers } from "@/components/projects/project-disclaimers";
import { ProjectVideo } from "@/components/projects/project-video";
import { JsonLd } from "@/components/shared/json-ld";
import { MicroappCard } from "@/components/microapps/microapp-card";
import { Lines } from "@/components/motion/text";

/** Static params for one language's project route (`/es/proyectos/[slug]` or `/en/projects/[slug]`). */
export function projectStaticParams(locale: Locale) {
  return projectSources.map((project) => ({ lang: locale, slug: project.slug[locale] }));
}

function findProject(slug: string, locale: Locale) {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function projectMetadata(slug: string, locale: Locale): Metadata {
  const project = findProject(slug, locale);
  if (!project) return {};
  return pageMetadata({
    locale,
    title: getDictionary(locale).project.metaTitle(project.name),
    description: project.seoDescription ?? project.summary,
    paths: projectPaths(project.id),
  });
}

export function ProjectDetailView({ slug, locale }: { slug: string; locale: Locale }) {
  const project = findProject(slug, locale);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const c = getCopy(locale);
  const t = dict.project;
  const [cover, ...rest] = project.images;
  const demo = project.links[0];
  const microapp = project.microappId ? getMicroapps(locale).find((app) => app.id === project.microappId) : undefined;
  const kind = (dict.projects.kinds as Record<string, string | undefined>)[project.kind];

  const video = project.video;

  return (
    <>
      {video && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: video.title,
            description: video.description,
            thumbnailUrl: absoluteUrl(video.poster),
            contentUrl: absoluteUrl(video.src),
            uploadDate: "2026-12-18T00:00:00-03:00",
            duration: `PT${video.duration}S`,
            inLanguage: htmlLang[locale],
          }}
        />
      )}
      <header className="tone-dark relative overflow-hidden">
        <div className="wrap relative pt-[calc(var(--header-h)+3rem)] pb-16 sm:pt-[calc(var(--header-h)+5rem)] sm:pb-24">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[
              { label: dict.nav.home, href: pagePath("home", locale) },
              { label: c.nav.projects, href: pagePath("projects", locale) },
              { label: project.name },
            ]}
            className="mb-10"
          />
          {kind && (
            <p className="label mb-6 text-muted" data-intro="">
              / {kind}
            </p>
          )}
          <Lines as="h1" intro className="t-mega" lines={[project.name]} />
          <div
            className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24"
            data-intro=""
            style={{ "--d": 250 } as React.CSSProperties}
          >
            <p className="max-w-2xl text-xl leading-relaxed text-ink-soft sm:text-2xl sm:leading-relaxed">
              {project.description}
            </p>
            <div>
              <p className="label mb-3 text-muted">/ {t.stack}</p>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="label border border-line-strong px-3 py-1.5">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {(project.links.length > 0 || microapp || video) && (
            <div
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
              data-reveal=""
              style={{ "--d": 350 } as React.CSSProperties}
            >
              {video && (
                <ButtonLink href="#demostracion" locale={locale} size="lg" icon={<span aria-hidden="true">↓</span>}>
                  {t.viewDemonstration}
                </ButtonLink>
              )}
              {project.links.map((link) => (
                <ButtonLink key={link.href} href={link.href} locale={locale} size="lg">
                  {link.label}
                </ButtonLink>
              ))}
              {microapp && (
                <ButtonLink
                  href={microappPath(microapp.slug, locale)}
                  locale={locale}
                  size="lg"
                  variant={project.links.length > 0 || video ? "outline-inverted" : "primary"}
                  icon={<span aria-hidden="true">→</span>}
                >
                  {t.viewMicroapp}
                </ButtonLink>
              )}
            </div>
          )}
          {demo?.note && <ColdStartNote className="mt-5 max-w-xl" text={demo.note} />}

          {cover && (
            <figure className="mt-16 sm:mt-24" data-clip="">
              <BrowserFrame url={demo ? displayHost(demo.href) : undefined}>
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  priority
                  sizes="(min-width: 1600px) 1500px, 94vw"
                  className="h-auto w-full"
                />
              </BrowserFrame>
              {cover.caption && <figcaption className="label mt-4 text-muted">{cover.caption}</figcaption>}
            </figure>
          )}
        </div>
      </header>

      {video && (
        <section id="demostracion" aria-labelledby="demo-title" className="tone-paper sheet scroll-mt-[calc(var(--header-h)+1rem)] pt-20 sm:pt-28">
          <div className="wrap">
            <p className="label mb-4 text-muted">/ {t.demoEyebrow}</p>
            <Lines id="demo-title" as="h2" className="t-lg" lines={[video.title]} />
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl" data-reveal="">
              {video.description}
            </p>
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.7fr_0.8fr] lg:gap-14" data-reveal="">
              <ProjectVideo
                src={video.src}
                poster={video.poster}
                posterAlt={video.posterAlt}
                width={video.width}
                height={video.height}
                title={video.title}
                playLabel={t.demoPlay}
              />
              <div>
                <p className="label mb-4 text-muted">/ {t.demoStepsTitle}</p>
                <ol className="border-b border-line">
                  {video.steps.map((step, index) => (
                    <li key={step} className="flex items-baseline gap-4 border-t border-line py-3">
                      <span className="label w-7 shrink-0 text-muted">{String(index + 1).padStart(2, "0")}</span>
                      <span className="text-base leading-snug">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            {t.demoNote && <p className="label mt-6 text-muted">{t.demoNote}</p>}
          </div>
        </section>
      )}

      <section aria-label={project.name} className="tone-paper sheet py-20 sm:py-32">
        <div className="wrap space-y-20 sm:space-y-32">
          {project.sections.map((section, index) => (
            <div key={section.title} className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <p className="label mb-4 text-muted">({String(index + 1).padStart(2, "0")})</p>
                <Lines as="h2" className="t-lg" lines={[section.title]} />
              </div>
              <div className="space-y-5 text-xl leading-relaxed text-ink-soft" data-reveal="">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <Lines as="h2" className="t-lg" lines={[t.highlights]} />
            <ul className="border-b border-line">
              {project.features.map((feature, index) => (
                <li key={feature} className="flex items-baseline gap-5 border-t border-line py-4" data-reveal="">
                  <span className="label w-8 shrink-0 text-muted">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-snug">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {rest.length > 0 && (
        <section aria-labelledby="capturas" className="tone-dark py-20 sm:py-32">
          <div className="wrap">
            <Lines id="capturas" className="t-xl mb-14 sm:mb-20" lines={[t.screenshots]} />
            <div className="space-y-14 sm:space-y-24">
              {rest.map((image) => (
                <figure key={image.src} data-clip="">
                  <BrowserFrame>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(min-width: 1600px) 1500px, 94vw"
                      className="h-auto w-full"
                    />
                  </BrowserFrame>
                  {image.caption && <figcaption className="label mt-4 text-muted">{image.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-label={dict.disclaimersTitle} className="tone-paper py-16 sm:py-20">
        <div className="wrap max-w-4xl">
          <ProjectDisclaimers items={project.disclaimers} title={dict.disclaimersTitle} />
        </div>
      </section>

      {microapp && (
        <section aria-labelledby="microapp" className="tone-paper border-t border-line py-20 sm:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <Lines id="microapp" as="h2" className="t-lg" lines={[t.microappTitle]} />
              <p className="mt-5 text-lg leading-relaxed text-muted">{t.microappText(microapp.name)}</p>
              <Link href={microappPath(microapp.slug, locale)} className="link-cta mt-8">
                {t.microappLink} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="max-w-md lg:justify-self-end">
              <MicroappCard app={microapp} locale={locale} />
            </div>
          </div>
        </section>
      )}

      <CtaBanner locale={locale} title={t.bannerTitle} />
    </>
  );
}
