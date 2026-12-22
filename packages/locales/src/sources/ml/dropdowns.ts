// Malayalam text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ഫലങ്ങളൊന്നും കണ്ടെത്തിയില്ല',
  noData: 'ഓപ്ഷനുകളൊന്നുമില്ല',
  loading: 'ലോഡ് ചെയ്യുന്നു…',
  loadError: 'അഭ്യർത്ഥന പരാജയപ്പെട്ടു',
  retry: 'വീണ്ടും ശ്രമിക്കുക',
  selectAll: 'എല്ലാം തിരഞ്ഞെടുക്കുക',
  deselectAll: 'എല്ലാ തിരഞ്ഞെടുപ്പും ഒഴിവാക്കുക',
  clear: 'മായ്ക്കുക',
  removeValue: (label: string): string => `${label} നീക്കം ചെയ്യുക`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'ഇനം' : 'ഇനങ്ങൾ'} തിരഞ്ഞെടുത്തു`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ഫലങ്ങളൊന്നുമില്ല' : `${count} ${plural === 'one' ? 'ഫലം' : 'ഫലങ്ങൾ'}`),
  limitReached: (max: number): string => `തിരഞ്ഞെടുക്കാവുന്ന പരിധിയെത്തി: ${max}`,
  search: 'തിരയുക',
  close: 'അടയ്ക്കുക',
  toggle: 'ഓപ്ഷനുകൾ കാണിക്കുക',
  selectedValues: 'തിരഞ്ഞെടുത്ത മൂല്യങ്ങൾ',
  create: (text: string): string => `“${text}” ചേർക്കുക`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ലോഡ് ചെയ്യുന്നു…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ഇനങ്ങളൊന്നുമില്ല',
  noResults: 'പൊരുത്തപ്പെടുന്നവയൊന്നും കണ്ടെത്തിയില്ല',
  loading: 'ലോഡ് ചെയ്യുന്നു…',
  loadError: 'ഇനങ്ങൾ ലോഡ് ചെയ്യാനായില്ല',
  retry: 'വീണ്ടും ശ്രമിക്കുക',
  searchLabel: 'തിരയുക',
  selectAll: 'എല്ലാം തിരഞ്ഞെടുക്കുക',
  resultCount: { zero: 'ഫലങ്ങളൊന്നുമില്ല', one: '{count} ഫലം', other: '{count} ഫലങ്ങൾ' },
  selectionLimit: 'തിരഞ്ഞെടുക്കാവുന്ന പരിധിയെത്തി: {max}',
  moved: '{label} നീക്കി, പുതിയ സ്ഥാനം: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'നിർദ്ദേശങ്ങൾ',
  noResults: 'ഫലങ്ങളൊന്നുമില്ല',
  loading: 'ലോഡ് ചെയ്യുന്നു…',
  loadError: 'നിർദ്ദേശങ്ങൾ ലോഡ് ചെയ്യാനായില്ല',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ലഭ്യമായവ',
  targetList: 'തിരഞ്ഞെടുത്തവ',
  moveToTarget: 'തിരഞ്ഞെടുത്തവയിലേക്ക് നീക്കുക',
  moveToSource: 'ലഭ്യമായവയിലേക്ക് തിരികെ നീക്കുക',
  remove: '{label} നീക്കം ചെയ്യുക',
  selectAll: 'എല്ലാം തിരഞ്ഞെടുക്കുക',
  searchLabel: 'തിരയുക',
  noData: 'ഇനങ്ങളൊന്നുമില്ല',
  noResults: 'പൊരുത്തപ്പെടുന്നവയൊന്നും കണ്ടെത്തിയില്ല',
  previousPage: 'മുമ്പത്തെ പേജ്',
  nextPage: 'അടുത്ത പേജ്',
});
