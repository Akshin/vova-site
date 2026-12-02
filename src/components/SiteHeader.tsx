import { sections } from "@/config/sections";
import { site } from "@/config/site";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { NavLink } from "./NavLink";
import { LangSwitch } from "./LangSwitch";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <header className="site-header">
      <NavLink
        href={localizePath(locale, "/")}
        sectionId="home"
        className="site-header__brand"
        aria-label={`${site.name} — ${t.ui.toHome}`}
      >
        {site.name}
      </NavLink>
      <nav aria-label={t.ui.mainNav} className="site-header__right">
        <ul className="site-header__nav">
          {sections
            .filter((s) => s.id !== "home")
            .map((s) => (
              <li key={s.id}>
                <NavLink href={localizePath(locale, s.path)} sectionId={s.id}>
                  {t.sections[s.id].label}
                </NavLink>
              </li>
            ))}
        </ul>
        <LangSwitch locale={locale} label={t.ui.switchLanguage} />
      </nav>
    </header>
  );
}
