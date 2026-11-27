import { useState, useEffect, useRef } from 'react';
import { FaAward, FaBusAlt, FaHandshake, FaSatelliteDish } from 'react-icons/fa';
import { stats, pickLang } from '../data/siteData';
import { useLang } from '../context/LanguageContext';

const ICONS = {
  experience: <FaAward />,
  fleet: <FaBusAlt />,
  partner: <FaHandshake />,
  gps: <FaSatelliteDish />,
};

// "35+" gibi değerleri {num: 35, suffix: "+"} olarak parse et.
// Sayısal olmayan veya + dışında sonekli değerler (7/24) için num: null döner, olduğu gibi gösterilir.
function parseValue(value) {
  const str = String(value);
  const match = str.match(/^(\d+)(\+?)$/);
  if (!match) return { num: null, suffix: '', raw: str };
  return { num: parseInt(match[1], 10), suffix: match[2], raw: str };
}

function Counter({ value }) {
  const { num, suffix, raw } = parseValue(value);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (num === null) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [num, started]);

  useEffect(() => {
    if (!started || num === null) return;

    const duration = 1800;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * num);
      setDisplay(current);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplay(num);
      }
    };
    requestAnimationFrame(tick);
  }, [started, num]);

  if (num === null) {
    return <span>{raw}</span>;
  }

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Stats({ style }) {
  const { lang } = useLang();
  return (
    <section className="stats " style={style}>
      <div className="container">
        <div className="stats__grid">
          {stats.map((s) => (
            <div className="stat reveal" key={s.label.tr || s.label}>
              <div className="stat__icon">{ICONS[s.icon]}</div>
              <div className="stat__value"><Counter value={s.value} /></div>
              <div className="stat__label">{pickLang(lang, s.label)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
