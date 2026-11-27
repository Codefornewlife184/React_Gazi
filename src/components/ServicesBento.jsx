import { Link } from 'react-router-dom';
import { FaArrowRight, FaBus, FaSchool } from 'react-icons/fa';
import { services, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

const ICONS = {
  briefcase: <FaBus />,
  school: <FaSchool />,
};

export default function ServicesBento() {
  const { lang } = useLang();
  return (
    <div className="bento">
      {services.map((s) => (
        <Link to={`/hizmetlerimiz/${s.slug}`} className="bento-card reveal" key={s.id}>
          <div className="bento-card__img">
            <img src={s.image} alt={pickLang(lang, s.title)} />
          </div>
          <div className="bento-card__content">
            <span className="bento-card__badge">
              {ICONS[s.icon]} {s.icon === 'school' ? t(lang, 'common.safetyFocused') : t(lang, 'common.corporateSolution')}
            </span>
            <h3>{pickLang(lang, s.title)}</h3>
            <p>{pickLang(lang, s.short)}</p>
            <ul className="bento-card__features">
              {s.features.slice(0, 0).map((f) => (
                <li key={f}>{pickLang(lang, f).split(' ').slice(0, 4).join(' ')}…</li>
              ))}
            </ul>
            <span className="bento-card__link">
              {t(lang, 'common.detailInfo')} <FaArrowRight />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
