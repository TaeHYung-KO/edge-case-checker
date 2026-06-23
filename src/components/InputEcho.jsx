import styles from './InputEcho.module.css';

export default function InputEcho({ screenName, inputDesc, onEdit }) {
  return (
    <div className={styles.echo}>
      <div className={styles.content}>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>화면명</span>
          <span className={styles.fieldValue}>{screenName}</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>설명</span>
          <span className={styles.fieldValue}>{inputDesc}</span>
        </div>
      </div>
      <div className={styles.editWrap}>
        <button className={styles.editBtn} onClick={onEdit}>
          입력 수정
        </button>
      </div>
    </div>
  );
}
