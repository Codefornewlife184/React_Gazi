import { MdMargin } from 'react-icons/md';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

export default function HomeFaq() {
  const { lang } = useLang();
  const questions = [1, 2, 3, 4];

  return (
    <section className="section section--light home-faq" aria-labelledby="home-faq-title" style={{ marginTop: -120 }}>
      <div className="container-fluid">
        <div className="home-faq__heading reveal">
          <span className="eyebrow">{t(lang, 'home.faqEyebrow')}</span>
          <h2 id="home-faq-title">{t(lang, 'home.faqTitle')}</h2>
          <p>{t(lang, 'home.faqIntro')}</p>
        </div>
        <div className="home-faq__list">
          {questions.map((number) => (
            <details className="home-faq__item" key={number}>
              <summary>{t(lang, `home.faqQuestion${number}`)}</summary>
              <p>{t(lang, `home.faqAnswer${number}`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
