// Tamil text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'முடிவுகள் எதுவும் கிடைக்கவில்லை',
  noData: 'விருப்பங்கள் எதுவும் இல்லை',
  loading: 'ஏற்றப்படுகிறது…',
  loadError: 'கோரிக்கை தோல்வியடைந்தது',
  retry: 'மீண்டும் முயல்',
  selectAll: 'அனைத்தையும் தேர்ந்தெடு',
  deselectAll: 'அனைத்துத் தேர்வுகளையும் நீக்கு',
  clear: 'அழி',
  removeValue: (label: string): string => `அகற்று: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} உருப்படி தேர்ந்தெடுக்கப்பட்டது` : `${count} உருப்படிகள் தேர்ந்தெடுக்கப்பட்டன`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'முடிவுகள் இல்லை' : `${count} ${plural === 'one' ? 'முடிவு' : 'முடிவுகள்'}`),
  limitReached: (max: number): string => `தேர்வு வரம்பை அடைந்துவிட்டீர்கள்: ${max}`,
  search: 'தேடு',
  close: 'மூடு',
  toggle: 'விருப்பங்களைக் காட்டு',
  selectedValues: 'தேர்ந்தெடுத்த மதிப்புகள்',
  create: (text: string): string => `சேர்: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ஏற்றப்படுகிறது…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'உருப்படிகள் எதுவும் இல்லை',
  noResults: 'பொருத்தங்கள் எதுவும் கிடைக்கவில்லை',
  loading: 'ஏற்றப்படுகிறது…',
  loadError: 'உருப்படிகளை ஏற்ற முடியவில்லை',
  retry: 'மீண்டும் முயல்',
  searchLabel: 'தேடு',
  selectAll: 'அனைத்தையும் தேர்ந்தெடு',
  resultCount: { zero: 'முடிவுகள் இல்லை', one: '{count} முடிவு', other: '{count} முடிவுகள்' },
  selectionLimit: 'தேர்வு வரம்பை அடைந்துவிட்டீர்கள்: {max}',
  moved: '{label} நகர்த்தப்பட்டது, புதிய இடம்: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'பரிந்துரைகள்',
  noResults: 'முடிவுகள் இல்லை',
  loading: 'ஏற்றப்படுகிறது…',
  loadError: 'பரிந்துரைகளை ஏற்ற முடியவில்லை',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'கிடைப்பவை',
  targetList: 'தேர்ந்தெடுத்தவை',
  moveToTarget: 'தேர்ந்தெடுத்தவைக்கு நகர்த்து',
  moveToSource: 'கிடைப்பவைக்குத் திருப்பி நகர்த்து',
  remove: 'அகற்று: {label}',
  selectAll: 'அனைத்தையும் தேர்ந்தெடு',
  searchLabel: 'தேடு',
  noData: 'உருப்படிகள் எதுவும் இல்லை',
  noResults: 'பொருத்தங்கள் எதுவும் கிடைக்கவில்லை',
  previousPage: 'முந்தைய பக்கம்',
  nextPage: 'அடுத்த பக்கம்',
});
