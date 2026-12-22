// Slovak text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Stránkovanie',
  firstPage: 'Prvá strana',
  previousPage: 'Predchádzajúca strana',
  nextPage: 'Nasledujúca strana',
  lastPage: 'Posledná strana',
  previousPages: 'Predchádzajúce strany',
  nextPages: 'Nasledujúce strany',
  pageButton: 'Strana {page}',
  pageLabel: '',
  pagerInfo: 'Strana {page} z {pageCount}',
  pagerInfoUnknown: 'Strana {page}',
  pagerItems: { one: '({count} položka)', few: '({count} položky)', other: '({count} položiek)' },
  pageSize: 'Počet položiek na stranu',
  allItems: 'Všetky',
  goToPage: 'Prejsť na stranu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigačná cesta',
  ellipsis: 'Zobraziť skryté časti cesty',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'snímka',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} z ${total}` : `${index} z ${total}`),
  previous: 'Predchádzajúca snímka',
  next: 'Nasledujúca snímka',
  play: 'Spustiť automatické prehrávanie snímok',
  pause: 'Zastaviť automatické prehrávanie snímok',
  indicators: 'Vybrať snímku na zobrazenie',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Snímka ${index}: ${label}` : `Snímka ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bočný panel',
  toggle: 'Prepnúť bočný panel',
  collapse: 'Zbaliť bočný panel',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Voliteľné',
  invalid: 'Chyba',
  completed: 'Dokončené',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Posunúť karty dozadu',
  scrollForward: 'Posunúť karty dopredu',
  moreTabs: 'Ďalšie karty',
  close: 'Zavrieť',
  addTab: 'Pridať kartu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Viac',
  scrollBack: 'Posunúť dozadu',
  scrollForward: 'Posunúť dopredu',
});

// `{label}` is the number of items when several move, so those forms count them.
export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Načítava sa…',
  loadError: 'Načítanie zlyhalo',
  retry: 'Skúsiť znova',
  rename: 'Premenovať: {label}',
  moved: { one: 'Presunuté: {label}', few: 'Presunuté {count} položky', other: 'Presunutých {count} položiek' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hlavná ponuka',
});
