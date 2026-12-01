// Haryanvi text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'कोए नतीजा कोनी मिल्या',
  noData: 'कोए विकल्प कोनी',
  loading: 'लोड हो रह्या सै…',
  loadError: 'अरजी पूरी कोनी हो सकी',
  retry: 'फेर कोसिस करो',
  selectAll: 'सारे चुणो',
  deselectAll: 'सारयां का चुणाव हटाओ',
  clear: 'साफ करो',
  removeValue: (label: string): string => `हटाओ: ${label}`,
  selectedCount: (count: number): string => `${count} आइटम ${count === 1 ? 'चुण्या गया' : 'चुणे गए'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कोए नतीजा कोनी' : `${count} ${count === 1 ? 'नतीजा' : 'नतीजे'}`),
  limitReached: (max: number): string => `चुणाव की हद ${max} पूरी होगी`,
  search: 'टोहो',
  close: 'बंद करो',
  toggle: 'विकल्प दिखाओ',
  selectedValues: 'चुणे होए मान',
  create: (text: string): string => `“${text}” जोड़ो`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड हो रह्या सै…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोए आइटम कोनी',
  noResults: 'किमे मेल कोनी खाया',
  loading: 'लोड हो रह्या सै…',
  loadError: 'आइटम लोड कोनी हो सके',
  retry: 'फेर कोसिस करो',
  searchLabel: 'टोहो',
  selectAll: 'सारे चुणो',
  resultCount: { zero: 'कोए नतीजा कोनी', other: 'नतीजे: {count}' },
  selectionLimit: { other: 'चुणाव की हद {max} पूरी होगी' },
  moved: { other: '{label} {count} म्ह तै जगहां {position} पै पहोंच्या' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझाव',
  noResults: 'कोए नतीजा कोनी',
  loading: 'लोड हो रह्या सै…',
  loadError: 'सुझाव लोड कोनी हो सके',
});
