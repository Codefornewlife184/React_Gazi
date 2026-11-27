/**
 * Bölüm başlığı (eyebrow + başlık + açıklama).
 */
export default function SectionTitle({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`section-title ${center ? 'center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 style={light ? { color: '#fff' } : undefined}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
