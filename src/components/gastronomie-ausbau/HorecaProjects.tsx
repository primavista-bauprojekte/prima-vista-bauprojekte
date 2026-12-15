import { Trans, useTranslation } from 'react-i18next';
import { Link } from '../../i18n/Link';
import { HORECA_CATEGORIES, PROJECTS } from '../../data/projects';
import '../../styles/components/horeca-projects.css';

const RICH = { em: <em />, br: <br /> };

/** Completed hospitality projects, grouped the way clients look for them. */
export default function HorecaProjects() {
  const { t } = useTranslation(['pages', 'projects']);
  const base = 'calc.gastro.horeca';

  return (
    <section className="horeca">
      <div className="horeca__inner">
        <div className="eyebrow"><span className="rule-red"></span>&nbsp;&nbsp;{t(`${base}.eyebrow`)}</div>
        <h2><Trans i18nKey={`pages:${base}.title`} components={RICH} /></h2>

        {HORECA_CATEGORIES.map((category) => {
          const projects = PROJECTS.filter((project) => project.horeca === category);
          return (
            <section className="horeca__group" key={category} aria-labelledby={`horeca-${category}`}>
              <h3 id={`horeca-${category}`}>{t(`${base}.cats.${category}`)}</h3>
              {projects.length > 0 ? (
                <ul className="horeca__cards">
                  {projects.map(({ slug, src, ttl, meta }) => (
                    <li key={slug}>
                      <Link className="horeca__card" to={`/projekte/${slug}`}>
                        <img src={src} alt="" width="1500" height="1125" loading="lazy" />
                        <strong>{t(`projects:items.${slug}.ttl`, { defaultValue: ttl })}</strong>
                        <span>{t(`projects:items.${slug}.meta`, { defaultValue: meta })}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="horeca__empty">
                  {t(`${base}.empty`)} <Link to="/kontakt">{t(`${base}.contact`)}</Link>
                </p>
              )}
            </section>
          );
        })}

        <div className="horeca__calc">
          <div className="eyebrow"><span className="rule-red"></span>&nbsp;&nbsp;{t(`${base}.calcEyebrow`)}</div>
          <h2><Trans i18nKey={`pages:${base}.calcTitle`} components={RICH} /></h2>
        </div>
      </div>
    </section>
  );
}
