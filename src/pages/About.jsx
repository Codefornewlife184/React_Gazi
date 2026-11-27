import { FaQuoteLeft, FaEye, FaBullseye, FaCheckCircle } from 'react-icons/fa';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageHead from '../components/PageHead';
import SectionTitle from '../components/SectionTitle';
import Stats from '../components/Stats';
import { about, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

const TITLES = {
  tr: "Bursa'da Personel ve Öğrenci Taşımacılığı",
  en: 'Personnel and Student Transportation in Bursa',
};
const DESCS = {
  tr: "1990'dan bu yana Bursa'da personel servisi ve öğrenci taşımacılığı sunan GAZİ TUR'u, hizmet yaklaşımımızı ve çalışma ilkelerimizi tanıyın.",
  en: 'Learn about GAZİ TUR, our approach and principles, providing employee shuttles and student transportation in Bursa since 1990.',
};

export default function About() {
  const { lang } = useLang();
  useDocumentTitle(TITLES[lang], DESCS[lang]);

  return (
    <>
      <PageHead
        title={t(lang, 'aboutPage.pageTitle')}
        crumbs={[{ label: t(lang, 'breadcrumb.corporate') }, { label: t(lang, 'pageTitles.about') }]}
      />

      {/* Giriş */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-media reveal">
              <div className="about-media__main">
                <img src="/images/gazi-img/g-4.webp" alt="GAZİ TUR kurumsal" />
              </div>
              <div className="about-media__badge">
                <strong>1990</strong>
                <span>{t(lang, 'aboutPage.badge')}</span>
              </div>
            </div>
            <div className="about-content reveal">
              <span className="eyebrow">{t(lang, 'aboutPage.eyebrow')}</span>
              <h2>{pickLang(lang, about.title)}</h2>
              <p>{pickLang(lang, about.lead)}</p>
              {about.paragraphs.map((p, i) => (
                <p key={i}>{pickLang(lang, p)}</p>
              ))}
              <div className="about-highlight">
                <FaQuoteLeft style={{ color: 'var(--blue-500)', marginRight: 10 }} />
                {t(lang, 'aboutPage.highlight')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stats style={{ marginTop: '34px' }} />

      {/* Hizmet Amacımız */}
      <section className="section">
        <div className="container">
          <div className="vm-card reveal" style={{ textAlign: 'center' , justifyContent: 'center'}}>
            <div className="vm-card__icon" style={{ margin: '0 auto 22px' }}>
              <FaBullseye />
            </div>
            <h3>{pickLang(lang, about.purpose.title)}</h3>
            <p>{pickLang(lang, about.purpose.text)}</p>
          </div>
        </div>
      </section>

      {/* İlkelerimiz */}
      <section className="section section--light">
        <div className="container">
          <SectionTitle
            eyebrow={t(lang, 'aboutPage.principlesEyebrow')}
            title={t(lang, 'aboutPage.principlesTitle')}
            text={t(lang, 'aboutPage.principlesText')}
            center
          />
          <div className="principles">
            {about.principles.map((item, i) => (
              <article className="principle reveal" key={i}>
                <h4>{pickLang(lang, item.title)}</h4>
                <p>{pickLang(lang, item.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Vizyon / Misyon */}
      <section className="section">
        <div className="container">
          <div className="vm-grid">
            <article className="vm-card reveal">
              <div className="vm-card__icon"><FaEye /></div>
              <h3>{pickLang(lang, about.vision.title)}</h3>
              <p>{pickLang(lang, about.vision.text)}</p>
            </article>
            <article className="vm-card reveal">
              <div className="vm-card__icon"><FaBullseye /></div>
              <h3>{pickLang(lang, about.mission.title)}</h3>
              <p>{pickLang(lang, about.mission.text)}</p>
            </article>
          </div>

          <div
            className="reveal"
            style={{
              marginTop: 34,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 18,
            }}
          >
            {[
              t(lang, 'aboutPage.chip1'),
              t(lang, 'aboutPage.chip2'),
              t(lang, 'aboutPage.chip3'),
              t(lang, 'aboutPage.chip4'),
            ].map((txt) => (
              <div
                key={txt}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'var(--sky-2)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--r)',
                  padding: '18px 22px',
                  fontWeight: 500,
                  color: 'var(--navy)',
                }}
              >
                <FaCheckCircle style={{ color: 'var(--blue-500)' }} /> {txt}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
