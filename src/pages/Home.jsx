import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle, FaQuoteLeft } from 'react-icons/fa';
import useDocumentTitle from '../hooks/useDocumentTitle';
import HeroSlider from '../components/HeroSlider';
import Stats from '../components/Stats';
import SecuritySection from '../components/SecuritySection';
import HomeFaq from '../components/HomeFaq';
import CtaBanner from '../components/CtaBanner';
import ServicesBento from '../components/ServicesBento';
import SectionTitle from '../components/SectionTitle';
import QuoteForm from '../components/QuoteForm';
import { about, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

const TITLES = {
  tr: 'Bursa Personel ve Öğrenci Taşımacılığı',
  en: 'Personnel and Student Transportation in Bursa',
};
const DESCS = {
  tr: "GAZİ TUR ile Bursa'da personel taşımacılığı ve öğrenci servisi. Güzergâh ve servis planlaması hakkında bilgi alın, teklif isteyin.",
  en: 'Employee transportation and student shuttle services in Bursa by GAZİ TUR. Ask about route and service planning or request a quote.',
};

export default function Home() {
  const { lang } = useLang();
  useDocumentTitle(TITLES[lang], DESCS[lang]);

  return (
    <>
      <HeroSlider />
      <Stats />

      {/* Hakkımızda teaser */}
      <section className="section section--sky">
        <div className="container">
          <div className="about-grid">
            <div className="about-media reveal">
              <div className="about-media__main">
                <img src="/images/gazi-img/deneyim.webp" alt="GAZİ TUR 35 yıllık deneyim" />
              </div>
              <div className="about-media__badge">
                <strong>35+</strong>
                <span>{t(lang, 'common.yearsExperience')}</span>
              </div>
            </div>
            <div className="about-content reveal">
              <span className="eyebrow">{t(lang, 'home.aboutEyebrow')}</span>
              <h2>{pickLang(lang, about.title)}</h2>
              <p>{pickLang(lang, about.lead)}</p>
              <p>{pickLang(lang, about.paragraphs[0])}</p>
              <p>{pickLang(lang, about.paragraphs[1])}</p>
              <div className="about-highlight">
                <FaQuoteLeft style={{ color: 'var(--blue-500)', marginRight: 10 }} />
                {t(lang, 'home.aboutHighlight')}
              </div>
              <div style={{ marginTop: 28, display: 'flex', gap: 22, flexWrap: 'wrap' }}>
                <Link to="/hakkimizda" className="btn btn--navy">
                  {t(lang, 'home.corporateInfo')} <FaArrowRight />
                </Link>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text)', fontSize: '.9rem' }}>
                  <FaCheckCircle style={{ color: 'var(--blue-500)' }} /> {t(lang, 'home.renewedFleet')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SecuritySection />

      {/* Hizmetler - Bento */}
      <section className="section">
        <div className="container ">
          <SectionTitle
            eyebrow={t(lang, 'home.servicesEyebrow')}
            title={t(lang, 'home.servicesTitle')}
            text={t(lang, 'home.servicesText')}
            center
          />
          <ServicesBento />
        </div>
      </section>

      {/* Akıllı Teklif Formu */}
      <section className="section section--light" id="teklif">
        <div className="container">
          <div className="contact-grid">
            <div className="reveal">
              <span className="eyebrow">{t(lang, 'home.quoteEyebrow')}</span>
              <h2 style={{ fontSize: 'clamp(1.7rem,3vw,2.4rem)', marginBottom: 20 }}>
                {t(lang, 'home.quoteTitle')}
              </h2>
              <p className="text-justify">
                {t(lang, 'home.quoteText')}
              </p>
              <ul className="detail-list">
                <li><FaCheckCircle /> {t(lang, 'home.quoteBullet1')}</li>
                <li><FaCheckCircle /> {t(lang, 'home.quoteBullet2')}</li>
                <li><FaCheckCircle /> {t(lang, 'home.quoteBullet3')}</li>
                <li><FaCheckCircle /> {t(lang, 'home.quoteBullet4')}</li>
              </ul>
            </div>
            <div className="form-card reveal">
              <h3 style={{ marginBottom: 22 }}>{t(lang, 'home.getQuoteTitle')}</h3>
              <QuoteForm compact />
            </div>
          </div>
        </div>
      </section>

      <HomeFaq />

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <CtaBanner />
        </div>
      </section>
    </>
  );
}
