import { Navigate } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageHead from '../components/PageHead';
import CtaBanner from '../components/CtaBanner';
import { legalPages, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

/**
 * Yasal metin sayfaları (Çerez / Gizlilik / Kullanım Koşulları).
 * @param {{ pageKey: 'cerez' | 'gizlilik' | 'kullanim' }} props
 */
export default function Legal({ pageKey }) {
  const { lang } = useLang();
  const page = legalPages[pageKey];
  const title = page ? pickLang(lang, page.title) : t(lang, 'pageTitles.notFound');
  const desc = page ? pickLang(lang, page.description) : undefined;
  useDocumentTitle(title, desc);

  if (!page) return <Navigate to="/" replace />;

  return (
    <>
      <PageHead
        title={pickLang(lang, page.title)}
        crumbs={[
          { label: t(lang, 'legalPage.corporate') },
          { label: pickLang(lang, page.title) },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="legal">
            <p className="legal__intro">{pickLang(lang, page.description)}</p>

            {page.sections.map((sec, i) => (
              <section key={i}>
                <h3>{pickLang(lang, sec.heading)}</h3>
                <p>{pickLang(lang, sec.body)}</p>
              </section>
            ))}

            <p className="form-note" style={{ marginTop: 30 }}>
              {t(lang, 'legalPage.lastUpdated')} {new Date().getFullYear()}
            </p>
          </div>

          <div style={{ marginTop: 56 }}>
            <CtaBanner
              title={t(lang, 'legalPage.ctaTitle')}
              text={t(lang, 'legalPage.ctaText')}
              buttonLabel={t(lang, 'form.submit')}
            />
          </div>
        </div>
      </section>
    </>
  );
}
