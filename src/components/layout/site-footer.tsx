import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getCopy } from "@/data/copy";
import { getMicroapps } from "@/data/microapps";
import { microappPath, pagePath } from "@/i18n/routes";
import { audit, shop, site, socialLinks } from "@/data/site";
import { isExternalUrl } from "@/lib/utils";
import { primaryNav } from "./site-header";

export function SiteFooter({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  // The site is exported as static HTML, so the year is the build year.
  const year = new Date().getFullYear();
  const apps = getMicroapps(locale).filter((app) => app.status === "AVAILABLE");
  const nav = [
    ...primaryNav(locale).map((item) => ({ label: item.key === "contact" ? c.nav.contact : item.label, href: item.href })),
    { label: c.nav.faq, href: pagePath("faq", locale) },
  ];

  const linkClass = "transition-opacity hover:opacity-60";

  return (
    <footer className="tone-dark sheet relative overflow-hidden">
      <div className="wrap pt-20 sm:pt-28">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <p className="t-md max-w-xs text-ink-soft">{c.footer.tagline}</p>

          <nav aria-label={c.a11y.footerNav}>
            <h2 className="label mb-5 text-muted">/ {c.footer.navigate}</h2>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label mb-5 text-muted">/ {c.footer.products}</h2>
            <ul className="space-y-2.5">
              {apps.map((app) => (
                <li key={app.id}>
                  <Link href={microappPath(app.slug, locale)} className={linkClass}>
                    {app.name}
                  </Link>
                </li>
              ))}
              <li>
                <a href={audit.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {c.nav.audit}
                  <span className="sr-only">{c.a11y.newTab}</span>
                </a>
              </li>
              <li>
                <a href={shop.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {shop.name}
                  <span className="sr-only">{c.a11y.newTab}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="label mb-5 text-muted">/ {c.footer.contact}</h2>
            <a href={`mailto:${site.email}`} className="link-cta break-all normal-case">
              {site.email}
            </a>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  {isExternalUrl(link.href) ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} label`}>
                      {link.label}
                      <span className="sr-only">{c.a11y.newTab}</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 font-display text-[clamp(4.5rem,23.5vw,28rem)] leading-[0.78] font-medium tracking-[-0.07em] whitespace-nowrap text-ink select-none sm:mt-28"
        >
          Atajo<span className="text-volt">Lab</span>
        </p>
      </div>

      <div className="wrap border-t border-line py-6">
        <div className="label flex flex-col gap-2 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} AtajoLab · {c.footer.madeIn}
          </p>
          <p>atajolab.com.ar</p>
        </div>
      </div>
    </footer>
  );
}
