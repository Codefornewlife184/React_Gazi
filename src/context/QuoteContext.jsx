import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FaTimes, FaPhoneAlt } from 'react-icons/fa';
import QuoteForm from '../components/QuoteForm';
import { contact } from '../data/siteData';

const QuoteContext = createContext(null);

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote, QuoteProvider içinde kullanılmalıdır.');
  return ctx;
}

export function QuoteProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const openQuote = useCallback(() => setIsOpen(true), []);
  const closeQuote = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <QuoteContext.Provider value={{ isOpen, openQuote, closeQuote }}>
      {children}

      {isOpen && (
        <div className="modal-overlay" onMouseDown={closeQuote} role="dialog" aria-modal="true">
          <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
            <div className="modal__head">
              <h3>Akıllı Teklif Formu</h3>
              <p>
                İhtiyacınızı birkaç adımda iletin; size en uygun taşımacılık çözümünü ve ücretsiz
                teklifimizi hazırlayalım.
              </p>
              <button className="modal__close" onClick={closeQuote} aria-label="Kapat">
                <FaTimes />
              </button>
            </div>
            <div className="modal__body">
              <QuoteForm compact onSuccess={() => {}} />
              <div
                style={{
                  marginTop: 22,
                  paddingTop: 20,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  gap: 20,
                  flexWrap: 'wrap',
                  fontSize: '.9rem',
                }}
              >
                <a href={contact.phoneHref} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: 'var(--navy)', fontWeight: 600 }}>
                  <FaPhoneAlt style={{ color: 'var(--blue-500)' }} /> {contact.phone}
                </a>
                <a href={contact.whatsappHref} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: 'var(--navy)', fontWeight: 600 }}>
                  WhatsApp: {contact.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </QuoteContext.Provider>
  );
}
