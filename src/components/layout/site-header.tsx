import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCopy } from "@/data/copy";
import { allRoutes, pagePath, pagePaths } from "@/i18n/routes";
import { audit, shop, site, socialLinks } from "@/data/site";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { MenuOverlay, type MenuItem } from "./menu-overlay";
import { NavLink } from "./nav-link";

export interface PrimaryItem {
  key: "projects" | "industries" | "services" | "products" | "studio" | "contact";
  label: string;
  href: string;
  description: string;
}

export function primaryNav(locale: Locale): PrimaryItem[] {
  const c = getCopy(locale).nav;
  return [
    { key: "industries", label: c.industries, href: `${pagePath("home", locale)}#industrias`, description: c.descriptions.industries },
    { key: "projects", label: c.projects, href: pagePath("projects", locale), description: c.descriptions.projects },
    { key: "services", label: c.services, href: pagePath("solutions", locale), description: c.descriptions.services },
    { key: "products", label: c.products, href: pagePath("microapps", locale), description: c.descriptions.products },
    { key: "studio", label: c.studio, href: pagePath("studio", locale), description: c.descriptions.studio },
    { key: "contact", label: c.talk, href: pagePath("contact", locale), description: c.descriptions.contact },
  ];
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = getCopy(locale);
  const items = primaryNav(locale);
  const inline = items.filter((item) => item.key !== "contact");
  const menuItems: MenuItem[] = items.map((item, index) => ({
    label: item.key === "contact" ? c.nav.contact : item.label,
    href: item.href,
    description: item.description,
    number: String(index + 1).padStart(2, "0"),
  }));
  const secondary = [
    { label: c.nav.audit, href: audit.url },
    { label: c.nav.shop, href: shop.url },
    { label: c.nav.faq, href: pagePath("faq", locale) },
  ];

  return (
    <header
      data-site-header=""
      className="tone-dark fixed inset-x-0 top-0 z-50 bg-transparent! text-ink"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-page/70 backdrop-blur-md" />
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4">
        <Logo locale={locale} />

        <nav aria-label={c.a11y.primaryNav} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {inline.map((item) => (
              <li key={item.key}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden sm:block">
            <LanguageSwitcher
              locale={locale}
              routes={allRoutes()}
              catalogPaths={pagePaths("microapps")}
              homePaths={pagePaths("home")}
              label={t.language.label}
            />
          </div>
          <Link href={pagePath("contact", locale)} className="link-cta hidden sm:inline-flex">
            {c.nav.talk}
          </Link>
          <MenuOverlay
            items={menuItems}
            secondary={secondary}
            email={site.email}
            socials={socialLinks}
            labels={{
              open: c.nav.menu,
              close: c.nav.close,
              dialog: c.a11y.menuDialog,
              more: c.nav.more,
              newTab: c.a11y.newTab,
            }}
            language={
              <LanguageSwitcher
                locale={locale}
                routes={allRoutes()}
                catalogPaths={pagePaths("microapps")}
                homePaths={pagePaths("home")}
                label={t.language.label}
              />
            }
          />
        </div>
      </div>
    </header>
  );
}
