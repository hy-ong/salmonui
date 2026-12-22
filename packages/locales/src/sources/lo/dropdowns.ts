// Lao text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ບໍ່ພົບຜົນການຄົ້ນຫາ',
  noData: 'ບໍ່ມີຕົວເລືອກ',
  loading: 'ກຳລັງໂຫຼດ…',
  loadError: 'ຮ້ອງຂໍຂໍ້ມູນບໍ່ສຳເລັດ',
  retry: 'ລອງໃໝ່',
  selectAll: 'ເລືອກທັງໝົດ',
  deselectAll: 'ຍົກເລີກການເລືອກທັງໝົດ',
  clear: 'ລ້າງ',
  removeValue: (label: string): string => `ເອົາ ${label} ອອກ`,
  selectedCount: (count: number): string => `ເລືອກແລ້ວ ${count} ລາຍການ`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ບໍ່ມີຜົນການຄົ້ນຫາ' : `${count} ຜົນການຄົ້ນຫາ`),
  limitReached: (max: number): string => `ເລືອກຄົບຈຳນວນສູງສຸດ ${max} ລາຍການແລ້ວ`,
  search: 'ຄົ້ນຫາ',
  close: 'ປິດ',
  toggle: 'ສະແດງຕົວເລືອກ',
  selectedValues: 'ຄ່າທີ່ເລືອກ',
  create: (text: string): string => `ເພີ່ມ “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ກຳລັງໂຫຼດ…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ບໍ່ມີລາຍການ',
  noResults: 'ບໍ່ພົບລາຍການທີ່ກົງກັນ',
  loading: 'ກຳລັງໂຫຼດ…',
  loadError: 'ໂຫຼດລາຍການບໍ່ສຳເລັດ',
  retry: 'ລອງໃໝ່',
  searchLabel: 'ຄົ້ນຫາ',
  selectAll: 'ເລືອກທັງໝົດ',
  resultCount: { zero: 'ບໍ່ມີຜົນການຄົ້ນຫາ', other: '{count} ຜົນການຄົ້ນຫາ' },
  selectionLimit: 'ເລືອກຄົບຈຳນວນສູງສຸດ {max} ລາຍການແລ້ວ',
  moved: 'ຍ້າຍ {label} ໄປຕຳແໜ່ງທີ {position} ຈາກ {count} ແລ້ວ',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ຄຳແນະນຳ',
  noResults: 'ບໍ່ມີຜົນການຄົ້ນຫາ',
  loading: 'ກຳລັງໂຫຼດ…',
  loadError: 'ໂຫຼດຄຳແນະນຳບໍ່ສຳເລັດ',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ທີ່ມີຢູ່',
  targetList: 'ທີ່ເລືອກ',
  moveToTarget: 'ຍ້າຍໄປທີ່ເລືອກ',
  moveToSource: 'ຍ້າຍກັບໄປທີ່ມີຢູ່',
  remove: 'ເອົາ {label} ອອກ',
  selectAll: 'ເລືອກທັງໝົດ',
  searchLabel: 'ຄົ້ນຫາ',
  noData: 'ບໍ່ມີລາຍການ',
  noResults: 'ບໍ່ພົບລາຍການທີ່ກົງກັນ',
  previousPage: 'ໜ້າກ່ອນ',
  nextPage: 'ໜ້າຕໍ່ໄປ',
});
