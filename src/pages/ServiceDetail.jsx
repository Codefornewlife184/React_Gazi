import { useParams, Navigate, Link } from 'react-router-dom';
import { FaCheckCircle, FaAngleRight, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageHead from '../components/PageHead';
import CtaBanner from '../components/CtaBanner';
import ReferencesMarquee from '../components/ReferencesMarquee';
import { services, contact, getReferences, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { lang } = useLang();
  const service = services.find((s) => s.slug === slug);

  const title = service
    ? pickLang(lang, service.seoTitle || service.title)
    : t(lang, 'pageTitles.notFound');
  const desc = service ? pickLang(lang, service.short) : undefined;
  useDocumentTitle(title, desc);

  if (!service) return <Navigate to="/hizmetlerimiz" replace />;

  const other = services.find((s) => s.slug !== slug);

  // Sayfaya göre referans logoları: öğrenci taşımacılığı → ogrenci, aksi halde personel
  const refType = slug === 'ogrenci-tasimaciligi' ? 'ogrenci' : 'personel';
  const refItems = getReferences(refType);

  return (
    <>
      <PageHead
        title={title}
        crumbs={[
          { label: t(lang, 'breadcrumb.services'), to: '/hizmetlerimiz' },
          { label: title },
        ]}
      />

      <section className="section">
        <div className="container">
          {/* Satır 1: Resim (col 6) + Yazı (col 6) */}
          <div className="detail-top">
            <div className="detail-media reveal">
              <div className="detail-hero">
                <img src={service.image} alt={pickLang(lang, service.title)} />
              </div>
            </div>

            <div className="detail-text reveal">
              <h2>{pickLang(lang, service.title)}</h2>
              <p>{pickLang(lang, service.intro)}</p>

              <h3>{t(lang, 'serviceDetail.features')}</h3>
              <ul className="detail-list">
                {service.features.map((f, i) => (
                  <li key={i}><FaCheckCircle /> {pickLang(lang, f)}</li>
                ))}
              </ul>

              <h3>{t(lang, 'serviceDetail.usage')}</h3>
              <ul className="detail-list">
                {service.usage.map((u, i) => (
                  <li key={i}><FaCheckCircle /> {pickLang(lang, u)}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Satır 2: 3 kart yan yana (col 4 x 3) */}
          <div className="detail-cards">
            <div className="sidebar-card reveal">
              <h4>{t(lang, 'serviceDetail.services')}</h4>
              <ul className="sidebar-nav">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/hizmetlerimiz/${s.slug}`}
                      className={s.slug === slug ? 'active' : ''}
                    >
                      {pickLang(lang, s.title)} <FaAngleRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-card sidebar-cta reveal">
              <h4>{t(lang, 'serviceDetail.contact')}</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, }}>
                <a className="btn btn--primarys btn--block" href={contact.phoneHref}>
                  <FaPhoneAlt /> {contact.phone}
                </a>
                <a
                  className="btn btn--block btn--primarys"
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp /> {contact.whatsapp}
                </a>
              </div>
            </div>
          </div>

          {/* Referanslar (iletişim bilgilerinin altında) */}
          <div className="reveal" style={{ marginTop: 40 }}>
            <div className="ref-section-head">
              <h3>{t(lang, 'referencesPage.title')}</h3>
            </div>
            <ReferencesMarquee items={refItems} />
          </div>

          {/* Satır 3: CTA tam genişlik (col 12) */}
          <div className="reveal" style={{ marginTop: 34 }}>
            <CtaBanner
              title={`${pickLang(lang, service.title)} ${t(lang, 'serviceDetail.ctaTitle')}`}
              text={t(lang, 'serviceDetail.ctaText')}
              buttonLabel={t(lang, 'form.submit')}
            />
          </div>
        </div>
      </section>
    </>
  );
}
