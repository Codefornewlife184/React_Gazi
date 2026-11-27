import { Link } from 'react-router-dom';
import { FaHome, FaAngleRight } from 'react-icons/fa';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

/**
 * Sayfa başlığı + breadcrumb.
 * @param {{ title: string, crumbs?: {label:string, to?:string}[] }} props
 */
export default function PageHead({ title, crumbs = [] }) {
  const { lang } = useLang();
  return (
    <section className="page-head">
      <div className="container">
        <h1>{title}</h1>
        <div className="breadcrumb">
          <Link to="/"><FaHome /> {t(lang, 'breadcrumb.home')}</Link>
          {crumbs.map((c) => (
            <span key={c.label} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <FaAngleRight />
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
