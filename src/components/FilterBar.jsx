import styles from './FilterBar.module.css';

const SEVERITIES = [
  { value: '', label: '전체 심각도' },
  { value: 'high', label: '높음' },
  { value: 'med', label: '보통' },
  { value: 'low', label: '낮음' },
];

const CATEGORIES = [
  { value: '', label: '전체 카테고리' },
  { value: 'empty', label: 'empty' },
  { value: 'loading', label: 'loading' },
  { value: 'error', label: 'error' },
  { value: 'permission', label: 'permission' },
  { value: 'exception', label: 'exception' },
  { value: 'policy', label: 'policy' },
  { value: 'state', label: 'state' },
];

export default function FilterBar({ severity, category, onSeverity, onCategory }) {
  return (
    <div className={styles.bar}>
      <select
        className={styles.select}
        value={severity}
        onChange={e => onSeverity(e.target.value)}
        aria-label="심각도 필터"
      >
        {SEVERITIES.map(s => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
      <select
        className={`${styles.select} mono`}
        value={category}
        onChange={e => onCategory(e.target.value)}
        aria-label="카테고리 필터"
      >
        {CATEGORIES.map(c => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>
    </div>
  );
}
