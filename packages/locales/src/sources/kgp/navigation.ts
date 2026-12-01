// Kaingang text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Página ag',
  firstPage: 'Página pir',
  previousPage: 'Página tĩ mũn kã',
  nextPage: 'Página ũn kã',
  lastPage: 'Página tũg',
  previousPages: 'Página ag tĩ mũn kã',
  nextPages: 'Página ag ũn kã',
  pageButton: 'Página {page}',
  pageLabel: '',
  pagerInfo: 'Página {page} / {pageCount}',
  pagerInfoUnknown: 'Página {page}',
  pagerItems: '(nén {count})',
  pageSize: 'Página kar ki nén',
  allItems: 'Kar',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Caminho',
  ellipsis: 'Caminho kar ve',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'imagem ag',
  slide: 'imagem',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Imagem tĩ mũn kã',
  next: 'Imagem ũn kã',
  play: 'Imagem ag ve: pir pir',
  pause: 'Imagem ag ve: parar',
  indicators: 'Imagem escolher',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Imagem ${index}: ${label}` : `Imagem ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Painel',
  toggle: 'Painel ve ketũmỹr ve tũ',
  collapse: 'Painel recolher',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Sór tũ',
  invalid: 'Há tũ',
  completed: 'Tũg ja',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Aba ag: tĩ mũn kã',
  scrollForward: 'Aba ag: ũn kã',
  moreTabs: 'Aba ag mág',
  close: 'Fechar',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mág',
  scrollBack: 'Tĩ mũn kã',
  scrollForward: 'Ũn kã',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Kãtĩ nĩ…',
  loadError: 'Kãtĩ tũ',
  retry: 'Vãsãn',
  rename: 'Jyjy tag rán: {label}',
  moved: /* @__PURE__ */ Object.freeze({ '=1': 'Mover ja: {label}', other: 'Mover ja: nén {count}' }),
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu',
});
