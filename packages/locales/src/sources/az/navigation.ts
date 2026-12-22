// Azerbaijani (Latin script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Səhifələmə',
  firstPage: 'Birinci səhifə',
  previousPage: 'Əvvəlki səhifə',
  nextPage: 'Növbəti səhifə',
  lastPage: 'Sonuncu səhifə',
  previousPages: 'Əvvəlki səhifələr',
  nextPages: 'Növbəti səhifələr',
  pageButton: 'Səhifə {page}',
  pageLabel: '',
  pagerInfo: 'Səhifə {page} / {pageCount}',
  pagerInfoUnknown: 'Səhifə {page}',
  pagerItems: '({count} element)',
  pageSize: 'Səhifədəki element sayı',
  allItems: 'Hamısı',
  goToPage: 'Səhifəyə keç',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Naviqasiya yolu',
  ellipsis: 'Yolun gizli hissələrini göstər',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slayd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Əvvəlki slayd',
  next: 'Növbəti slayd',
  play: 'Avtomatik slayd nümayişini başlat',
  pause: 'Avtomatik slayd nümayişini dayandır',
  indicators: 'Göstəriləcək slaydı seç',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slayd ${index}: ${label}` : `Slayd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Yan panel',
  toggle: 'Yan paneli göstər və ya gizlət',
  collapse: 'Yan paneli yığ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'İstəyə bağlı',
  invalid: 'Xəta',
  completed: 'Tamamlandı',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Vərəqləri geri sürüşdür',
  scrollForward: 'Vərəqləri irəli sürüşdür',
  moreTabs: 'Digər vərəqlər',
  close: 'Bağla',
  addTab: 'Vərəq əlavə et',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Daha çox',
  scrollBack: 'Geri sürüşdür',
  scrollForward: 'İrəli sürüşdür',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Yüklənir…',
  loadError: 'Yükləmək mümkün olmadı',
  retry: 'Yenidən cəhd et',
  rename: 'Adını dəyiş: {label}',
  moved: { one: '{label} köçürüldü', other: '{count} element köçürüldü' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Əsas menyu',
});
