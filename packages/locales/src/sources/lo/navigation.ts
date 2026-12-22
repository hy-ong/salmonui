// Lao text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ການແບ່ງໜ້າ',
  firstPage: 'ໜ້າທຳອິດ',
  previousPage: 'ໜ້າກ່ອນ',
  nextPage: 'ໜ້າຕໍ່ໄປ',
  lastPage: 'ໜ້າສຸດທ້າຍ',
  previousPages: 'ຊຸດໜ້າກ່ອນ',
  nextPages: 'ຊຸດໜ້າຕໍ່ໄປ',
  pageButton: 'ໜ້າ {page}',
  pageLabel: '',
  pagerInfo: 'ໜ້າ {page} ຈາກ {pageCount}',
  pagerInfoUnknown: 'ໜ້າ {page}',
  pagerItems: '({count} ລາຍການ)',
  pageSize: 'ລາຍການຕໍ່ໜ້າ',
  allItems: 'ທັງໝົດ',
  goToPage: 'ໄປຫາໜ້າ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ເສັ້ນທາງຂອງໜ້າ',
  ellipsis: 'ສະແດງເສັ້ນທາງທີ່ເຊື່ອງໄວ້',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ພາບສະໄລ້',
  slide: 'ສະໄລ້',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ຈາກ ${total}` : `${index} ຈາກ ${total}`),
  previous: 'ສະໄລ້ກ່ອນ',
  next: 'ສະໄລ້ຕໍ່ໄປ',
  play: 'ເລີ່ມສະໄລ້ອັດຕະໂນມັດ',
  pause: 'ຢຸດສະໄລ້ອັດຕະໂນມັດ',
  indicators: 'ເລືອກສະໄລ້ທີ່ຈະສະແດງ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ສະໄລ້ ${index}: ${label}` : `ສະໄລ້ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ແຖບຂ້າງ',
  toggle: 'ສະແດງ ຫຼື ເຊື່ອງແຖບຂ້າງ',
  collapse: 'ຫຍໍ້ແຖບຂ້າງ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ບໍ່ບັງຄັບ',
  invalid: 'ຂໍ້ຜິດພາດ',
  completed: 'ສຳເລັດແລ້ວ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ເລື່ອນແຖບກັບຄືນ',
  scrollForward: 'ເລື່ອນແຖບໄປໜ້າ',
  moreTabs: 'ແຖບອື່ນໆ',
  close: 'ປິດ',
  addTab: 'ເພີ່ມແຖບ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ເພີ່ມເຕີມ',
  scrollBack: 'ເລື່ອນກັບຄືນ',
  scrollForward: 'ເລື່ອນໄປໜ້າ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ກຳລັງໂຫຼດ…',
  loadError: 'ໂຫຼດບໍ່ສຳເລັດ',
  retry: 'ລອງໃໝ່',
  rename: 'ປ່ຽນຊື່ {label}',
  moved: { '=1': 'ຍ້າຍ {label} ແລ້ວ', other: 'ຍ້າຍ {count} ລາຍການແລ້ວ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ເມນູຫຼັກ',
});
