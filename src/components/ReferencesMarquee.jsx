import { useLang } from '../context/LanguageContext';
import { pickLang } from '../data/siteData';

/* Kesintisiz akan (marquee) referans şeridi.
   items: { name: {tr,en}, sector, logo } dizisi */
export default function ReferencesMarquee({ items }) {
  const { lang } = useLang();

  if (!items || items.length === 0) return null;

  const renderGroup = (hidden) => (
    <div className="ref-marquee__group" aria-hidden={hidden ? 'true' : undefined}>
      {items.map((r, i) => {
        const name = pickLang(lang, r.name);
        return (
          <article className="ref-card" key={i}>
            <div className="ref-card__logo">
              <img
                src={r.logo}
                alt={name}
                loading="lazy"
                onError={(e) => {
                  const box = e.currentTarget.parentElement;
                  e.currentTarget.remove();
                  box.classList.add('ref-card__logo--fallback');
                  box.textContent = name.charAt(0) || '?';
                }}
              />
            </div>
            <h4>{name}</h4>
            <span>{r.sector}</span>
          </article>
        );
      })}
    </div>
  );

  return (
    <div className="ref-marquee">
      <div
        className="ref-marquee__track"
        style={{ animationDuration: `${Math.max(items.length * 4, 20)}s` }}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
