// Northern Kurdish (Kurmanji) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Rûpelkirin',
  firstPage: 'Rûpelê yekem',
  previousPage: 'Rûpelê berê',
  nextPage: 'Rûpelê piştre',
  lastPage: 'Rûpelê dawî',
  previousPages: 'Rûpelên berê',
  nextPages: 'Rûpelên piştre',
  pageButton: 'Rûpel {page}',
  pageLabel: '',
  pagerInfo: 'Rûpel {page} ji {pageCount}',
  pagerInfoUnknown: 'Rûpel {page}',
  pagerItems: { one: '(1 hêman)', other: '({count} hêman)' },
  pageSize: 'Hêman di rûpelekê de',
  allItems: 'Hemû',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Rêça navîgasyonê',
  ellipsis: 'Beşên veşartî yên rêçê nîşan bide',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'pêşandana slaytan',
  slide: 'slayt',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ji ${total}` : `${index} ji ${total}`),
  previous: 'Slayta berê',
  next: 'Slayta piştre',
  play: 'Pêşandana xweber a slaytan dest pê bike',
  pause: 'Pêşandana xweber a slaytan rawestîne',
  indicators: 'Slayta ku were nîşandan hilbijêre',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slayt ${index}: ${label}` : `Slayt ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Darika kêlekê',
  toggle: 'Darika kêlekê veke an bigire',
  collapse: 'Darika kêlekê bipêçe',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Bijarte',
  invalid: 'Çewtî',
  completed: 'Qediya',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tabên berê nîşan bide',
  scrollForward: 'Tabên piştre nîşan bide',
  moreTabs: 'Tabên din',
  close: 'Bigire',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Zêdetir',
  scrollBack: 'Ber bi paş ve bigerîne',
  scrollForward: 'Ber bi pêş ve bigerîne',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Tê barkirin…',
  loadError: 'Barkirin bi ser neket',
  retry: 'Dîsa biceribîne',
  rename: 'Navê biguherîne: {label}',
  moved: { one: '{label} hat livandin', other: '{count} hêman hatin livandin' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Sereke',
});
