import { FaHandshake, FaCheckCircle, FaBuilding } from 'react-icons/fa';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageHead from '../components/PageHead';
import SectionTitle from '../components/SectionTitle';
import CtaBanner from '../components/CtaBanner';
import ReferencesMarquee from '../components/ReferencesMarquee';
import { references } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

const TITLES = {
  tr: 'Referanslar',
  en: 'References',
};
const DESCS = {
  tr: 'GAZİ TUR’un hizmet verdiği kurumsal firmalar, fabrikalar ve okullar. 50+ kurumsal iş ortağı.',
  en: 'Corporate companies, factories and schools served by GAZİ TUR. 50+ corporate partners.',
};

export default function References() {
  const { lang } = useLang();
  useDocumentTitle(TITLES[lang], DESCS[lang]);

  return (
    <>
      <PageHead title={t(lang, 'pageTitles.references')} crumbs={[{ label: t(lang, 'breadcrumb.references') }]} />

      <section className="section section--small">
        <div className="container">
          <SectionTitle
            eyebrow={t(lang, 'referencesPage.eyebrow')}
            title={t(lang, 'referencesPage.title')}
            text={t(lang, 'referencesPage.text')}
            center
          />

          <div className="reveal">
            <ReferencesMarquee items={references} />
          </div>

          <div
            className="reveal ref-feature-grid"
            style={{
              marginTop: 48,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 20,
            }}
          >
            {[
              { icon: <FaHandshake />, title: t(lang, 'referencesPage.feature1Title'), text: t(lang, 'referencesPage.feature1Text') },
              { icon: <FaCheckCircle />, title: t(lang, 'referencesPage.feature2Title'), text: t(lang, 'referencesPage.feature2Text') },
              { icon: <FaBuilding />, title: t(lang, 'referencesPage.feature3Title'), text: t(lang, 'referencesPage.feature3Text') },
            ].map((c) => (
              <div key={c.title} className="contact-card ref-feature-card">
                <div className="contact-card__icon">{c.icon}</div>
                <div>
                  <h4>{c.title}</h4>
                  <p style={{ marginBottom: 0 }}>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <CtaBanner
            title={t(lang, 'referencesPage.ctaTitle')}
            text={t(lang, 'referencesPage.ctaText')}
          />
        </div>
      </section>
    </>
  );
}
