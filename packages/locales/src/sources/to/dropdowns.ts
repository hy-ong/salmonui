// Tongan text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Naʻe ʻikai maʻu ha ola',
  noData: 'ʻIkai ha ngaahi fili',
  loading: 'Lolotonga uta…',
  loadError: 'Naʻe ʻikai lavameʻa ʻa e kole',
  retry: 'Toe feinga',
  selectAll: 'Fili kotoa',
  deselectAll: 'Tukuange ʻa e fili kotoa',
  clear: 'Fakamaʻa',
  removeValue: (label: string): string => `Toʻo ${label}`,
  selectedCount: (count: number): string => `Kuo fili: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ʻIkai ha ola' : `Ola ʻe ${count}`),
  limitReached: (max: number): string => `Kuo aʻu ki he lahi taha ʻo e fili: ${max}`,
  search: 'Kumi',
  close: 'Tāpuni',
  toggle: 'Fakaʻaliʻali ʻa e ngaahi fili',
  selectedValues: 'Ngaahi mahuʻinga kuo fili',
  create: (text: string): string => `Tānaki “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Lolotonga uta…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ʻIkai ha meʻa',
  noResults: 'ʻIkai ha meʻa ʻoku tatau',
  loading: 'Lolotonga uta…',
  loadError: 'Naʻe ʻikai lava ʻo uta ʻa e ngaahi meʻa',
  retry: 'Toe feinga',
  searchLabel: 'Kumi',
  selectAll: 'Fili kotoa',
  resultCount: { zero: 'ʻIkai ha ola', other: 'Ola ʻe {count}' },
  selectionLimit: 'Kuo aʻu ki he lahi taha ʻo e fili: {max}',
  moved: '{label}: kuo hiki ki he tuʻunga {position} ʻi he {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ngaahi fokotuʻu',
  noResults: 'ʻIkai ha ola',
  loading: 'Lolotonga uta…',
  loadError: 'Naʻe ʻikai lava ʻo uta ʻa e ngaahi fokotuʻu',
});
