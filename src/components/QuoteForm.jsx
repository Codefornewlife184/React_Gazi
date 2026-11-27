import { useState, useRef, useEffect } from 'react';
import { FaUser, FaPhoneAlt, FaEnvelope, FaPaperPlane, FaCheckCircle, FaRoute, FaUsers, FaBusAlt } from 'react-icons/fa';
import { quoteForm, contact, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { t } from '../i18n/translations';

/**
 * Akıllı Teklif Formu
 * Hizmet türü, kişi/araç sayısı ve ilçe/güzergah seçilebilir.
 * `variant` = 'modal' | 'page' ile farklı yerleşimlerde kullanılır.
 */
export default function QuoteForm({ onSuccess, compact = false }) {
  const { lang } = useLang();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
    count: '',
    district: '',
    serviceTime: '',
    message: '',
  });
  const [status, setStatus] = useState(null); // null | 'error' | 'success'
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const update = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t(lang, 'form.nameRequired');
    if (!form.phone.trim()) next.phone = t(lang, 'form.phoneRequired');
    if (!form.serviceType) next.serviceType = t(lang, 'form.serviceRequired');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) {
      setStatus('error');
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/mail/send.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus('success');
        setForm({
          name: '',
          phone: '',
          email: '',
          serviceType: '',
          count: '',
          district: '',
          serviceTime: '',
          message: '',
        });
        if (onSuccess) onSuccess();
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setStatus(null), 6000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {status === 'success' && (
        <div className="form-success">
          <FaCheckCircle /> {t(lang, 'form.success')}
        </div>
      )}
      {status === 'error' && (
        <div className="form-error">
          <FaCheckCircle /> {t(lang, 'form.error')}
        </div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="q-name">{t(lang, 'form.name')} *</label>
          <input
            id="q-name"
            type="text"
            placeholder={t(lang, 'form.namePlaceholder')}
            value={form.name}
            onChange={update('name')}
            autoComplete="name"
          />
          {errors.name && <span className="form-note" style={{ color: '#b5312a' }}>{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="q-phone">{t(lang, 'form.phone')} *</label>
          <input
            id="q-phone"
            type="tel"
            placeholder={t(lang, 'form.phonePlaceholder')}
            value={form.phone}
            onChange={update('phone')}
            autoComplete="tel"
          />
          {errors.phone && <span className="form-note" style={{ color: '#b5312a' }}>{errors.phone}</span>}
        </div>

        <div className="field">
          <label htmlFor="q-service">{t(lang, 'form.serviceType')} *</label>
          <select id="q-service" value={form.serviceType} onChange={update('serviceType')}>
            <option value="">{t(lang, 'form.select')}</option>
            {quoteForm.serviceTypes.map((opt) => {
              const label = pickLang(lang, opt);
              return <option key={label} value={label}>{label}</option>;
            })}
          </select>
          {errors.serviceType && <span className="form-note" style={{ color: '#b5312a' }}>{errors.serviceType}</span>}
        </div>

        <div className="field">
          <label htmlFor="q-count">{t(lang, 'form.count')}</label>
          <select id="q-count" value={form.count} onChange={update('count')}>
            <option value="">{t(lang, 'form.select')}</option>
            {quoteForm.counts.map((opt) => {
              const label = pickLang(lang, opt);
              return <option key={label} value={label}>{label}</option>;
            })}
          </select>
        </div>

        <div className="field">
          <label htmlFor="q-district">{t(lang, 'form.district')}</label>
          <select id="q-district" value={form.district} onChange={update('district')}>
            <option value="">{t(lang, 'form.select')}</option>
            {quoteForm.districts.map((opt) => {
              const label = pickLang(lang, opt);
              return <option key={label} value={label}>{label}</option>;
            })}
          </select>
        </div>

        <div className="field">
          <label htmlFor="q-service-time">{t(lang, 'form.serviceTime')}</label>
          <input
            id="q-service-time"
            type="text"
            placeholder={t(lang, 'form.serviceTimePlaceholder')}
            value={form.serviceTime}
            onChange={update('serviceTime')}
            maxLength={80}
          />
        </div>

        <div className="field full">
          <label htmlFor="q-email">{t(lang, 'form.email')}</label>
          <input
            id="q-email"
            type="email"
            placeholder={t(lang, 'form.emailPlaceholder')}
            value={form.email}
            onChange={update('email')}
            autoComplete="email"
          />
        </div>

        {!compact && (
          <div className="field full">
            <label htmlFor="q-message">{t(lang, 'form.message')}</label>
            <textarea
              id="q-message"
              placeholder={t(lang, 'form.messagePlaceholder')}
              value={form.message}
              onChange={update('message')}
            />
          </div>
        )}
      </div>

      <div style={{ marginTop: 26 }}>
        <button type="submit" className="btn btn--primary" disabled={submitting} style={{ width: '100%', justifyContent: 'center', opacity: submitting ? 0.7 : 1, cursor: submitting ? 'wait' : 'pointer' }}>
          {submitting ? 'Gönderiliyor...' : (<><FaPaperPlane /> {t(lang, 'form.submit')}</>)}
        </button>
      </div>

      <div className="form-note" style={{ marginTop: 16, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <span>
          {t(lang, 'form.orCall')}{' '}
          <a href={contact.phoneHref} style={{ color: 'var(--blue-500)', fontWeight: 600 }}>
            {contact.phone}
          </a>
        </span>
        <span><FaRoute style={{ color: 'var(--blue-500)' }} /> {t(lang, 'form.routeOpt')}</span>
        <span><FaUsers style={{ color: 'var(--blue-500)' }} /> {t(lang, 'form.flexCapacity')}</span>
        <span><FaBusAlt style={{ color: 'var(--blue-500)' }} /> {t(lang, 'form.modernFleet')}</span>
      </div>
    </form>
  );
}
