// cs text of the @salmonui/navigation families (see ../cs.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Stránkování',
  firstPage: 'První stránka',
  previousPage: 'Předchozí stránka',
  nextPage: 'Další stránka',
  lastPage: 'Poslední stránka',
  previousPages: 'Předchozí stránky',
  nextPages: 'Další stránky',
  pageButton: 'Stránka {page}',
  pageLabel: '',
  pagerInfo: 'Stránka {page} z {pageCount}',
  pagerInfoUnknown: 'Stránka {page}',
  pagerItems: { one: '({count} položka)', few: '({count} položky)', other: '({count} položek)' },
  pageSize: 'Počet položek na stránku',
  allItems: 'Vše',
  goToPage: 'Přejít na stránku',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Drobečková navigace',
  ellipsis: 'Zobrazit skryté položky navigace',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'snímek',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} z ${total}` : `${index} z ${total}`),
  previous: 'Předchozí snímek',
  next: 'Další snímek',
  play: 'Spustit automatické přehrávání snímků',
  pause: 'Zastavit automatické přehrávání snímků',
  indicators: 'Výběr snímku',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Snímek ${index}: ${label}` : `Snímek ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Postranní panel',
  toggle: 'Zobrazit nebo skrýt postranní panel',
  collapse: 'Sbalit postranní panel',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Volitelné',
  invalid: 'Chyba',
  completed: 'Dokončeno',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Posunout karty zpět',
  scrollForward: 'Posunout karty vpřed',
  moreTabs: 'Další karty',
  close: 'Zavřít',
  addTab: 'Přidat kartu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Více',
  scrollBack: 'Posunout zpět',
  scrollForward: 'Posunout vpřed',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Načítání…',
  loadError: 'Načtení se nezdařilo',
  retry: 'Zkusit znovu',
  rename: 'Přejmenovat: {label}',
  moved: { '=1': 'Přesunuto: {label}', one: 'Přesunuta {count} položka', few: 'Přesunuty {count} položky', other: 'Přesunuto {count} položek' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hlavní nabídka',
});
