import { Trans, useTranslation } from 'react-i18next';
import { CATEGORY_HASH_PREFIX, MATERIAL_CATEGORIES } from '../../data/materialien';
import { Link } from '../../i18n/Link';

/** Homepage entry to the material gallery; each tile opens its category there. */
export default function HomeShowroom() {
  const { t } = useTranslation(['home', 'pages']);
  return (
    <section className="home-showroom" aria-labelledby="home-showroom-title">
      <div className="home-showroom__head">
        <div className="reveal">
          <div className="eyebrow"><span className="rule-red"></span>&nbsp;&nbsp;{t('showroom.eyebrow')}</div>
          <h2 id="home-showroom-title">
            <Trans i18nKey="pages:material.overviewTitle" components={{ em: <em />, br: <br /> }} />
          </h2>
        </div>
        <div className="home-showroom__aside reveal" data-delay="1">
          <p>{t('pages:material.overviewLede')}</p>
          <Link className="btn btn--appointment btn--shimmer" to="/materialien">
            {t('showroom.open')} <span className="arrow">&gt;</span>
          </Link>
        </div>
      </div>
      <ul className="home-showroom__grid">
        {MATERIAL_CATEGORIES.map(({ key, image }, i) => (
          <li className="reveal" data-delay={(i % 4) + 1} key={key}>
            <Link to={`/materialien${CATEGORY_HASH_PREFIX}${key}`}>
              <img src={image} alt="" loading="lazy" decoding="async" />
              <strong>{t(`pages:material.categories.${key}.name`)}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
