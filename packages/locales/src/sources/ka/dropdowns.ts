// Georgian (Mkhedruli) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Nouns stay singular after a number, so the plural category does not matter.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'შედეგი ვერ მოიძებნა',
  noData: 'ვარიანტები არ არის',
  loading: 'იტვირთება…',
  loadError: 'მოთხოვნა ვერ შესრულდა',
  retry: 'ხელახლა ცდა',
  selectAll: 'ყველას არჩევა',
  deselectAll: 'ყველას არჩევის გაუქმება',
  clear: 'გასუფთავება',
  removeValue: (label: string): string => `მოცილება: ${label}`,
  selectedCount: (count: number): string => `არჩეულია ${count} ელემენტი`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'შედეგები არ არის' : `${count} შედეგი`),
  limitReached: (max: number): string => `მიღწეულია არჩევის ლიმიტი: ${max}`,
  search: 'ძიება',
  close: 'დახურვა',
  toggle: 'ვარიანტების ჩვენება',
  selectedValues: 'არჩეული მნიშვნელობები',
  create: (text: string): string => `დამატება: „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'იტვირთება…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ელემენტები არ არის',
  noResults: 'დამთხვევა ვერ მოიძებნა',
  loading: 'იტვირთება…',
  loadError: 'ელემენტების ჩატვირთვა ვერ მოხერხდა',
  retry: 'ხელახლა ცდა',
  searchLabel: 'ძიება',
  selectAll: 'ყველას არჩევა',
  resultCount: '{count} შედეგი',
  selectionLimit: 'მიღწეულია არჩევის ლიმიტი: {max}',
  moved: '{label}: ახალი პოზიცია {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'შემოთავაზებები',
  noResults: 'შედეგები არ არის',
  loading: 'იტვირთება…',
  loadError: 'შემოთავაზებების ჩატვირთვა ვერ მოხერხდა',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ხელმისაწვდომი',
  targetList: 'არჩეული',
  moveToTarget: 'არჩეულებში გადატანა',
  moveToSource: 'ხელმისაწვდომებში დაბრუნება',
  remove: 'მოცილება: {label}',
  selectAll: 'ყველას არჩევა',
  searchLabel: 'ძიება',
  noData: 'ელემენტები არ არის',
  noResults: 'დამთხვევა ვერ მოიძებნა',
  previousPage: 'წინა გვერდი',
  nextPage: 'შემდეგი გვერდი',
});
