import { useState } from 'react';
import styles from './EdgeCaseRow.module.css';

export default function EdgeCaseRow({ item }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.suggestedCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  };

  return (
    <div className={styles.row}>
      <div className={styles.left}>
        <span className={`${styles.chip} mono`} data-category={item.category}>
          {item.category}
        </span>
        <span className={styles.desc}>{item.desc}</span>
      </div>
      <div className={styles.right}>
        {item.decision ? (
          <span className={styles.decisionLabel}>결정 필요</span>
        ) : (
          <>
            <span className={styles.copy}>{item.suggestedCopy}</span>
            <button className={styles.copyBtn} onClick={handleCopy} aria-label="카피 복사">
              {copied ? '복사됨' : '복사'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
