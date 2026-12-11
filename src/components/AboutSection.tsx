import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function AboutSection({ locale }: { locale: Locale }) {
  const { paragraphs, facts } = getDictionary(locale).content.about;

  return (
    <div className="about">
      <div className="about__text">
        {paragraphs.map((p) => (
          <p key={p} className="lead">
            {p}
          </p>
        ))}
      </div>
      <dl className="facts">
        {facts.map((f) => (
          <div key={f.big} className="facts__item">
            <dt>{f.big}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
