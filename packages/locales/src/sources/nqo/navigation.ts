// N'Ko (Manding) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ߢߍ ߟߎ ߕߊ߯ߡߊߟߌ',
  firstPage: 'ߢߍ ߝߟߐ',
  previousPage: 'ߢߍ ߕߡߍߣߋ߲',
  nextPage: 'ߢߍ ߣߕߊ',
  lastPage: 'ߢߍ ߟߊߓߊ߲',
  previousPages: 'ߢߍ ߕߡߍߣߋ߲ ߟߎ',
  nextPages: 'ߢߍ ߣߕߊ ߟߎ',
  pageButton: 'ߢߍ {page}',
  pageLabel: '',
  pagerInfo: '{page} ߞߊ ߓߐ ߢߍ {pageCount} ߟߊ',
  pagerInfoUnknown: 'ߢߍ {page}',
  pagerItems: '(ߝߍ߲ ߟߎ: {count})',
  pageSize: 'ߝߍ߲ ߟߎ ߢߍ ߞߋߟߋ߲ ߞߊ߲',
  allItems: 'ߓߍ߯',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ߕߊ߯ߛߌߙߊ ߦߌߙߊߟߌ',
  ellipsis: 'ߕߊ߯ߛߌߙߊ ߦߙߐ ߘߜߏߟߋ߲ ߟߎ ߦߌߙߊ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ߖߊߢߍ ߡߣߎߡߣߎߟߊ߲',
  slide: 'ߖߊߢߍ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}߸ ${index} ߞߊ ߓߐ ${total} ߟߊ` : `${index} ߞߊ ߓߐ ${total} ߟߊ`),
  previous: 'ߖߊߢߍ ߕߡߍߣߋ߲',
  next: 'ߖߊߢߍ ߣߕߊ',
  play: 'ߖߊߢߍ ߦߌߙߊߟߌ ߦߙߍߡߊ ߘߊߡߌߣߍ',
  pause: 'ߖߊߢߍ ߦߌߙߊߟߌ ߦߙߍߡߊ ߟߊߖߐ',
  indicators: 'ߖߊߢߍ ߡߌ߲ ߞߊ ߞߊ߲ ߞߊ ߦߌߙߊ߸ ߏ ߛߎߜߊ߲ߘߌ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ߖߊߢߍ ${index}: ${label}` : `ߖߊߢߍ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ߞߙߍߝߍ ߦߙߐ',
  toggle: 'ߞߙߍߝߍ ߦߙߐ ߘߊߦߟߍ ߥߊߟߌߡߊ ߊ߬ ߘߊߕߜߎ',
  collapse: 'ߞߙߍߝߍ ߦߙߐ ߞߙߎ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ߊ߬ ߕߍ ߥߊߖߓߌ ߦߋ',
  invalid: 'ߝߟߌ',
  completed: 'ߊ߬ ߓߊ߲ߣߊ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ߢߍߘߋ߲ ߟߎ ߟߊߕߊ߯ ߞߐߝߍ',
  scrollForward: 'ߢߍߘߋ߲ ߟߎ ߟߊߕߊ߯ ߢߝߍ',
  moreTabs: 'ߢߍߘߋ߲ ߥߙߍ ߟߎ',
  close: 'ߘߊߕߜߎ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ߥߙߍ ߟߎ',
  scrollBack: 'ߕߊ߯ ߞߐߝߍ',
  scrollForward: 'ߕߊ߯ ߢߝߍ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ߘߏߣߌߕߐ…',
  loadError: 'ߘߏߣߌ ߡߊ ߢߍ',
  retry: 'ߞߙߐߓߐ ߕߎߜߎ߲',
  rename: 'ߕߜߐ ߦߟߍߡߊ: {label}',
  moved: { '=1': 'ߊ߬ ߟߊߕߊ߯ߙߊ: {label}', other: 'ߝߍ߲ {count} ߟߊߕߊ߯ߙߊ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ߛߎߜߊ߲ߘߟߌ ߟߛߌ ߓߊ',
});
