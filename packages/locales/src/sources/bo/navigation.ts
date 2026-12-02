// Standard Tibetan text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ཤོག་ངོས་བགོ་བ',
  firstPage: 'ཤོག་ངོས་དང་པོ',
  previousPage: 'ཤོག་ངོས་སྔ་མ',
  nextPage: 'ཤོག་ངོས་རྗེས་མ',
  lastPage: 'ཤོག་ངོས་མཇུག་མ',
  previousPages: 'ཤོག་ངོས་སྔ་མ་ཚོ',
  nextPages: 'ཤོག་ངོས་རྗེས་མ་ཚོ',
  pageButton: 'ཤོག་ངོས་{page}',
  pageLabel: '',
  pagerInfo: 'ཤོག་ངོས་{page} / {pageCount}',
  pagerInfoUnknown: 'ཤོག་ངོས་{page}',
  pagerItems: { other: '(རྣམ་གྲངས་{count})' },
  pageSize: 'ཤོག་ངོས་རེའི་རྣམ་གྲངས',
  allItems: 'ཚང་མ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'བགྲོད་ལམ',
  ellipsis: 'བགྲོད་ལམ་གྱི་སྦས་པའི་ཆ་ཤས་སྟོན',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'བརྙན་ངོས་རིམ་སྟོན',
  slide: 'བརྙན་ངོས',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}། ${index} / ${total}` : `${index} / ${total}`),
  previous: 'བརྙན་ངོས་སྔ་མ',
  next: 'བརྙན་ངོས་རྗེས་མ',
  play: 'བརྙན་ངོས་རང་འགུལ་སྟོན་འགོ་འཛུགས',
  pause: 'བརྙན་ངོས་རང་འགུལ་སྟོན་མཚམས་འཇོག',
  indicators: 'སྟོན་རྒྱུའི་བརྙན་ངོས་འདེམས',
  indicator: (index: number, _total: number, label?: string): string => (label ? `བརྙན་ངོས་${index}: ${label}` : `བརྙན་ངོས་${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ཟུར་ངོས',
  toggle: 'ཟུར་ངོས་སྟོན་པའམ་སྦས་པ',
  collapse: 'ཟུར་ངོས་བསྡུ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'འདེམས་རུང',
  invalid: 'ནོར་འཁྲུལ',
  completed: 'ལེགས་གྲུབ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ཤོག་བྱང་རྒྱབ་ཕྱོགས་སུ་འགྲིལ',
  scrollForward: 'ཤོག་བྱང་མདུན་ཕྱོགས་སུ་འགྲིལ',
  moreTabs: 'ཤོག་བྱང་གཞན་དག',
  close: 'ཁ་རྒྱག',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'གཞན་དག',
  scrollBack: 'རྒྱབ་ཕྱོགས་སུ་འགྲིལ',
  scrollForward: 'མདུན་ཕྱོགས་སུ་འགྲིལ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ཕབ་ལེན་བྱེད་བཞིན་པ…',
  loadError: 'ཕབ་ལེན་བྱེད་མ་ཐུབ',
  retry: 'ཡང་བསྐྱར་ཚོད་ལྟ',
  rename: 'མིང་བསྒྱུར: {label}',
  moved: { '=1': 'སྤོས་ཟིན: {label}', other: 'རྣམ་གྲངས་{count} སྤོས་ཟིན' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'འདེམས་ཐོ་གཙོ་བོ',
});
