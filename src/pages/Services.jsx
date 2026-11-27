import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaQuoteLeft } from "react-icons/fa";
import useDocumentTitle from "../hooks/useDocumentTitle";
import HeroSlider from "../components/HeroSlider";
import Stats from "../components/Stats";
import SecuritySection from "../components/SecuritySection";
import TrustSection from "../components/TrustSection";
import CtaBanner from "../components/CtaBanner";
import ServicesBento from "../components/ServicesBento";
import SectionTitle from "../components/SectionTitle";
import QuoteForm from "../components/QuoteForm";
import { about, pickLang } from "../data/siteData";
import { useLang } from "../context/LanguageContext";
import { t } from "../i18n/translations";
import PageHead from "../components/PageHead";

const TITLES = {
  tr: "Bursa Personel Servisi ve Öğrenci Taşımacılığı",
  en: "Employee Shuttles and Student Transportation in Bursa",
};
const DESCS = {
  tr: "Bursa'da personel servisi ve öğrenci taşımacılığı çözümleri. Hizmet alanı, güzergâh ve servis planlaması için GAZİ TUR'dan bilgi alın.",
  en: "Employee shuttles and student transportation in Bursa. Contact GAZİ TUR to discuss service areas, routes and schedules.",
};

export default function Home() {
  const { lang } = useLang();
  useDocumentTitle(TITLES[lang], DESCS[lang]);

  return (
    <>
      <PageHead
        title={t(lang, "pageTitles.services")}
        crumbs={[{ label: t(lang, "breadcrumb.services") }]}
      />

      {/* Hizmetler - Bento */}
      <section className="section section--small">
        <div className="container ">
          <SectionTitle
            eyebrow={t(lang, "home.servicesEyebrow")}
            title={t(lang, "home.servicesTitle")}
            text={t(lang, "home.servicesText")}
            center
          />
          <ServicesBento />
        </div>
      </section>
      <br />
      <br />
      <br />

      <section className="section section--light">
        <div className="container">
          <CtaBanner
            title={t(lang, "servicesPage.ctaTitle")}
            text={t(lang, "servicesPage.ctaText")}
          />
        </div>
      </section>
    </>
  );
}
