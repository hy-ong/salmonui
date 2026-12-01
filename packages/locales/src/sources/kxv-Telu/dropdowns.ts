// Kuvi (Telugu script) text of the @salmonui/dropdowns families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Counts follow a label, so no noun has to agree with the number.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ఫల్ మిలా నాఇ',
  noData: 'బికల్ప నాఇ',
  loading: 'లోడ్ చాలు…',
  loadError: 'అనురోధ్ ఫెల్',
  retry: 'పునర్ చెస్టా కిము',
  selectAll: 'సబు బాఛా కిము',
  deselectAll: 'సబు బాఛా కాఢా కిము',
  clear: 'సఫా కిము',
  removeValue: (label: string): string => `కాఢా కిము: ${label}`,
  selectedCount: (count: number): string => `బాఛా: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ఫల్ నాఇ' : `ఫల్: ${count}`),
  limitReached: (max: number): string => `బాఛా సీమా సెస: ${max}`,
  search: 'ఖోజా కిము',
  close: 'బంద్ కిము',
  toggle: 'బికల్ప దెఖా కిము',
  selectedValues: 'బాఛా ముల్య',
  create: (text: string): string => `జొడా కిము: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'లోడ్ చాలు…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'జినిస్ నాఇ',
  noResults: 'మిలన్ మిలా నాఇ',
  loading: 'లోడ్ చాలు…',
  loadError: 'జినిస్ లోడ్ ఫెల్',
  retry: 'పునర్ చెస్టా కిము',
  searchLabel: 'ఖోజా కిము',
  selectAll: 'సబు బాఛా కిము',
  resultCount: { zero: 'ఫల్ నాఇ', other: 'ఫల్: {count}' },
  selectionLimit: 'బాఛా సీమా సెస: {max}',
  moved: '{label}: ఘుంచా సెస, స్థాన్ {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'పరామర్స',
  noResults: 'ఫల్ నాఇ',
  loading: 'లోడ్ చాలు…',
  loadError: 'పరామర్స లోడ్ ఫెల్',
});
