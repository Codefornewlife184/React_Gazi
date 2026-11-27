import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PageHead from '../components/PageHead';
import SectionTitle from '../components/SectionTitle';
import QuoteForm from '../components/QuoteForm';
import { contact, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

const TITLES = {
  tr: 'Bursa Personel Servisi ve Öğrenci Taşımacılığı İletişim',
  en: 'Contact GAZİ TUR for Transportation in Bursa',
};
const DESCS = {
  tr: "Bursa'da personel servisi ve öğrenci taşımacılığı için GAZİ TUR'a ulaşın. Sabit hat, cep telefonu, WhatsApp, e-posta ve Osmangazi adresi.",
  en: 'Contact GAZİ TUR for employee shuttles and student transportation in Bursa. Find our landline, mobile, WhatsApp, email and Osmangazi address.',
};

export default function Contact() {
  const { lang } = useLang();
  useDocumentTitle(TITLES[lang], DESCS[lang]);

  return (
    <>
      <PageHead title={t(lang, 'pageTitles.contact')} crumbs={[{ label: t(lang, 'breadcrumb.contact') }]} />

      <section className="section section--small">
        <div className="container">
          <SectionTitle
            eyebrow={t(lang, 'contactPage.eyebrow')}
            title={t(lang, 'contactPage.title')}
            text={t(lang, 'contactPage.text')}
            center
          />

          <div className="contact-grid">
            <div className="contact-cards reveal">
              <div className="contact-card">
                <div className="contact-card__icon"><FaPhoneAlt /></div>
                <div>
                  <h4>{t(lang, 'contactCards.phone')}</h4>
                  <small>{t(lang, 'contactCards.officePhone')}</small>
                  <a href={contact.officePhoneHref}>{contact.officePhone}</a>
                  <small>{t(lang, 'contactCards.mobilePhone')}</small>
                  <a href={contact.phoneHref}>{contact.phone}</a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon"><FaPhoneAlt /></div>
                <div>
                  <h4>{t(lang, 'contactCards.whatsapp')}</h4>
                  <a href={contact.whatsappHref} target="_blank" rel="noreferrer">
                    {contact.whatsapp}
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon"><FaEnvelope /></div>
                <div>
                  <h4>{t(lang, 'contactCards.email')}</h4>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <a href={`mailto:${contact.email2}`}>{contact.email2}</a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon"><FaMapMarkerAlt /></div>
                <div>
                  <h4>{t(lang, 'contactCards.location')}</h4>
                  <p>
                    {contact.address.map((line, i) => (
                      <span key={i}>{line}{i < contact.address.length - 1 && <br />}</span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon"><FaClock /></div>
                <div>
                  <h4>{t(lang, 'contactCards.workingHours')}</h4>
                  <p>{pickLang(lang, contact.workingHours)}</p>
                  <p style={{ marginBottom: 0 }}>{t(lang, 'contactCards.serviceTracking')}</p>
                </div>
              </div>
            </div>

            <div className="form-card reveal">
              <h3 style={{ marginBottom: 8 }}>{t(lang, 'contactPage.formTitle')}</h3>
              <p style={{ fontSize: '.9rem', marginBottom: 22 }}>
                {t(lang, 'contactPage.formText')}
              </p>
              <QuoteForm />
            </div>
          </div>

          <div className="map-wrap reveal">
            <iframe
              title="GAZİ TUR Konum"
              src={contact.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
