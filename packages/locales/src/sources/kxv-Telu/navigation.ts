// Kuvi (Telugu script) text of the @salmonui/navigation families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'పెజ్',
  firstPage: 'ప్రథమ్ పెజ్',
  previousPage: 'పుర్బ పెజ్',
  nextPage: 'ఆగామీ పెజ్',
  lastPage: 'సెస పెజ్',
  previousPages: 'పుర్బ పెజ్ సబు',
  nextPages: 'ఆగామీ పెజ్ సబు',
  pageButton: 'పెజ్ {page}',
  pageLabel: '',
  pagerInfo: 'పెజ్ {page} / {pageCount}',
  pagerInfoUnknown: 'పెజ్ {page}',
  pagerItems: '({count} జినిస్)',
  pageSize: 'పెజ్ తి జినిస్',
  allItems: 'సబు',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'బాట చిహ్న',
  ellipsis: 'లుకా బాట చిహ్న దెఖా కిము',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'స్లాఇడ్ ప్రదర్సన్',
  slide: 'స్లాఇడ్',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'పుర్బ స్లాఇడ్',
  next: 'ఆగామీ స్లాఇడ్',
  play: 'నిజే స్లాఇడ్ ప్రదర్సన్ ఆరంభ కిము',
  pause: 'నిజే స్లాఇడ్ ప్రదర్సన్ బంద్ కిము',
  indicators: 'స్లాఇడ్ బాఛా కిము',
  indicator: (index: number, _total: number, label?: string): string => (label ? `స్లాఇడ్ ${index}: ${label}` : `స్లాఇడ్ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'పార్స్వ ప్యానెల్',
  toggle: 'పార్స్వ ప్యానెల్ ఖొలా ఆద్తెఁ బంద్ కిము',
  collapse: 'పార్స్వ ప్యానెల్ సంకుచిత్ కిము',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ఇచ్ఛా',
  invalid: 'భుల్',
  completed: 'సెస',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'టబ్ పఛ స్క్రోల్ కిము',
  scrollForward: 'టబ్ ఆగ స్క్రోల్ కిము',
  moreTabs: 'అధిక్ టబ్',
  close: 'బంద్ కిము',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'అధిక్',
  scrollBack: 'పఛ స్క్రోల్ కిము',
  scrollForward: 'ఆగ స్క్రోల్ కిము',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'లోడ్ చాలు…',
  loadError: 'లోడ్ ఫెల్',
  retry: 'పునర్ చెస్టా కిము',
  rename: 'నామ్ బదల్ కిము: {label}',
  moved: { '=1': '{label}: ఘుంచా సెస', other: 'ఘుంచా సెస: {count} జినిస్' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ముఖ్య',
});
