import { useState, useEffect, useCallback } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaSearchPlus } from 'react-icons/fa';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageHead from '../components/PageHead';
import SectionTitle from '../components/SectionTitle';
import CtaBanner from '../components/CtaBanner';
import { galleryImages, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

const TITLES = {
  tr: 'Galeri',
  en: 'Gallery',
};
const DESCS = {
  tr: 'GAZİ TUR araç filomuz, servis araçlarımız ve hizmet görsellerimizden oluşan galeri.',
  en: 'Gallery of GAZİ TUR vehicle fleet, service vehicles and service images.',
};

export default function Gallery() {
  const { lang } = useLang();
  const [active, setActive] = useState(null);

  useDocumentTitle(TITLES[lang], DESCS[lang]);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((v) => (v === null ? v : (v + 1) % galleryImages.length)),
    []
  );
  const prev = useCallback(
    () => setActive((v) => (v === null ? v : (v - 1 + galleryImages.length) % galleryImages.length)),
    []
  );

  useEffect(() => {
    const onKey = (e) => {
      if (active === null) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = active !== null ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, next, prev]);

  return (
    <>
      <PageHead title={t(lang, 'pageTitles.gallery')} crumbs={[{ label: t(lang, 'breadcrumb.gallery') }]} />

      <section className="section section--small">
        <div className="container">
          <SectionTitle
            eyebrow={t(lang, 'galleryPage.eyebrow')}
            title={t(lang, 'galleryPage.title')}
            text={t(lang, 'galleryPage.text')}
            center
          />

          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <button
                className="gallery-item reveal"
                key={img.src}
                onClick={() => setActive(i)}
                aria-label={pickLang(lang, img.alt)}
              >
                <img src={img.src} alt={pickLang(lang, img.alt)} loading="lazy" />
                <span className="gallery-item__overlay">
                  <FaSearchPlus />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <CtaBanner
            title={t(lang, 'galleryPage.ctaTitle')}
            text={t(lang, 'galleryPage.ctaText')}
          />
        </div>
      </section>

      {active !== null && (
        <div className="lightbox" onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}>
          <button className="lightbox__close" onClick={close} aria-label={t(lang, 'search.close')}><FaTimes /></button>
          <button className="lightbox__nav prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label={t(lang, 'galleryPage.previousImage')}><FaChevronLeft /></button>
          <img
            src={galleryImages[active].src}
            alt={pickLang(lang, galleryImages[active].alt)}
          />
          <button className="lightbox__nav next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label={t(lang, 'galleryPage.nextImage')}><FaChevronRight /></button>
        </div>
      )}
    </>
  );
}
