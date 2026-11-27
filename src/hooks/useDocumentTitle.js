import { useEffect } from 'react';

const SITE_NAME = 'GAZİ TUR';
const SITE_URL = 'https://gazitur.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/gazi-img/personel.webp`;

/**
 * Sayfa başlığını (tarayıcı sekmesi / SEO) dinamik olarak ayarlar
 * ve Open Graph, Twitter Card ve canonical meta etiketlerini ekler.
 * @param {string} title - Sayfa başlığı
 * @param {string} [description] - Sayfa meta açıklaması
 * @param {object} [options]
 * @param {string} [options.image] - OG görsel URL'i
 * @param {string} [options.type] - OG type (default: website)
 */
export default function useDocumentTitle(title, description, options = {}) {
  useEffect(() => {
    const lang = document.documentElement.lang || 'tr';
    const locale = lang === 'en' ? 'en_US' : 'tr_TR';

    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    document.title = fullTitle;

    const desc = description || '';
    const image = options.image || DEFAULT_OG_IMAGE;
    const type = options.type || 'website';
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const currentUrl = `${SITE_URL}${path === '/' ? '/' : path}`;

    const setMeta = (attr, name, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const setLink = (rel, href, extraAttrs = {}) => {
      let tag = document.querySelector(`link[rel="${rel}"]`);
      if (!tag) {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        document.head.appendChild(tag);
      }
      tag.setAttribute('href', href);
      Object.entries(extraAttrs).forEach(([k, v]) => tag.setAttribute(k, v));
    };

    // Standart meta
    setMeta('name', 'description', desc);

    // Open Graph
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', currentUrl);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:locale', locale);
    setMeta('property', 'og:locale:alternate', lang === 'en' ? 'tr_TR' : 'en_US');

    // Twitter Card
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', image);

    // Canonical
    setLink('canonical', currentUrl);

  }, [title, description, options.image, options.type]);
}
