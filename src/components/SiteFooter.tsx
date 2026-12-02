import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const links = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {site.fullName} — {t.site.tagline}
      </p>
      {(site.email || links.length > 0) && (
        <ul className="site-footer__links">
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          )}
          {links.map(([name, url]) => (
            <li key={name}>
              <a href={url} rel="me noopener" target="_blank">
                {name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </footer>
  );
}
