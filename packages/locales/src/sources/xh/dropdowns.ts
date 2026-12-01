// Xhosa text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Akukho ziphumo zifunyenweyo',
  noData: 'Akukho zinketho',
  loading: 'Iyalayisha…',
  loadError: 'Isicelo asiphumelelanga',
  retry: 'Zama kwakhona',
  selectAll: 'Khetha zonke',
  deselectAll: 'Rhoxisa ukukhetha zonke',
  clear: 'Coca',
  removeValue: (label: string): string => `Susa: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? 'Kukhethwe into enye' : `Kukhethwe izinto ezi-${count}`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Akukho ziphumo' : plural === 'one' ? 'Isiphumo esinye' : `Iziphumo ezi-${count}`),
  limitReached: (max: number): string => `Ufikelele kumda wokukhetha: ${max}`,
  search: 'Khangela',
  close: 'Vala',
  toggle: 'Bonisa iinketho',
  selectedValues: 'Amaxabiso akhethiweyo',
  create: (text: string): string => `Yongeza “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Iyalayisha…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Akukho zinto',
  noResults: 'Akukho zifanayo zifunyenweyo',
  loading: 'Iyalayisha…',
  loadError: 'Ukulayisha izinto akuphumelelanga',
  retry: 'Zama kwakhona',
  searchLabel: 'Khangela',
  selectAll: 'Khetha zonke',
  resultCount: { zero: 'Akukho ziphumo', one: 'Isiphumo esinye', other: 'Iziphumo ezi-{count}' },
  selectionLimit: 'Ufikelele kumda wokukhetha: {max}',
  moved: '{label}: indawo entsha {position} kwe-{count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Iingcebiso',
  noResults: 'Akukho ziphumo',
  loading: 'Iyalayisha…',
  loadError: 'Akukwazeki ukulayisha iingcebiso',
});
