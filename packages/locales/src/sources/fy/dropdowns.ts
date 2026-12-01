// West Frisian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Gjin resultaten fûn',
  noData: 'Gjin opsjes',
  loading: 'Oan it laden…',
  loadError: 'Fersyk mislearre',
  retry: 'Opnij besykje',
  selectAll: 'Alles selektearje',
  deselectAll: 'Alles deselektearje',
  clear: 'Wiskje',
  removeValue: (label: string): string => `${label} fuorthelje`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'elemint' : 'eleminten'} selektearre`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Gjin resultaten' : `${count} ${plural === 'one' ? 'resultaat' : 'resultaten'}`),
  limitReached: (max: number): string => `Seleksjelimyt fan ${max} berikt`,
  search: 'Sykje',
  close: 'Slute',
  toggle: 'Opsjes sjen litte',
  selectedValues: 'Selektearre wearden',
  create: (text: string): string => `“${text}” tafoegje`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Oan it laden…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Gjin eleminten',
  noResults: 'Gjin oerienkomsten fûn',
  loading: 'Oan it laden…',
  loadError: 'Eleminten koene net laden wurde',
  retry: 'Opnij besykje',
  searchLabel: 'Sykje',
  selectAll: 'Alles selektearje',
  resultCount: { zero: 'Gjin resultaten', one: '{count} resultaat', other: '{count} resultaten' },
  selectionLimit: { one: 'Seleksjelimyt fan {max} berikt', other: 'Seleksjelimyt fan {max} berikt' },
  moved: { one: '{label} ferpleatst nei posysje {position} fan {count}', other: '{label} ferpleatst nei posysje {position} fan {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggestjes',
  noResults: 'Gjin resultaten',
  loading: 'Oan it laden…',
  loadError: 'Suggestjes koene net laden wurde',
});
