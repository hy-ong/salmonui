// Ewe text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Axawo',
  firstPage: 'Axa gbãtɔ',
  previousPage: 'Axa si do ŋgɔ',
  nextPage: 'Axa si kplɔe ɖo',
  lastPage: 'Axa mamlɛtɔ',
  previousPages: 'Axa siwo do ŋgɔ',
  nextPages: 'Axa siwo kplɔe ɖo',
  pageButton: 'Axa {page}',
  pageLabel: '',
  pagerInfo: 'Axa {page} le {pageCount} me',
  pagerInfoUnknown: 'Axa {page}',
  pagerItems: { one: '(nu ɖeka)', other: '(nu {count})' },
  pageSize: 'Nu nenie le axa ɖesiaɖe dzi',
  allItems: 'Katã',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Mɔ si nèzɔ',
  ellipsis: 'Fia mɔ ƒe akpa siwo woɣla',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'nɔnɔmetatawo ƒe fiafia',
  slide: 'nɔnɔmetata',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} le ${total} me` : `${index} le ${total} me`),
  previous: 'Nɔnɔmetata si do ŋgɔ',
  next: 'Nɔnɔmetata si kplɔe ɖo',
  play: 'Dze nɔnɔmetatawo fiafia le eɖokui si gɔme',
  pause: 'Tɔ te le nɔnɔmetatawo fiafia le eɖokui si ŋu',
  indicators: 'Tia nɔnɔmetata si nàfia',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Nɔnɔmetata ${index}: ${label}` : `Nɔnɔmetata ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Axadzi akpa',
  toggle: 'Fia alo ɣla axadzi akpa',
  collapse: 'Tu axadzi akpa',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Mehiã o',
  invalid: 'Vodada',
  completed: 'Ewu enu',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ʋã axawo ɖe megbe',
  scrollForward: 'Ʋã axawo ɖe ŋgɔ',
  moreTabs: 'Axa bubuwo',
  close: 'Tu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Bubuwo',
  scrollBack: 'Ʋãe ɖe megbe',
  scrollForward: 'Ʋãe ɖe ŋgɔ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ele vavam…',
  loadError: 'Mete ŋu va o',
  retry: 'Gbugbɔ te kpɔ',
  rename: 'Trɔ ŋkɔ: {label}',
  moved: { one: 'Woʋã {label}', other: 'Woʋã nu {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu vevitɔ',
});
