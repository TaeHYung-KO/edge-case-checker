export const CATEGORIES = ['empty', 'loading', 'error', 'permission', 'exception', 'policy', 'state'];
export const SEVERITIES = ['high', 'med', 'low'];

// analyzeScreen() 반환 형태:
// {
//   screenName: string,
//   inputDesc: string,
//   edgeCases: [
//     { id:'EC-01', category:'policy', severity:'high',
//       desc:string, suggestedCopy:string, decision:boolean }
//   ]
// }
// decision=true → policy류 "결정 필요" (카피 없음). false → suggestedCopy 노출.
