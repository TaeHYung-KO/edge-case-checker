import { useState } from 'react';
import { analyzeScreen } from './lib/analyze';
import InputView from './components/InputView';
import ResultView from './components/ResultView';
import styles from './App.module.css';

export default function App() {
  const [view, setView] = useState('input');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [screenName, setScreenName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async ({ screenName: sn, description: desc }) => {
    setScreenName(sn);
    setDescription(desc);
    setLoading(true);
    try {
      const data = await analyzeScreen({ screenName: sn, description: desc });
      setResult(data);
      setView('result');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setView('input');
  };

  if (loading) {
    return (
      <div className={styles.loadingWrap}>
        <div className={styles.spinner} aria-hidden="true" />
        <p className={styles.loadingText}>점검하는 중…</p>
      </div>
    );
  }

  return (
    <>
      {view === 'input' && (
        <InputView
          defaultScreenName={screenName}
          defaultDescription={description}
          onSubmit={handleSubmit}
        />
      )}
      {view === 'result' && result && (
        <ResultView result={result} onEdit={handleEdit} />
      )}
    </>
  );
}
