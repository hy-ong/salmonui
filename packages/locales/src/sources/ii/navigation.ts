// Nuosu (Liangshan Yi) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ꑷꂷ',
  firstPage: 'ꄂꑳꑷ',
  previousPage: 'ꂴꆽꑷ',
  nextPage: 'ꊂꆈꑷ',
  lastPage: 'ꊤꉻꑷ',
  previousPages: 'ꂴꆽꑷꀉꑌ',
  nextPages: 'ꊂꆈꑷꀉꑌ',
  pageButton: 'ꑷ {page}',
  pageLabel: '',
  pagerInfo: '{page} / {pageCount} ꑷ',
  pagerInfoUnknown: 'ꑷ {page}',
  pagerItems: '（{count} ꑣ）',
  pageSize: 'ꂳꑷꑣꎼ',
  allItems: 'ꐮꐊ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ꄏꉳ',
  ellipsis: 'ꂁꐥꄏꉳꑣꏂ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ꇐꀧ',
  slide: 'ꑷ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}，${index} / ${total}` : `${index} / ${total}`),
  previous: 'ꂴꆽꑷ',
  next: 'ꊂꆈꑷ',
  play: 'ꊪꄏꇐꀧꈁꏂ',
  pause: 'ꊪꄏꇐꀧꆏꄉ',
  indicators: 'ꑣꏂꑷꌋ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ꑷ ${index}：${label}` : `ꑷ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ꋂꇁ',
  toggle: 'ꋂꇁꐂꉷ',
  collapse: 'ꋂꇁꍓꄅ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ꈌꑦ',
  invalid: 'ꆹꑽ',
  completed: 'ꃬꍯ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ꀜꐂꂴꆽꇴꄏ',
  scrollForward: 'ꀜꐂꊂꆈꇴꄏ',
  moreTabs: 'ꀜꐂꀉꑌ',
  close: 'ꇴꀘ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ꀉꑌ',
  scrollBack: 'ꂴꆽꇴꄏ',
  scrollForward: 'ꊂꆈꇴꄏ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ꊐꐥ…',
  loadError: 'ꊐꏂꀪ',
  retry: 'ꊖꃅ',
  rename: '{label} ꂓꄺꀱ',
  moved: { '=1': '{label} ꄌꃬꍯ', other: '{count} ꑣꄌꃬꍯ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ꍗꊸꄉ',
});
