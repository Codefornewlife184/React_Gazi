import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaSearch,
  FaFileAlt,
  FaBus,
  FaInfoCircle,
  FaTimes,
  FaShieldAlt,
  FaPhoneAlt,
} from 'react-icons/fa';
import {
  about,
  contact,
  galleryImages,
  hero,
  heroFeatures,
  legalPages,
  quoteForm,
  references,
  securityStandards,
  services,
  stats,
  trust,
  pickLang,
} from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t, translations } from '../i18n/translations';

// İç içe objelerden tüm metinleri cümle/parça ayrımı koruyarak toplar
function collectText(value, lang) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (Array.isArray(value)) return value.map((entry) => collectText(entry, lang)).join(' • ');
  if (typeof value !== 'object') return '';

  if ('tr' in value || 'en' in value) {
    return collectText(value[lang] || value.tr || value.en, lang);
  }

  return Object.entries(value)
    .filter(([key]) => !['icon', 'image', 'src', 'slug', 'id', 'mapEmbed', 'phoneHref', 'whatsappHref'].includes(key))
    .map(([, entry]) => collectText(entry, lang))
    .join(' • ');
}

function normalizeSearchText(value) {
  return String(value)
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

// Aranan kelimenin geçtiği tam cümleyi veya anlamlı metin kesitini bulur
function extractMatchedSentence(item, terms) {
  const fullPool = `${item.snippet || ''} • ${item.extraRaw || ''}`;
  // Nokta, ünlem, soru işareti, satır sonu veya ayırıcıdan cümlelere böl
  const sentences = fullPool
    .split(/(?<=[.!?])\s+|\n+|\s*•\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);

  // Aranan terimlerin geçtiği ilk cümleyi bul
  const found = sentences.find((sentence) => {
    const norm = normalizeSearchText(sentence);
    return terms.some((term) => norm.includes(term));
  });

  const target = found || item.snippet || '';
  if (!target) return '';

  // Cümle çok uzunsa eşleşen kelimenin etrafından ~130 karakterlik pencere kes
  if (target.length > 140) {
    const normTarget = normalizeSearchText(target);
    const firstTerm = terms.find((term) => normTarget.includes(term));
    const idx = firstTerm ? normTarget.indexOf(firstTerm) : 0;
    const start = Math.max(0, idx - 45);
    const end = Math.min(target.length, start + 140);
    return `${start > 0 ? '...' : ''}${target.slice(start, end).trim()}${end < target.length ? '...' : ''}`;
  }

  return target;
}

function makeItem({ title, snippet = '', path, icon = 'page', extraSearch = '', weight = 1 }) {
  const cleanTitle = String(title || '').trim();
  const cleanSnippet = String(snippet || '').trim();
  const cleanExtra = String(extraSearch || '').trim();

  return {
    title: cleanTitle,
    snippet: cleanSnippet,
    extraRaw: cleanExtra,
    path,
    icon,
    weight,
    searchText: normalizeSearchText(`${cleanTitle} ${cleanSnippet} ${cleanExtra}`),
  };
}

function buildIndex(lang) {
  const items = [];
  const trBlock = translations[lang] || translations.tr;

  const pageDefs = {
    '/': {
      title: lang === 'tr' ? 'Anasayfa' : 'Home',
      desc: pickLang(lang, hero.subtitle),
      extra: [hero, heroFeatures, stats, securityStandards, trust, services, quoteForm, trBlock.home, trBlock.cta, trBlock.footer],
    },
    '/hakkimizda': {
      title: lang === 'tr' ? 'Hakkımızda' : 'About Us',
      desc: pickLang(lang, about.lead),
      extra: [about, stats, trBlock.aboutPage],
    },
    '/hizmetlerimiz': {
      title: lang === 'tr' ? 'Hizmetlerimiz' : 'Services',
      desc: trBlock.servicesPage?.text,
      extra: [services, trBlock.servicesPage],
    },
    '/referanslar': {
      title: lang === 'tr' ? 'Referanslar' : 'References',
      desc: trBlock.referencesPage?.text,
      extra: [references, trBlock.referencesPage],
    },
    '/galeri': {
      title: lang === 'tr' ? 'Galeri' : 'Gallery',
      desc: trBlock.galleryPage?.text,
      extra: [galleryImages, trBlock.galleryPage],
    },
    '/iletisim': {
      title: lang === 'tr' ? 'İletişim' : 'Contact',
      desc: trBlock.contactPage?.text,
      extra: [contact, quoteForm, trBlock.contactPage, trBlock.contactCards, trBlock.form],
    },
  };

  Object.entries(pageDefs).forEach(([path, def]) => {
    items.push(
      makeItem({
        title: def.title,
        snippet: def.desc,
        path,
        icon: 'page',
        extraSearch: collectText(def.extra, lang),
        weight: 2.2,
      })
    );
  });

  items.push(
    makeItem({
      title: pickLang(lang, hero.badge),
      snippet: collectText([hero.title, hero.subtitle], lang),
      path: '/',
      icon: 'page',
      extraSearch: collectText(heroFeatures, lang),
      weight: 1.6,
    })
  );

  stats.forEach((st) => {
    items.push(
      makeItem({
        title: `${st.value} ${pickLang(lang, st.label)}`,
        snippet: lang === 'tr' ? 'GAZİ TUR Kurumsal İstatistik' : 'GAZİ TUR Corporate Statistic',
        path: '/',
        icon: 'info',
        weight: 1.2,
      })
    );
  });

  securityStandards.items.forEach((item) => {
    items.push(
      makeItem({
        title: pickLang(lang, item.title),
        snippet: pickLang(lang, item.text),
        path: '/#guvenlik',
        icon: 'shield',
        weight: 1.4,
      })
    );
  });

  trust.items.forEach((item) => {
    items.push(
      makeItem({
        title: pickLang(lang, item.title),
        snippet: pickLang(lang, item.text),
        path: '/#guven',
        icon: 'page',
        weight: 1.2,
      })
    );
  });

  about.paragraphs.forEach((para) => {
    items.push(
      makeItem({
        title: pickLang(lang, about.title),
        snippet: pickLang(lang, para),
        path: '/hakkimizda',
        icon: 'info',
        weight: 1.3,
      })
    );
  });

  about.principles.forEach((p) => {
    items.push(
      makeItem({
        title: pickLang(lang, p.title),
        snippet: pickLang(lang, p.text),
        path: '/hakkimizda#ilkeler',
        icon: 'info',
        weight: 1.4,
      })
    );
  });

  [
    { obj: about.purpose, hash: '#amac' },
    { obj: about.vision, hash: '#vizyon' },
    { obj: about.mission, hash: '#misyon' },
  ].forEach(({ obj, hash }) => {
    items.push(
      makeItem({
        title: pickLang(lang, obj.title),
        snippet: pickLang(lang, obj.text),
        path: `/hakkimizda${hash}`,
        icon: 'info',
        weight: 1.3,
      })
    );
  });

  services.forEach((s) => {
    const path = `/hizmetlerimiz/${s.slug}`;
    const serviceTitle = pickLang(lang, s.title);

    items.push(
      makeItem({
        title: serviceTitle,
        snippet: pickLang(lang, s.intro),
        path,
        icon: 'service',
        extraSearch: `${pickLang(lang, s.short)} • ${collectText(s.features, lang)} • ${collectText(s.usage, lang)}`,
        weight: 2,
      })
    );

    s.features.forEach((f) => {
      items.push(
        makeItem({
          title: serviceTitle,
          snippet: pickLang(lang, f),
          path,
          icon: 'service',
          weight: 1.2,
        })
      );
    });

    s.usage.forEach((u) => {
      items.push(
        makeItem({
          title: `${serviceTitle} - ${lang === 'tr' ? 'Kullanım Alanı' : 'Usage Area'}`,
          snippet: pickLang(lang, u),
          path,
          icon: 'service',
          weight: 1.2,
        })
      );
    });
  });

  items.push(
    makeItem({
      title: trBlock.home?.getQuoteTitle || (lang === 'tr' ? 'Ücretsiz Teklif Al' : 'Get Free Quote'),
      snippet: trBlock.home?.quoteText || '',
      path: '/iletisim',
      icon: 'page',
      extraSearch: `${collectText(quoteForm, lang)} • ${collectText(trBlock.form, lang)}`,
      weight: 1.4,
    })
  );

  references.forEach((r) => {
    items.push(
      makeItem({
        title: pickLang(lang, r.name),
        snippet: `${r.sector ? r.sector + ' • ' : ''}${lang === 'tr' ? 'Referans kurum' : 'Reference institution'}`,
        path: '/referanslar',
        icon: 'page',
        weight: 1.1,
      })
    );
  });

  galleryImages.forEach((g) => {
    items.push(
      makeItem({
        title: pickLang(lang, g.alt || g.caption || g.title),
        snippet: lang === 'tr' ? 'Araç filosu ve galeri görseli' : 'Vehicle fleet and gallery image',
        path: '/galeri',
        icon: 'page',
        weight: 1,
      })
    );
  });

  Object.values(legalPages).forEach((p) => {
    const path = `/${p.slug}`;
    items.push(
      makeItem({
        title: pickLang(lang, p.title),
        snippet: pickLang(lang, p.description),
        path,
        icon: 'legal',
        extraSearch: collectText(p.sections || [], lang),
        weight: 1.2,
      })
    );

    (p.sections || []).forEach((sec) => {
      items.push(
        makeItem({
          title: `${pickLang(lang, p.title)} - ${pickLang(lang, sec.heading)}`,
          snippet: pickLang(lang, sec.body),
          path,
          icon: 'legal',
          weight: 1,
        })
      );
    });
  });

  items.push(
    makeItem({
      title: lang === 'tr' ? 'İletişim Bilgileri & Adres' : 'Contact Information & Address',
      snippet: `${contact.phone} • ${contact.email} • ${contact.addressShort}`,
      path: '/iletisim',
      icon: 'phone',
      extraSearch: `${contact.whatsapp} • ${contact.email2} • ${contact.address.join(' ')} • ${pickLang(lang, contact.workingHours)}`,
      weight: 1.5,
    })
  );

  const sectionRouteMap = {
    home: '/',
    cta: '/',
    footer: '/',
    aboutPage: '/hakkimizda',
    servicesPage: '/hizmetlerimiz',
    serviceDetail: '/hizmetlerimiz',
    referencesPage: '/referanslar',
    galleryPage: '/galeri',
    contactPage: '/iletisim',
    contactCards: '/iletisim',
    form: '/iletisim',
    legalPage: '/gizlilik-politikasi',
  };

  Object.entries(sectionRouteMap).forEach(([sectionKey, routePath]) => {
    const sectionObj = trBlock[sectionKey];
    if (!sectionObj || typeof sectionObj !== 'object') return;

    Object.entries(sectionObj).forEach(([, textVal]) => {
      if (typeof textVal === 'string' && textVal.trim().length > 3) {
        items.push(
          makeItem({
            title: pageDefs[routePath]?.title || 'GAZİ TUR',
            snippet: textVal,
            path: routePath,
            icon: 'page',
            weight: 0.95,
          })
        );
      }
    });
  });

  return items;
}

const ICONS = {
  page: <FaFileAlt />,
  service: <FaBus />,
  legal: <FaInfoCircle />,
  shield: <FaShieldAlt />,
  info: <FaInfoCircle />,
  phone: <FaPhoneAlt />,
};

// Aranan parça kelimenin içinde geçse bile KELİMENİN TAMAMINI vurgular ("ücrets" -> "Ücretsiz")
function highlightMatch(text, terms) {
  if (!text) return null;
  if (!terms.length) return text;

  const charMap = {
    a: '[aâAÂ]',
    c: '[cçCÇ]',
    g: '[gğGĞ]',
    i: '[iıİIîÎ]',
    o: '[oöOÖ]',
    s: '[sşSŞ]',
    u: '[uüUÜûÛ]',
  };

  const patterns = terms
    .filter(Boolean)
    .map((term) =>
      term
        .split('')
        .map((ch) => charMap[ch] || ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('')
    );

  if (!patterns.length) return text;

  // Harf/rakam sınırlarıyla genişleterek kelimenin tamamını yakalar
  const regex = new RegExp(`([\\p{L}\\p{N}]*(?:${patterns.join('|')})[\\p{L}\\p{N}]*)`, 'giu');
  const parts = String(text).split(regex);

  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="search-highlight">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function SearchModal({ onClose }) {
  const { lang } = useLang();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const index = useMemo(() => buildIndex(lang), [lang]);

  const { results } = useMemo(() => {
    const terms = normalizeSearchText(query).split(' ').filter(Boolean);
    if (!terms.length) return { results: [] };

    const seen = new Set();

    const filtered = index
      .map((item) => {
        const searchable = item.searchText;
        const matched = terms.filter((term) => searchable.includes(term));
        if (matched.length === 0) return null;

        // Kelimenin geçtiği asıl cümleyi dinamik olarak çıkar
        const dynamicSnippet = extractMatchedSentence(item, matched);

        const titleNorm = normalizeSearchText(item.title);
        const snippetNorm = normalizeSearchText(dynamicSnippet);

        const titleMatchCount = terms.filter((term) => titleNorm.includes(term)).length;
        const snippetMatchCount = terms.filter((term) => snippetNorm.includes(term)).length;
        const allTermsMatched = matched.length === terms.length;

        const score =
          (matched.length / terms.length) * 12 +
          (allTermsMatched ? 6 : 0) +
          titleMatchCount * 5 +
          snippetMatchCount * 2 +
          (item.weight || 1);

        return {
          ...item,
          displaySnippet: dynamicSnippet,
          score,
          matchedTerms: matched,
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .filter((item) => {
        const key = `${item.path}|${item.title}|${item.displaySnippet}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

    return { results: filtered };
  }, [query, index]);

  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => setActive(0), [query]);

  const go = (path) => {
    if (path.includes('#')) {
      const [route, hash] = path.split('#');
      navigate(route);
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigate(path);
    }
    onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((v) => Math.min(v + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((v) => Math.max(v - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      go(results[active].path);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="search-modal" onMouseDown={onClose}>
      <div className="search-panel" onMouseDown={(e) => e.stopPropagation()}>
        <div className="search-panel__input">
          <FaSearch />
          <input
            ref={inputRef}
            type="text"
            placeholder={t(lang, 'search.placeholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
          />
          {query && (
            <button
              className="icon-btn"
              onClick={() => setQuery('')}
              aria-label="Temizle"
              style={{ width: 38, height: 38 }}
            >
              <FaTimes />
            </button>
          )}
        </div>

        {query ? (
          results.length > 0 ? (
            <>
              <div className="search-count">
                {results.length} {t(lang, 'search.resultCount')}
              </div>
              <ul className="search-results">
                {results.map((item, i) => (
                  <li key={item.path + item.title + i}>
                    <a
                      href={item.path}
                      className={i === active ? 'active' : ''}
                      onMouseEnter={() => setActive(i)}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.path);
                      }}
                    >
                      <span className="search-results__icon">{ICONS[item.icon] || <FaFileAlt />}</span>
                      <span className="search-results__text">
                        <strong>{highlightMatch(item.title, item.matchedTerms)}</strong>
                        {item.displaySnippet && (
                          <span>{highlightMatch(item.displaySnippet, item.matchedTerms)}</span>
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="search-empty">
              "{query}" {t(lang, 'search.noResults')}
            </div>
          )
        ) : (
          <div className="search-empty" style={{ opacity: 0.6 }}>
            {t(lang, 'search.placeholder')}
          </div>
        )}

        <div className="search-hint">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> {t(lang, 'search.navigate')}
          </span>
          <span>
            <kbd>Enter</kbd> {t(lang, 'search.open')}
          </span>
          <span>
            <kbd>Esc</kbd> {t(lang, 'search.close')}
          </span>
        </div>
      </div>
    </div>
  );
}