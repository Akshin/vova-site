import Link from "next/link";
import { cases } from "@/config/cases";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { CasePlayer } from "./CasePlayer";

/** Список работ в секции «Кейсы»: название (ссылка на кейс) и плеер. */
export function WorkList({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <ul className="works">
      {cases.map((c) => (
        <li key={c.slug} className="works__item">
          <Link href={localizePath(locale, `/work/${c.slug}/`)}>
            <span className="case__meta">{c.artist}</span>
            <span className="works__title">{c.title}</span>
          </Link>
          <CasePlayer src={c.audio} name={`${c.artist} — ${c.title}`} labels={t.ui} />
        </li>
      ))}
    </ul>
  );
}
