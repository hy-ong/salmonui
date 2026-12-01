// Bhojpuri text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'कवनो नतीजा ना मिलल',
  noData: 'कवनो विकल्प नइखे',
  loading: 'लोड हो रहल बा…',
  loadError: 'अनुरोध पूरा ना हो पावल',
  retry: 'फेर से कोसिस करीं',
  selectAll: 'सभ चुनीं',
  deselectAll: 'सभ के चुनाव हटाईं',
  clear: 'साफ करीं',
  removeValue: (label: string): string => `हटाईं: ${label}`,
  selectedCount: (count: number): string => `${count} गो आइटम चुनाइल`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कवनो नतीजा नइखे' : `${count} गो नतीजा`),
  limitReached: (max: number): string => `चुनाव के सीमा ${max} पूरा हो गइल`,
  search: 'खोजीं',
  close: 'बंद करीं',
  toggle: 'विकल्प देखाईं',
  selectedValues: 'चुनल मान',
  create: (text: string): string => `“${text}” जोड़ीं`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड हो रहल बा…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कवनो आइटम नइखे',
  noResults: 'कुछुओ मेल ना खाइल',
  loading: 'लोड हो रहल बा…',
  loadError: 'आइटम लोड ना हो पावल',
  retry: 'फेर से कोसिस करीं',
  searchLabel: 'खोजीं',
  selectAll: 'सभ चुनीं',
  resultCount: { zero: 'कवनो नतीजा नइखे', one: '{count} गो नतीजा', other: '{count} गो नतीजा' },
  selectionLimit: { one: 'चुनाव के सीमा {max} पूरा हो गइल', other: 'चुनाव के सीमा {max} पूरा हो गइल' },
  moved: { one: '{label} {count} में से जगह {position} पर पहुँचल', other: '{label} {count} में से जगह {position} पर पहुँचल' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझाव',
  noResults: 'कवनो नतीजा नइखे',
  loading: 'लोड हो रहल बा…',
  loadError: 'सुझाव लोड ना हो पावल',
});
