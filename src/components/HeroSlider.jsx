import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { hero, heroFeatures, pickLang } from '../data/siteData';
import { useQuote } from '../context/QuoteContext';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const { openQuote } = useQuote();
  const { lang } = useLang();

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((v) => (v + 1) % hero.slides.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <div className="hero__slides">
        {hero.slides.map((slide, i) => (
          <div key={slide.image} className={`hero__slide ${i === index ? 'active' : ''}`}>
            <img src={slide.image} alt={pickLang(lang, slide.alt)} />
          </div>
        ))}
      </div>

      <div className="container">
        <div className="hero__inner">
          <span className="hero__badge">
            <FaShieldAlt /> {pickLang(lang, hero.badge)}
          </span>
          <h1 style={{ whiteSpace: 'pre-line' }}>
            {pickLang(lang, hero.title)}
          </h1>
          <p className="hero__subtitle">{pickLang(lang, hero.subtitle)}</p>
          <div className="hero__cta">
            <button className="btn btn--primary" onClick={openQuote}>
              {t(lang, 'home.personnelQuote')} <FaArrowRight />
            </button>
            <Link
              className="btn btn--primary hero__cta-secondary"
              to="/hizmetlerimiz/ogrenci-tasimaciligi"
            >
              {t(lang, 'home.studentServiceInfo')} <FaArrowRight />
            </Link>
          </div>

          <div className="hero__features">
            {heroFeatures.map((f, i) => (
              <span className="hero__feature" key={i}>
                <FaCheckCircle style={{ color: 'var(--light-blue)' }} /> {pickLang(lang, f)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__dots">
        {hero.slides.map((slide, i) => (
          <button
            key={slide.image}
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
            aria-label={`${i + 1}. slide`}
          />
        ))}
      </div>
    </section>
  );
}
