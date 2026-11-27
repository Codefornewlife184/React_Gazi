import { FaShieldAlt, FaUserGraduate, FaStar, FaMedal } from 'react-icons/fa';
import { trust, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import SectionTitle from './SectionTitle';

const ICONS = {
  trust: <FaShieldAlt />,
  expert: <FaUserGraduate />,
  quality: <FaStar />,
  success: <FaMedal />,
};

export default function TrustSection() {
  const { lang } = useLang();
  return (
    <section className="section section--navy">
      <div className="container">
        <SectionTitle
          title={pickLang(lang, trust.title)}
          text={pickLang(lang, trust.subtitle)}
          center
          light
        />
        <div className="trust__grid">
          {trust.items.map((item) => (
            <article className="trust-card reveal" key={item.title.tr || item.title}>
              <div className="trust-card__icon">{ICONS[item.icon]}</div>
              <h3>{pickLang(lang, item.title)}</h3>
              <p>{pickLang(lang, item.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
