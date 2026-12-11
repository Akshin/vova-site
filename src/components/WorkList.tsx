import Link from "next/link";
import { cases } from "@/config/cases";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { CasePlayer } from "./CasePlayer";

/** Секция «Кейсы»: вступление и работы по группам (для артистов / к картинке). */
export function WorkList({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const groups = ["artists", "picture"] as const;

  return (
    <div className="works">
      <p className="lead">{t.content.work.lead}</p>
      {groups.map((group) => (
        <div key={group} className="works__group">
          <h3 className="works__group-title">{t.content.work.groups[group]}</h3>
          <ul>
            {cases
              .filter((c) => c.group === group)
              .map((c) => (
                <li key={c.slug} className="works__item">
                  <Link href={localizePath(locale, `/work/${c.slug}/`)} className="works__link">
                    <span className="case__meta">{c.artist}</span>
                    <span className="works__title">{c.title}</span>
                    <span className="works__roles">{c.roles[locale].join(" · ")}</span>
                  </Link>
                  {(c.audio || c.audioSoon) && (
                    <CasePlayer src={c.audio} name={`${c.artist} — ${c.title}`} labels={t.ui} />
                  )}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
