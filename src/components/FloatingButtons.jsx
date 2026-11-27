import { FaWhatsapp, FaArrowUp } from 'react-icons/fa';
import { contact } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

export default function FloatingButtons() {
  const { lang } = useLang();
  return (
    <>
      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t(lang, 'floating.scrollTop')}
        title={t(lang, 'floating.scrollTop')}
      >
        <FaArrowUp />
      </button>

      <a
        className="wa-btn"
        href={contact.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={t(lang, 'floating.whatsapp')}
      >
        <FaWhatsapp />
        <span>{t(lang, 'floating.whatsapp')}</span>
      </a>
    </>
  );
}
