import { useState } from 'react';
import InputEcho from './InputEcho';
import CoverageMeter from './CoverageMeter';
import FilterBar from './FilterBar';
import SeverityGroup from './SeverityGroup';
import styles from './ResultView.module.css';

export default function ResultView({ result, onEdit }) {
  const [filterSev, setFilterSev] = useState('');
  const [filterCat, setFilterCat] = useState('');

  const { screenName, inputDesc, edgeCases } = result;

  const filtered = edgeCases.filter(ec => {
    const sevMatch = !filterSev || ec.severity === filterSev;
    const catMatch = !filterCat || ec.category === filterCat;
    return sevMatch && catMatch;
  });

  const highItems = filtered.filter(e => e.severity === 'high');
  const medItems = filtered.filter(e => e.severity === 'med');
  const lowItems = filtered.filter(e => e.severity === 'low');

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <h1 className={styles.title}>{screenName}</h1>
        <InputEcho
          screenName={screenName}
          inputDesc={inputDesc}
          onEdit={onEdit}
        />
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>커버리지</span>
        </div>
        <CoverageMeter edgeCases={edgeCases} />
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>
            발견 항목 <span className={styles.totalCount}>{edgeCases.length}건</span>
          </span>
          <FilterBar
            severity={filterSev}
            category={filterCat}
            onSeverity={setFilterSev}
            onCategory={setFilterCat}
          />
        </div>

        {filtered.length === 0 ? (
          <div className={styles.empty}>선택한 조건에 해당하는 항목이 없어요.</div>
        ) : (
          <>
            <SeverityGroup severity="high" items={highItems} />
            <SeverityGroup severity="med" items={medItems} />
            <SeverityGroup severity="low" items={lowItems} />
          </>
        )}
      </div>
    </div>
  );
}
