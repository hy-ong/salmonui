// Kuvi (Latin script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Counts follow a label, so no noun has to agree with the number.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Phal milā nāi',
  noData: 'Bikalpa nāi',
  loading: 'Lōḍ chālu…',
  loadError: 'Anurōdh phel',
  retry: 'Punar chesṭā kimu',
  selectAll: 'Sabu bāchhā kimu',
  deselectAll: 'Sabu bāchhā kāḍhā kimu',
  clear: 'Saphā kimu',
  removeValue: (label: string): string => `Kāḍhā kimu: ${label}`,
  selectedCount: (count: number): string => `Bāchhā: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Phal nāi' : `Phal: ${count}`),
  limitReached: (max: number): string => `Bāchhā sīmā sesa: ${max}`,
  search: 'Khōjā kimu',
  close: 'Band kimu',
  toggle: 'Bikalpa dekhā kimu',
  selectedValues: 'Bāchhā mulya',
  create: (text: string): string => `Joḍā kimu: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Lōḍ chālu…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Jinis nāi',
  noResults: 'Milan milā nāi',
  loading: 'Lōḍ chālu…',
  loadError: 'Jinis lōḍ phel',
  retry: 'Punar chesṭā kimu',
  searchLabel: 'Khōjā kimu',
  selectAll: 'Sabu bāchhā kimu',
  resultCount: { zero: 'Phal nāi', other: 'Phal: {count}' },
  selectionLimit: 'Bāchhā sīmā sesa: {max}',
  moved: '{label}: ghunchā sesa, sthān {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Parāmarsa',
  noResults: 'Phal nāi',
  loading: 'Lōḍ chālu…',
  loadError: 'Parāmarsa lōḍ phel',
});
