import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Секция «Услуги»: вокальный продакшн, кино и игры, как работаем, что получаете. */
export function ServicesSection({ locale }: { locale: Locale }) {
  const { vocal, film, how, get } = getDictionary(locale).content.services;

  return (
    <div className="services">
      <article className="card">
        <h3 className="card__title">{vocal.title}</h3>
        <p className="lead">{vocal.lead}</p>
        <ul className="rows">
          {vocal.rows.map((r) => (
            <li key={r.name} className="rows__item">
              <span>
                {r.name}
                {r.note && <span className="rows__note">{r.note}</span>}
              </span>
              <span className="rows__price">{vocal.price}</span>
            </li>
          ))}
        </ul>
        <p className="card__foot">{vocal.foot}</p>
      </article>

      <article className="card">
        <h3 className="card__title">{film.title}</h3>
        <p className="lead">{film.lead}</p>
        <ul className="rows">
          {film.rows.map((r) => (
            <li key={r.name} className="rows__item">
              <span>{r.name}</span>
              <span className="rows__price">{r.price}</span>
            </li>
          ))}
        </ul>
        <p className="card__foot">{film.foot}</p>
      </article>

      <div className="services__extra">
        <section>
          <h3 className="card__title">{how.title}</h3>
          <ol className="steps">
            {how.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
        <section>
          <h3 className="card__title">{get.title}</h3>
          <ul className="bullets">
            {get.items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
