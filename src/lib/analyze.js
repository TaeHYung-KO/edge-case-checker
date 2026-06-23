import { SCENARIOS, DEFAULT_SCENARIO } from './scenarios';

// ★ 후속 교체 지점: 이 함수 시그니처를 유지한 채 내부만 API 호출로 바꾼다.
export async function analyzeScreen({ screenName, description }) {
  const text = `${screenName} ${description}`;
  const matched = SCENARIOS.find(s => s.keywords.some(k => text.includes(k)));
  const scn = matched || DEFAULT_SCENARIO;

  await new Promise(r => setTimeout(r, 480));

  return {
    screenName: screenName || '제목 없는 화면',
    inputDesc: description || '(설명 없음)',
    edgeCases: scn.edgeCases,
  };
}
