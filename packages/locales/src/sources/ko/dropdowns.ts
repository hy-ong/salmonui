// ko text of the @salmonui/dropdowns families (see ../ko.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: '결과를 찾을 수 없습니다',
  noData: '옵션이 없습니다',
  loading: '로딩 중…',
  loadError: '요청 실패',
  retry: '다시 시도',
  selectAll: '전체 선택',
  deselectAll: '전체 선택 해제',
  clear: '지우기',
  removeValue: (label: string): string => `${label} 제거`,
  selectedCount: (count: number): string => `${count}개 선택됨`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? '결과 없음' : `결과 ${count}개`),
  limitReached: (max: number): string => `최대 선택 개수 ${max}개에 도달했습니다`,
  search: '검색',
  close: '닫기',
  toggle: '옵션 표시',
  selectedValues: '선택한 값',
  create: (text: string): string => `“${text}” 추가`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: '로딩 중…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: '항목이 없습니다',
  noResults: '일치하는 항목이 없습니다',
  loading: '로딩 중…',
  loadError: '항목을 불러올 수 없습니다',
  retry: '다시 시도',
  searchLabel: '검색',
  selectAll: '전체 선택',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: '결과 없음', other: '결과 {count}개' }),
  selectionLimit: '최대 선택 개수 {max}개에 도달했습니다',
  moved: '{label} 항목을 전체 {count}개 중 {position}번째로 이동했습니다',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: '추천 항목',
  noResults: '결과 없음',
  loading: '로딩 중…',
  loadError: '추천 항목을 불러올 수 없습니다',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: '선택 가능',
  targetList: '선택됨',
  moveToTarget: '선택 목록으로 이동',
  moveToSource: '선택 가능 목록으로 이동',
  remove: '{label} 제거',
  selectAll: '전체 선택',
  searchLabel: '검색',
  noData: '항목이 없습니다',
  noResults: '일치하는 항목이 없습니다',
  previousPage: '이전 페이지',
  nextPage: '다음 페이지',
});
