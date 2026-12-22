// Gujarati text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'પેજ નૅવિગેશન',
  firstPage: 'પહેલું પેજ',
  previousPage: 'પાછલું પેજ',
  nextPage: 'આગલું પેજ',
  lastPage: 'છેલ્લું પેજ',
  previousPages: 'પાછલાં પેજ',
  nextPages: 'આગલાં પેજ',
  pageButton: 'પેજ {page}',
  pageLabel: '',
  pagerInfo: '{pageCount}માંથી પેજ {page}',
  pagerInfoUnknown: 'પેજ {page}',
  pagerItems: '({count} આઇટમ)',
  pageSize: 'પેજ દીઠ આઇટમ',
  allItems: 'બધી',
  goToPage: 'પેજ પર જાઓ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'બ્રેડક્રમ્બ',
  ellipsis: 'છુપાયેલા બ્રેડક્રમ્બ બતાવો',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'કૅરોસલ',
  slide: 'સ્લાઇડ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total}માંથી ${index}` : `${total}માંથી ${index}`),
  previous: 'પાછલી સ્લાઇડ',
  next: 'આગલી સ્લાઇડ',
  play: 'આપમેળે ચાલતો સ્લાઇડ શો શરૂ કરો',
  pause: 'આપમેળે ચાલતો સ્લાઇડ શો બંધ કરો',
  indicators: 'બતાવવાની સ્લાઇડ પસંદ કરો',
  indicator: (index: number, _total: number, label?: string): string => (label ? `સ્લાઇડ ${index}: ${label}` : `સ્લાઇડ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'સાઇડબાર',
  toggle: 'સાઇડબાર બતાવો અથવા છુપાવો',
  collapse: 'સાઇડબાર સંકુચિત કરો',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'વૈકલ્પિક',
  invalid: 'ભૂલ',
  completed: 'પૂર્ણ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ટૅબ પાછળ સ્ક્રોલ કરો',
  scrollForward: 'ટૅબ આગળ સ્ક્રોલ કરો',
  moreTabs: 'વધુ ટૅબ',
  close: 'બંધ કરો',
  addTab: 'ટૅબ ઉમેરો',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'વધુ',
  scrollBack: 'પાછળ સ્ક્રોલ કરો',
  scrollForward: 'આગળ સ્ક્રોલ કરો',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'લોડ થઈ રહ્યું છે…',
  loadError: 'લોડ કરી શકાયું નથી',
  retry: 'ફરી પ્રયાસ કરો',
  rename: 'નામ બદલો: {label}',
  moved: { '=1': 'ખસેડ્યું: {label}', one: '{count} આઇટમ ખસેડી', other: '{count} આઇટમ ખસેડી' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'મુખ્ય',
});
