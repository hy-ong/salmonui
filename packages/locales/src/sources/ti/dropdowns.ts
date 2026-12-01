// Tigrinya text of the @salmonui/dropdowns families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'ውጽኢት ኣይተረኽበን',
  noData: 'ኣማራጺታት የለዉን',
  loading: 'ይጽዓን ኣሎ…',
  loadError: 'እቲ ሕቶ ፈሺሉ',
  retry: 'እንደገና ምፍታን',
  selectAll: 'ኩሉ ምምራጽ',
  deselectAll: 'ምርጫ ኩሉ ምእላይ',
  clear: 'ምጽራይ',
  removeValue: (label: string): string => `ምእላይ፦ ${label}`,
  selectedCount: (count: number): string => `ዝተመርጹ፦ ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ውጽኢት የለን' : `${count} ${plural === 'one' ? 'ውጽኢት' : 'ውጽኢታት'}`),
  limitReached: (max: number): string => `ደረት ምርጫ (${max}) በጺሑ`,
  search: 'ምድላይ',
  close: 'ምዕጻው',
  toggle: 'ኣማራጺታት ምርኣይ',
  selectedValues: 'ዝተመርጹ ዋጋታት',
  create: (text: string): string => `ምውሳኽ፦ “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ይጽዓን ኣሎ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ዝኾነ ኣቕሓ የለን',
  noResults: 'ዝሰማማዕ ኣይተረኽበን',
  loading: 'ይጽዓን ኣሎ…',
  loadError: 'ኣቕሑ ምጽዓን ኣይተኻእለን',
  retry: 'እንደገና ምፍታን',
  searchLabel: 'ምድላይ',
  selectAll: 'ኩሉ ምምራጽ',
  resultCount: { zero: 'ውጽኢት የለን', one: '{count} ውጽኢት', other: '{count} ውጽኢታት' },
  selectionLimit: { one: 'ደረት ምርጫ ({max}) በጺሑ', other: 'ደረት ምርጫ ({max}) በጺሑ' },
  moved: { one: '{label} ናብ ቦታ {position} ካብ {count} ተሰጋጊሩ', other: '{label} ናብ ቦታ {position} ካብ {count} ተሰጋጊሩ' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ሓሳባት',
  noResults: 'ውጽኢት የለን',
  loading: 'ይጽዓን ኣሎ…',
  loadError: 'ሓሳባት ምጽዓን ኣይተኻእለን',
});
