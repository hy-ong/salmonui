// Venetian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nisun rezultato',
  noData: 'Nisuna opsion',
  loading: 'Drio cargar…',
  loadError: 'La rechiesta no la xe riusìa',
  retry: 'Proa danovo',
  selectAll: 'Selesiona tuto',
  deselectAll: 'Deselesiona tuto',
  clear: 'Neta',
  removeValue: (label: string): string => `Cava ${label}`,
  selectedCount: (count: number): string => `Elementi selesionài: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Nisun rezultato' : `${count} ${plural === 'one' ? 'rezultato' : plural === 'many' ? 'de rezultati' : 'rezultati'}`,
  limitReached: (max: number): string => `Rivà al lìmite de selesion: ${max}`,
  search: 'Serca',
  close: 'Sara',
  toggle: 'Mostra le opsion',
  selectedValues: 'Valori selesionài',
  create: (text: string): string => `Zonta “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Drio cargar…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nisun elemento',
  noResults: 'Gnente catà',
  loading: 'Drio cargar…',
  loadError: 'Inposìbile cargar i elementi',
  retry: 'Proa danovo',
  searchLabel: 'Serca',
  selectAll: 'Selesiona tuto',
  resultCount: { zero: 'Nisun rezultato', one: '1 rezultato', many: '{count} de rezultati', other: '{count} rezultati' },
  selectionLimit: { one: 'Rivà al lìmite de selesion: {max}', many: 'Rivà al lìmite de selesion: {max}', other: 'Rivà al lìmite de selesion: {max}' },
  moved: { one: '{label} spostà a la pozision {position} de {count}', many: '{label} spostà a la pozision {position} de {count}', other: '{label} spostà a la pozision {position} de {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Consiji',
  noResults: 'Nisun rezultato',
  loading: 'Drio cargar…',
  loadError: 'Inposìbile cargar i consiji',
});
