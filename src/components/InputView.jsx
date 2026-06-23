import { useState } from 'react';
import styles from './InputView.module.css';

export default function InputView({ defaultScreenName, defaultDescription, onSubmit }) {
  const [screenName, setScreenName] = useState(defaultScreenName || '');
  const [description, setDescription] = useState(defaultDescription || '');
  const [inputMode, setInputMode] = useState('direct');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!screenName.trim()) return;
    onSubmit({ screenName: screenName.trim(), description: description.trim() });
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <h1 className={styles.title}>엣지케이스 체커</h1>
        <p className={styles.subtitle}>화면 설명을 입력하면 누락된 엣지케이스를 점검해 드려요.</p>
      </div>

      <div className={styles.card}>
        <div className={styles.modeToggle}>
          <button
            className={`${styles.modeBtn} ${inputMode === 'direct' ? styles.active : ''}`}
            onClick={() => setInputMode('direct')}
            type="button"
          >
            직접 입력
          </button>
          <button
            className={`${styles.modeBtn} ${styles.disabled}`}
            disabled
            type="button"
            title="준비 중"
          >
            불러오기 <span className={styles.badge}>준비 중</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="screenName">화면명</label>
            <input
              id="screenName"
              className={styles.input}
              type="text"
              placeholder="예: 증권 매수 화면"
              value={screenName}
              onChange={e => setScreenName(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="description">화면 설명</label>
            <textarea
              id="description"
              className={styles.textarea}
              placeholder="예: 주식 종목을 검색해 수량과 가격을 입력하고 예수금으로 매수하는 화면. 시장가·지정가 주문 방식 지원."
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className={styles.v2Box}>
            <span className={styles.v2Label}>설계서(.pptx) 업로드로 점검</span>
            <span className={styles.v2Badge}>준비 중</span>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.submitBtn}
              type="submit"
              disabled={!screenName.trim()}
            >
              점검하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
