import { FaArrowRight } from 'react-icons/fa';
import { useQuote } from '../context/QuoteContext';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

/**
 * Sayfa içi CTA banner.
 * @param {{ title?: string, text?: string, buttonLabel?: string }} props
 */
export default function CtaBanner({ title, text, buttonLabel }) {
  const { openQuote } = useQuote();
  const { lang } = useLang();

  const resolvedTitle = title || t(lang, 'cta.defaultTitle');
  const resolvedText = text || t(lang, 'cta.defaultText');
  const resolvedButton = buttonLabel || t(lang, 'cta.buttonLabel');

  return (
    <div className="cta-banner reveal">
      <div className="cta-banner__text">
        <h2>{resolvedTitle}</h2>
        <p>{resolvedText}</p>
      </div>
      <div className="cta-banner__action">
        <button className="btn btn--light" onClick={openQuote}>
          {resolvedButton} <FaArrowRight />
        </button>
      </div>
    </div>
  );
}
