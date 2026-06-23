import { useEffect, useState } from 'react';
import styles from './CoverageMeter.module.css';

const METER_CATEGORIES = ['empty', 'loading', 'error', 'permission', 'exception', 'policy'];

function getTopSeverity(cases) {
  if (cases.some(c => c.severity === 'high')) return 'high';
  if (cases.some(c => c.severity === 'med')) return 'med';
  if (cases.length > 0) return 'low';
  return null;
}

export default function CoverageMeter({ edgeCases }) {
  const [lit, setLit] = useState([]);

  useEffect(() => {
    setLit([]);
    const timer = setTimeout(() => {
      METER_CATEGORIES.forEach((cat, i) => {
        setTimeout(() => setLit(prev => [...prev, cat]), i * 80);
      });
    }, 100);
    return () => clearTimeout(timer);
  }, [edgeCases]);

  const catMap = {};
  METER_CATEGORIES.forEach(cat => {
    const cases = edgeCases.filter(c =>
      cat === 'loading' ? (c.category === 'loading' || c.category === 'state') : c.category === cat
    );
    catMap[cat] = { count: cases.length, topSev: getTopSeverity(cases) };
  });

  return (
    <div className={styles.meter} role="list" aria-label="카테고리별 커버리지">
      {METER_CATEGORIES.map(cat => {
        const { count, topSev } = catMap[cat];
        const isLit = lit.includes(cat);
        return (
          <div
            key={cat}
            className={`${styles.cell} ${isLit ? styles.lit : ''}`}
            data-sev={topSev}
            role="listitem"
          >
            <span className={`${styles.catLabel} mono`}>{cat}</span>
            <span className={`${styles.count} mono`}>{count}</span>
          </div>
        );
      })}
    </div>
  );
}
