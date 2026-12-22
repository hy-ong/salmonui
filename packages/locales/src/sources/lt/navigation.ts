// Lithuanian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Puslapiavimas',
  firstPage: 'Pirmas puslapis',
  previousPage: 'Ankstesnis puslapis',
  nextPage: 'Kitas puslapis',
  lastPage: 'Paskutinis puslapis',
  previousPages: 'Ankstesni puslapiai',
  nextPages: 'Kiti puslapiai',
  pageButton: '{page} puslapis',
  pageLabel: '',
  pagerInfo: '{page} puslapis iš {pageCount}',
  pagerInfoUnknown: '{page} puslapis',
  pagerItems: { one: '({count} elementas)', few: '({count} elementai)', other: '({count} elementų)' },
  pageSize: 'Elementų puslapyje',
  allItems: 'Visi',
  goToPage: 'Pereiti į puslapį',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Naršymo kelias',
  ellipsis: 'Rodyti paslėptas kelio dalis',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karuselė',
  slide: 'skaidrė',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} iš ${total}` : `${index} iš ${total}`),
  previous: 'Ankstesnė skaidrė',
  next: 'Kita skaidrė',
  play: 'Paleisti automatinį skaidrių rodymą',
  pause: 'Sustabdyti automatinį skaidrių rodymą',
  indicators: 'Pasirinkti rodomą skaidrę',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index} skaidrė: ${label}` : `${index} skaidrė`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Šoninė juosta',
  toggle: 'Rodyti arba slėpti šoninę juostą',
  collapse: 'Suskleisti šoninę juostą',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Neprivaloma',
  invalid: 'Klaida',
  completed: 'Atlikta',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Slinkti skirtukus atgal',
  scrollForward: 'Slinkti skirtukus pirmyn',
  moreTabs: 'Daugiau skirtukų',
  close: 'Uždaryti',
  addTab: 'Pridėti skirtuką',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Daugiau',
  scrollBack: 'Slinkti atgal',
  scrollForward: 'Slinkti pirmyn',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Įkeliama…',
  loadError: 'Nepavyko įkelti',
  retry: 'Bandyti dar kartą',
  rename: 'Pervadinti: {label}',
  // `one` also covers 21, 31, ...
  moved: { '=1': 'Perkelta: {label}', one: 'Perkeltas {count} elementas', few: 'Perkelti {count} elementai', other: 'Perkelta {count} elementų' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Pagrindinis meniu',
});
