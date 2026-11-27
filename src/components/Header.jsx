import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaSearch,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaAngleRight,
  FaBus,
} from 'react-icons/fa';
import { nav, contact, pickLang } from '../data/siteData';
import { useQuote } from '../context/QuoteContext';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';
import SearchModal from './SearchModal';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { openQuote } = useQuote();
  const { lang, toggleLang } = useLang();
  const { pathname } = useLocation();

  // Çevrilmiş navigasyon
  const translatedNav = nav.map((item) => {
    const translated = {
      ...item,
      label: pickLang(lang, item.label),
    };
    if (item.children) {
      translated.children = item.children.map((ch) => ({
        ...ch,
        label: pickLang(lang, ch.label),
      }));
    }
    return translated;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setSubOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Topbar + header tek blok olarak üstte sabit kalır */}
      <div className="site-head">
        {/* Üst bar */}
        <div className="topbar">
          <div className="container">
            <div className="topbar__inner">
              <ul className="topbar__list">
                <li className="topbar__mail">
                  <FaEnvelope />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
                <li>
                  <FaPhoneAlt />
                  <a href={contact.officePhoneHref}>{contact.officePhone}</a>
                </li>
              </ul>
              <div className="topbar__social">
                <a href="https://www.facebook.com/gaziturbursa/?locale=tr_TR" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
              </div>
            </div>
          </div>
        </div>

        {/* Ana header */}
        <header className={`header `}>
        <div className="container">
          <div className="header__inner">
            <Link
              to="/"
              state={{ scrollBehavior: 'smooth' }}
              onClick={() => {
                if (pathname === '/') {
                  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                }
              }}
              className="logo"
              aria-label="GAZİ TUR Anasayfa"
            >
              <img src="/images/logo/logo-sade.webp" alt="GAZİ TUR Logo" className="logo__img" />
            </Link>

            <nav className="nav">
              {translatedNav.map((item, idx) =>
                item.children ? (
                  <div
                    className={`nav__item nav__item--dropdown ${openDropdown === idx ? 'is-open' : ''}`}
                    key={item.label}
                    onMouseEnter={() => setOpenDropdown(idx)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      className="nav__link"
                      aria-expanded={openDropdown === idx}
                      onClick={() => setOpenDropdown(openDropdown === idx ? null : idx)}
                    >
                      {item.label} <FaChevronDown />
                    </button>
                    <ul className="dropdown">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <NavLink to={child.to} onClick={() => setOpenDropdown(null)}>
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="nav__item" key={item.label}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`}
                    >
                      {item.label}
                    </NavLink>
                  </div>
                )
              )}
            </nav>
            

            <div className="header__actions">

              <button
                className="icon-btn lang-btn bg-dark"
                onClick={toggleLang}
                aria-label="Dili değiştir"
                title="Dil / Language"
              >
                <span className="lang-btn__text">{lang === 'tr' ? 'TR' : 'EN'}</span>
              </button>

              <button
                className="icon-btn icon-btn--phone"
                onClick={() => setSearchOpen(true)}
                aria-label="Site içinde ara"
                title="Ara"
              >
                <FaSearch />
              </button>

              
              <a
                className="icon-btn icon-btn--phone desktop-only"
                href={contact.phoneHref}
                aria-label={`Telefon: ${contact.phone}`}
                title={contact.phone}
              >
                <FaPhoneAlt />
              </a>

              <a
                className="icon-btn icon-btn--wa desktop-only"
                href={contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp: ${contact.whatsapp}`}
                title={`WhatsApp: ${contact.whatsapp}`}
              >
                <FaWhatsapp />
              </a>

              <button className="btn btn--primary desktop-only" onClick={openQuote}>
                {t(lang, 'buttons.getQuote')}
              </button>

              <button
                className={`burger ${drawerOpen ? 'open' : ''}`}
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Menü"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
        </header>
      </div>

      {/* Mobil çekmece */}
      <div
        className={`drawer-overlay ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={`drawer ${drawerOpen ? 'open' : ''}`}>
        <div className="drawer__head">
          <Link
            to="/"
            state={{ scrollBehavior: 'smooth' }}
            onClick={() => {
              setDrawerOpen(false);
              if (pathname === '/') {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
              }
            }}
            className="logo"
          >
            <img src="/images/logo/logo-beyaz.webp" alt="GAZİ TUR Logo" className="logo__img" style={{ height: 84 }} />
          </Link>
          <button className="drawer__close" onClick={() => setDrawerOpen(false)} aria-label="Kapat">
            <FaTimes />
          </button>
        </div>

        <div className="drawer__body">
          <ul className="drawer__nav">
            <li>
              <NavLink to="/" end>{t(lang, 'nav.home')}</NavLink>
            </li>
            <li>
              <button className="drawer__toggle" onClick={() => setSubOpen((v) => (v === 'corporate' ? null : 'corporate'))}>
                {t(lang, 'nav.corporate')} <FaChevronDown style={{ transform: subOpen === 'corporate' ? 'rotate(180deg)' : 'none', transition: 'transform .3s' }} />
              </button>
              <ul className={`drawer__sub ${subOpen === 'corporate' ? 'open' : ''}`}>
                <li><NavLink to="/hakkimizda">{t(lang, 'nav.about')}</NavLink></li>
                <li><NavLink to="/cerez-politikasi">{t(lang, 'nav.cookiePolicy')}</NavLink></li>
                <li><NavLink to="/gizlilik-politikasi">{t(lang, 'nav.privacyPolicy')}</NavLink></li>
                <li><NavLink to="/kullanim-kosullari">{t(lang, 'nav.termsOfUse')}</NavLink></li>
              </ul>
            </li>
            <li>
              <button className="drawer__toggle" onClick={() => setSubOpen((v) => (v === 'services' ? null : 'services'))}>
                {t(lang, 'nav.services')} <FaChevronDown style={{ transform: subOpen === 'services' ? 'rotate(180deg)' : 'none', transition: 'transform .3s' }} />
              </button>
              <ul className={`drawer__sub ${subOpen === 'services' ? 'open' : ''}`}>
                <li><NavLink to="/hizmetlerimiz">{t(lang, 'nav.allServices')}</NavLink></li>
                <li><NavLink to="/hizmetlerimiz/personel-tasimaciligi">{t(lang, 'nav.personnelTransport')}</NavLink></li>
                <li><NavLink to="/hizmetlerimiz/ogrenci-tasimaciligi">{t(lang, 'nav.studentTransport')}</NavLink></li>
              </ul>
            </li>
            <li><NavLink to="/referanslar">{t(lang, 'nav.references')}</NavLink></li>
            <li><NavLink to="/galeri">{t(lang, 'nav.gallery')}</NavLink></li>
            <li><NavLink to="/iletisim">{t(lang, 'nav.contact')}</NavLink></li>
          </ul>

          <div className="drawer__cta">
            <button className="btn btn--primary btn--block" onClick={() => { setDrawerOpen(false); openQuote(); }}>
              {t(lang, 'buttons.getQuote')}
            </button>
            <a className="btn btn--outline btn--block" href={contact.phoneHref}>
              <FaPhoneAlt /> {t(lang, 'buttons.callNow')}
            </a>
            <a className="btn btn--block" href={contact.whatsappHref} target="_blank" rel="noreferrer" style={{ background: '#ce1b21', color: '#fff!important', borderColor: '#ce1b21' }}>
              <FaWhatsapp /> {t(lang, 'buttons.whatsapp')}
            </a>
          </div>

          <div className="drawer__contact">
            <a href={contact.phoneHref}><FaPhoneAlt /> {contact.phone}</a>
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer"><FaWhatsapp /> {contact.whatsapp}</a>
            <a href={`mailto:${contact.email}`}><FaEnvelope /> {contact.email}</a>
            <a href={contact.mapEmbed} target="_blank" rel="noreferrer"><FaMapMarkerAlt /> {contact.addressShort}</a>
            <Link to="/iletisim" onClick={() => setDrawerOpen(false)}>
              <FaAngleRight /> {t(lang, 'buttons.allContactInfo')}
            </Link>
          </div>
        </div>
      </aside>

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}
