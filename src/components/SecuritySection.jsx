import {
  FaShieldAlt,
  FaUserTie,
  FaSatelliteDish,
  FaMobileAlt,
  FaTools,
  FaIdCard,
} from 'react-icons/fa';
import { securityStandards, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import SectionTitle from './SectionTitle';

const ICONS = {
  shield: <FaShieldAlt />,
  driver: <FaUserTie />,
  gps: <FaSatelliteDish />,
  app: <FaMobileAlt />,
  maintenance: <FaTools />,
  certificate: <FaIdCard />,
};

export default function SecuritySection() {
  const { lang } = useLang();
  return (
    <section className="section section--small">
      <div className="container">
        <SectionTitle
          eyebrow={pickLang(lang, securityStandards.eyebrow)}
          title={pickLang(lang, securityStandards.title)}
          text={pickLang(lang, securityStandards.subtitle)}
          center
        />
        <div className="security__grid">
          {securityStandards.items.map((item, i) => (
            <article
              className={`sec-card reveal${i % 2 === 1 ? ' sec-card--alt' : ''}`}
              key={item.title.tr || item.title}
            >
              <div className="sec-card__icon">{ICONS[item.icon]}</div>
              <h3>{pickLang(lang, item.title)}</h3>
              <p>{pickLang(lang, item.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
