import EdgeCaseRow from './EdgeCaseRow';
import styles from './SeverityGroup.module.css';

const SEV_LABEL = { high: '높음', med: '보통', low: '낮음' };

export default function SeverityGroup({ severity, items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className={styles.group} data-severity={severity}>
      <div className={styles.header}>
        <span className={styles.dot} />
        <span className={styles.label}>심각도 {SEV_LABEL[severity]}</span>
        <span className={`${styles.count} mono`}>{items.length}건</span>
      </div>
      <div className={styles.rows}>
        {items.map(item => (
          <EdgeCaseRow key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
