// Telugu text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ఫలితాలు ఏవీ కనుగొనబడలేదు',
  noData: 'ఎంపికలు లేవు',
  loading: 'లోడ్ అవుతోంది…',
  loadError: 'అభ్యర్థన విఫలమైంది',
  retry: 'మళ్లీ ప్రయత్నించండి',
  selectAll: 'అన్నీ ఎంచుకోండి',
  deselectAll: 'అన్నింటి ఎంపికను తీసివేయండి',
  clear: 'క్లియర్ చేయండి',
  removeValue: (label: string): string => `తీసివేయండి: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'అంశాన్ని' : 'అంశాలను'} ఎంచుకున్నారు`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ఫలితాలు లేవు' : `${count} ${plural === 'one' ? 'ఫలితం' : 'ఫలితాలు'}`),
  limitReached: (max: number): string => `ఎంపిక పరిమితిని చేరుకున్నారు: ${max}`,
  search: 'వెతకండి',
  close: 'మూసివేయండి',
  toggle: 'ఎంపికలను చూపండి',
  selectedValues: 'ఎంచుకున్న విలువలు',
  create: (text: string): string => `జోడించండి: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'లోడ్ అవుతోంది…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'అంశాలు లేవు',
  noResults: 'సరిపోలేవి ఏవీ కనుగొనబడలేదు',
  loading: 'లోడ్ అవుతోంది…',
  loadError: 'అంశాలను లోడ్ చేయడం సాధ్యపడలేదు',
  retry: 'మళ్లీ ప్రయత్నించండి',
  searchLabel: 'వెతకండి',
  selectAll: 'అన్నీ ఎంచుకోండి',
  resultCount: { zero: 'ఫలితాలు లేవు', one: '{count} ఫలితం', other: '{count} ఫలితాలు' },
  selectionLimit: 'ఎంపిక పరిమితిని చేరుకున్నారు: {max}',
  moved: 'తరలించినది: {label}. స్థానం: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'సూచనలు',
  noResults: 'ఫలితాలు లేవు',
  loading: 'లోడ్ అవుతోంది…',
  loadError: 'సూచనలను లోడ్ చేయడం సాధ్యపడలేదు',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'అందుబాటులో ఉన్నవి',
  targetList: 'ఎంచుకున్నవి',
  moveToTarget: 'ఎంచుకున్నవాటికి తరలించండి',
  moveToSource: 'అందుబాటులో ఉన్నవాటికి తిరిగి తరలించండి',
  remove: 'తీసివేయండి: {label}',
  selectAll: 'అన్నీ ఎంచుకోండి',
  searchLabel: 'వెతకండి',
  noData: 'అంశాలు లేవు',
  noResults: 'సరిపోలేవి ఏవీ కనుగొనబడలేదు',
  previousPage: 'మునుపటి పేజీ',
  nextPage: 'తర్వాతి పేజీ',
});
