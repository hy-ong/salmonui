// Akan (Twi) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Nkrataafa mu akwantuo',
  firstPage: 'Krataafa a ɛdi kan',
  previousPage: 'Krataafa a atwam',
  nextPage: 'Krataafa a ɛdi hɔ',
  lastPage: 'Krataafa a ɛtwa toɔ',
  previousPages: 'Nkrataafa a atwam',
  nextPages: 'Nkrataafa a ɛdi hɔ',
  pageButton: 'Krataafa {page}',
  pageLabel: '',
  pagerInfo: 'Krataafa {page} wɔ {pageCount} mu',
  pagerInfoUnknown: 'Krataafa {page}',
  pagerItems: { one: '(adeɛ {count})', other: '(nneɛma {count})' },
  pageSize: 'Nneɛma dodoɔ wɔ krataafa biara so',
  allItems: 'Nyinaa',
  goToPage: 'Kɔ krataafa so',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ɛkwan a wofaa soɔ',
  ellipsis: 'Kyerɛ akwan a ahinta no',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'mfonini a ɛtwa ho',
  slide: 'slaid',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} wɔ ${total} mu` : `${index} wɔ ${total} mu`),
  previous: 'Slaid a atwam',
  next: 'Slaid a ɛdi hɔ',
  play: 'Ma slaid no nsesa ne ho',
  pause: 'Gyae slaid no nsesaeɛ',
  indicators: 'Paw slaid a wopɛ sɛ wohwɛ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaid ${index}: ${label}` : `Slaid ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Nkyɛnmu panɛl',
  toggle: 'Kyerɛ anaa fa nkyɛnmu panɛl no sie',
  collapse: 'Bobɔ nkyɛnmu panɛl no',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ɛnyɛ hyɛ',
  invalid: 'Mfomsoɔ',
  completed: 'Awie',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Twe tab no kɔ akyire',
  scrollForward: 'Twe tab no kɔ anim',
  moreTabs: 'Tab foforɔ',
  close: 'To mu',
  addTab: 'Fa tab ka ho',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Foforɔ',
  scrollBack: 'Twe kɔ akyire',
  scrollForward: 'Twe kɔ anim',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ɛreba…',
  loadError: 'Antumi amma',
  retry: 'Sɔ hwɛ bio',
  rename: 'Sesa {label} din',
  moved: { one: 'Wɔde {label} akɔ baabi foforɔ', other: 'Wɔde nneɛma {count} akɔ baabi foforɔ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu titire',
});
