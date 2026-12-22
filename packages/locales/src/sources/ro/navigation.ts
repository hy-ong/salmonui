// Romanian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginare',
  firstPage: 'Prima pagină',
  previousPage: 'Pagina anterioară',
  nextPage: 'Pagina următoare',
  lastPage: 'Ultima pagină',
  previousPages: 'Paginile anterioare',
  nextPages: 'Paginile următoare',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: 'Pagina {page} din {pageCount}',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: { one: '(1 element)', few: '({count} elemente)', other: '({count} de elemente)' },
  pageSize: 'Elemente pe pagină',
  allItems: 'Toate',
  goToPage: 'Mergi la pagina',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Cale de navigare',
  ellipsis: 'Afișează nivelurile ascunse ale căii',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carusel',
  slide: 'diapozitiv',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} din ${total}` : `${index} din ${total}`),
  previous: 'Diapozitivul anterior',
  next: 'Diapozitivul următor',
  play: 'Pornește derularea automată',
  pause: 'Oprește derularea automată',
  indicators: 'Alege diapozitivul de afișat',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapozitivul ${index}: ${label}` : `Diapozitivul ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bară laterală',
  toggle: 'Afișează sau ascunde bara laterală',
  collapse: 'Restrânge bara laterală',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opțional',
  invalid: 'Eroare',
  completed: 'Finalizat',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Derulează filele înapoi',
  scrollForward: 'Derulează filele înainte',
  moreTabs: 'Mai multe file',
  close: 'Închide',
  addTab: 'Adaugă o filă',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mai multe',
  scrollBack: 'Derulează înapoi',
  scrollForward: 'Derulează înainte',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Se încarcă…',
  loadError: 'Încărcarea nu a reușit',
  retry: 'Reîncearcă',
  rename: 'Redenumește {label}',
  moved: { one: 'Element mutat: {label}', few: '{count} elemente mutate', other: '{count} de elemente mutate' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigare principală',
});
