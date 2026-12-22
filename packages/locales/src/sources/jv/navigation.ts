// Javanese (ngoko, Latin script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigasi kaca',
  firstPage: 'Kaca kapisan',
  previousPage: 'Kaca sadurunge',
  nextPage: 'Kaca sabanjure',
  lastPage: 'Kaca pungkasan',
  previousPages: 'Kaca-kaca sadurunge',
  nextPages: 'Kaca-kaca sabanjure',
  pageButton: 'Kaca {page}',
  pageLabel: '',
  pagerInfo: 'Kaca {page} saka {pageCount}',
  pagerInfoUnknown: 'Kaca {page}',
  pagerItems: '({count} item)',
  pageSize: 'Item saben kaca',
  allItems: 'Kabeh',
  goToPage: 'Menyang kaca',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Jalur navigasi',
  ellipsis: 'Tuduhake jalur sing didhelikake',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} saka ${total}` : `${index} saka ${total}`),
  previous: 'Slide sadurunge',
  next: 'Slide sabanjure',
  play: 'Wiwiti slide otomatis',
  pause: 'Endhegake slide otomatis',
  indicators: 'Pilih slide sing arep dituduhake',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bilah pinggir',
  toggle: 'Tuduhake utawa dhelikake bilah pinggir',
  collapse: 'Ciutake bilah pinggir',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ora wajib',
  invalid: 'Kasalahan',
  completed: 'Rampung',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Gulung tab mundur',
  scrollForward: 'Gulung tab maju',
  moreTabs: 'Tab liyane',
  close: 'Tutup',
  addTab: 'Tambah tab',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Liyane',
  scrollBack: 'Gulung mundur',
  scrollForward: 'Gulung maju',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Lagi ngemot…',
  loadError: 'Gagal ngemot',
  retry: 'Coba maneh',
  rename: 'Ganti jeneng {label}',
  moved: { '=1': '{label} wis dipindhah', other: '{count} item wis dipindhah' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Utama',
});
