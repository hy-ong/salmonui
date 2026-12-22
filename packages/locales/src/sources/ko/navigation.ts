// ko text of the @salmonui/navigation families (see ../ko.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: '페이지 매김',
  firstPage: '첫 페이지',
  previousPage: '이전 페이지',
  nextPage: '다음 페이지',
  lastPage: '마지막 페이지',
  previousPages: '이전 페이지 목록',
  nextPages: '다음 페이지 목록',
  pageButton: '{page}페이지',
  pageLabel: '',
  pagerInfo: '전체 {pageCount}페이지 중 {page}페이지',
  pagerInfoUnknown: '{page}페이지',
  pagerItems: '(총 {count}개)',
  pageSize: '페이지당 항목 수',
  allItems: '전체',
  goToPage: '페이지로 이동',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: '탐색 경로',
  ellipsis: '숨겨진 탐색 경로 표시',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: '캐러셀',
  slide: '슬라이드',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, 전체 ${total}개 중 ${index}번째` : `전체 ${total}개 중 ${index}번째`),
  previous: '이전 슬라이드',
  next: '다음 슬라이드',
  play: '자동 재생 시작',
  pause: '자동 재생 중지',
  indicators: '표시할 슬라이드 선택',
  indicator: (index: number, _total: number, label?: string): string => (label ? `슬라이드 ${index}: ${label}` : `슬라이드 ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '사이드바',
  toggle: '사이드바 펼치기/접기',
  collapse: '사이드바 접기',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: '선택 사항',
  invalid: '오류',
  completed: '완료됨',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: '탭을 뒤로 스크롤',
  scrollForward: '탭을 앞으로 스크롤',
  moreTabs: '탭 더 보기',
  close: '닫기',
  addTab: '탭 추가',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: '더 보기',
  scrollBack: '뒤로 스크롤',
  scrollForward: '앞으로 스크롤',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: '로딩 중…',
  loadError: '불러오지 못했습니다',
  retry: '다시 시도',
  rename: '{label} 이름 변경',
  moved: { '=1': '{label} 이동됨', other: '항목 {count}개 이동됨' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: '기본 메뉴',
});
