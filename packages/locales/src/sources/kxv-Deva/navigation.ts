// Kuvi (Devanagari script) text of the @salmonui/navigation families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पेज',
  firstPage: 'प्रथम पेज',
  previousPage: 'पुर्बा पेज',
  nextPage: 'आगामी पेज',
  lastPage: 'सेसा पेज',
  previousPages: 'पुर्बा पेज सबु',
  nextPages: 'आगामी पेज सबु',
  pageButton: 'पेज {page}',
  pageLabel: '',
  pagerInfo: 'पेज {page} / {pageCount}',
  pagerInfoUnknown: 'पेज {page}',
  pagerItems: '({count} जिनिस)',
  pageSize: 'पेज ति जिनिस',
  allItems: 'सबु',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'बाटा चिह्ना',
  ellipsis: 'लुका बाटा चिह्ना देखा किमु',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'स्लाइड प्रदर्सन',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'पुर्बा स्लाइड',
  next: 'आगामी स्लाइड',
  play: 'निजे स्लाइड प्रदर्सन आरंभा किमु',
  pause: 'निजे स्लाइड प्रदर्सन बंद किमु',
  indicators: 'स्लाइड बाछा किमु',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पार्स्वा प्यानेल',
  toggle: 'पार्स्वा प्यानेल खोला आआतेँ बंद किमु',
  collapse: 'पार्स्वा प्यानेल संकुचित किमु',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'इच्छा',
  invalid: 'भुल',
  completed: 'सेसा',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टब पछा स्क्रोल किमु',
  scrollForward: 'टब आगा स्क्रोल किमु',
  moreTabs: 'अधिक टब',
  close: 'बंद किमु',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'अधिक',
  scrollBack: 'पछा स्क्रोल किमु',
  scrollForward: 'आगा स्क्रोल किमु',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड चालु…',
  loadError: 'लोड फेल',
  retry: 'पुनर चेस्टा किमु',
  rename: 'नाम बदल किमु: {label}',
  moved: { '=1': '{label}: घुंचा सेसा', other: 'घुंचा सेसा: {count} जिनिस' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्या',
});
