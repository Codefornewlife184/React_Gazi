import { Link } from 'react-router-dom';
import { FaHome, FaArrowLeft } from 'react-icons/fa';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

export default function NotFound() {
  const { lang } = useLang();
  useDocumentTitle(t(lang, 'pageTitles.notFound'));

  return (
    <section className="page-head" style={{ padding: '140px 0 120px', textAlign: 'center' }}>
      <div className="container">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: 'clamp(3rem, 9vw, 6rem)', marginBottom: 8 }}>{t(lang, 'notFound.title')}</h1>
          <p style={{ color: '#b9cbdf', marginBottom: 30 }}>
            {t(lang, 'notFound.text')}
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--light"><FaHome /> {t(lang, 'notFound.home')}</Link>
            <Link to="/hizmetlerimiz" className="btn btn--ghost-light"><FaArrowLeft /> {t(lang, 'notFound.services')}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
