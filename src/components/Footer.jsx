import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaAngleRight,
} from "react-icons/fa";
import { contact, services, pickLang } from "../data/siteData";
import { useLang } from "../context/LanguageContext";
import { useQuote } from "../context/QuoteContext";
import { t } from "../i18n/translations";

export default function Footer() {
  const { lang } = useLang();
  const { openQuote } = useQuote();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* 1. Logo + açıklama */}
          <div className="footer__brand">
            <Link
              to="/"
              className="footer__logo"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <img
                src="/images/logo/logo-beyaz.webp"
                alt="GAZİ TUR Logo"
                className="logo__img"
                style={{ height: 96 }}
              />
            </Link>
            <p>{t(lang, "footer.description")}</p>
            <div className="footer__social">
              <a href="https://www.facebook.com/gaziturbursa/?locale=tr_TR"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                className="icon-btn icon-btns--wa desktop-only"
                href={contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp: ${contact.whatsapp}`}
                title={`WhatsApp: ${contact.whatsapp}`}
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* 2. Kurumsal */}
          <div>
            <h4>{t(lang, "footer.corporate")}</h4>
            <ul className="footer__links">
              <li>
                <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.home")}
                </Link>
              </li>
              <li>
                <Link to="/hakkimizda" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.about")}
                </Link>
              </li>
              <li>
                <Link to="/cerez-politikasi" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.cookiePolicy")}
                </Link>
              </li>
              <li>
                <Link to="/gizlilik-politikasi" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link to="/kullanim-kosullari" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.termsOfUse")}
                </Link>
              </li>
              <li>
                <Link to="/iletisim" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Hizmetler & Keşfet */}
          <div>
            <h4>{t(lang, "footer.servicesExplore")}</h4>
            <ul className="footer__links">
              <li>
                <Link to="/hizmetlerimiz">
                  <FaAngleRight /> {t(lang, "nav.services")}
                </Link>
              </li>
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`/hizmetlerimiz/${s.slug}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                    <FaAngleRight /> {pickLang(lang, s.title)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/referanslar" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.references")}
                </Link>
              </li>
              <li>
                <Link to="/galeri" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  <FaAngleRight /> {t(lang, "nav.gallery")}
                </Link>
              </li>
            </ul>
            <button className="footer__quote-link" onClick={openQuote}>
              <FaAngleRight /> {t(lang, "buttons.getQuote")}
            </button>
          </div>

          {/* 4. İletişim */}
          <div>
            <h4>{t(lang, "footer.contact")}</h4>
            <ul className="footer__contact">
              <li>
                <FaPhoneAlt />
                <a href={contact.officePhoneHref}>{contact.officePhone}</a>
              </li>
              <li>
                <FaWhatsapp />
                <a href={contact.whatsappHref} target="_blank" rel="noreferrer">
                  {contact.whatsapp}
                </a>
              </li>
              <li>
                <FaEnvelope />
                <span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <br />
                  <a href={`mailto:${contact.email2}`}>{contact.email2}</a>
                </span>
              </li>
              <li>
                <FaMapMarkerAlt />
                <span>
                  {contact.address.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < contact.address.length - 1 && <br />}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>©{new Date().getFullYear()} | Gazi Tur</span>
          <span>{t(lang, "footer.rights")}</span>
          <span className="footer__credit">
            {lang === "en" ? "Web Design: " : "Web Tasarım : "}
            <a
              href="https://webcenter.com.tr"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#10adad" }}
            >
              Web Center
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
