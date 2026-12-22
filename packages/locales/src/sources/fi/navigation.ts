// Finnish text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sivutus',
  firstPage: 'Ensimmäinen sivu',
  previousPage: 'Edellinen sivu',
  nextPage: 'Seuraava sivu',
  lastPage: 'Viimeinen sivu',
  previousPages: 'Edelliset sivut',
  nextPages: 'Seuraavat sivut',
  pageButton: 'Sivu {page}',
  pageLabel: '',
  pagerInfo: 'Sivu {page} / {pageCount}',
  pagerInfoUnknown: 'Sivu {page}',
  pagerItems: { one: '(1 kohde)', other: '({count} kohdetta)' },
  pageSize: 'Kohteita sivulla',
  allItems: 'Kaikki',
  goToPage: 'Siirry sivulle',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Murupolku',
  ellipsis: 'Näytä murupolun piilotetut tasot',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karuselli',
  slide: 'dia',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Edellinen dia',
  next: 'Seuraava dia',
  play: 'Käynnistä automaattinen diaesitys',
  pause: 'Pysäytä automaattinen diaesitys',
  indicators: 'Valitse näytettävä dia',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Dia ${index}: ${label}` : `Dia ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sivupalkki',
  toggle: 'Näytä tai piilota sivupalkki',
  collapse: 'Tiivistä sivupalkki',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valinnainen',
  invalid: 'Virhe',
  completed: 'Valmis',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Vieritä välilehtiä taaksepäin',
  scrollForward: 'Vieritä välilehtiä eteenpäin',
  moreTabs: 'Lisää välilehtiä',
  close: 'Sulje',
  addTab: 'Lisää välilehti',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Lisää',
  scrollBack: 'Vieritä taaksepäin',
  scrollForward: 'Vieritä eteenpäin',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ladataan…',
  loadError: 'Lataaminen epäonnistui',
  retry: 'Yritä uudelleen',
  rename: 'Nimeä uudelleen: {label}',
  moved: { one: 'Siirretty: {label}', other: '{count} kohdetta siirretty' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Päävalikko',
});
