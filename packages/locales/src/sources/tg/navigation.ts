// Tajik (Cyrillic) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Саҳифабандӣ',
  firstPage: 'Саҳифаи аввал',
  previousPage: 'Саҳифаи қаблӣ',
  nextPage: 'Саҳифаи навбатӣ',
  lastPage: 'Саҳифаи охир',
  previousPages: 'Саҳифаҳои қаблӣ',
  nextPages: 'Саҳифаҳои навбатӣ',
  pageButton: 'Саҳифаи {page}',
  pageLabel: '',
  pagerInfo: '{page} аз {pageCount} саҳифа',
  pagerInfoUnknown: 'Саҳифаи {page}',
  pagerItems: '({count} унсур)',
  pageSize: 'Унсурҳо дар як саҳифа',
  allItems: 'Ҳама',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Пайраҳа',
  ellipsis: 'Нишон додани қисматҳои пинҳони пайраҳа',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусел',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} аз ${total}` : `${index} аз ${total}`),
  previous: 'Слайди қаблӣ',
  next: 'Слайди навбатӣ',
  play: 'Оғози намоиши худкори слайдҳо',
  pause: 'Қатъи намоиши худкори слайдҳо',
  indicators: 'Интихоби слайд барои намоиш',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайди ${index}: ${label}` : `Слайди ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Панели паҳлуӣ',
  toggle: 'Нишон додан ё пинҳон кардани панели паҳлуӣ',
  collapse: 'Печондани панели паҳлуӣ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ихтиёрӣ',
  invalid: 'Хато',
  completed: 'Анҷом ёфт',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Варақаҳоро ба ақиб ҳаракат додан',
  scrollForward: 'Варақаҳоро ба пеш ҳаракат додан',
  moreTabs: 'Варақаҳои дигар',
  close: 'Пӯшидан',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Бештар',
  scrollBack: 'Ба ақиб ҳаракат додан',
  scrollForward: 'Ба пеш ҳаракат додан',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Боргирӣ…',
  loadError: 'Боргирӣ ноком шуд',
  retry: 'Аз нав кӯшиш кардан',
  rename: 'Иваз кардани ном: {label}',
  moved: 'Кӯчонида шуд: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Асосӣ',
});
