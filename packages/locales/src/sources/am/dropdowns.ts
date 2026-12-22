// Amharic text of the @salmonui/dropdowns families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ምንም ውጤት አልተገኘም',
  noData: 'ምንም አማራጭ የለም',
  loading: 'በመጫን ላይ…',
  loadError: 'ጥያቄው አልተሳካም',
  retry: 'እንደገና ሞክር',
  selectAll: 'ሁሉንም ምረጥ',
  deselectAll: 'ሁሉንም አትምረጥ',
  clear: 'አጽዳ',
  removeValue: (label: string): string => `አስወግድ፦ ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'ንጥል ተመርጧል' : 'ንጥሎች ተመርጠዋል'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ምንም ውጤት የለም' : `${count} ${plural === 'one' ? 'ውጤት' : 'ውጤቶች'}`),
  limitReached: (max: number): string => `የምርጫ ገደብ ላይ ተደርሷል (${max})`,
  search: 'ፈልግ',
  close: 'ዝጋ',
  toggle: 'አማራጮችን አሳይ',
  selectedValues: 'የተመረጡ እሴቶች',
  create: (text: string): string => `«${text}» አክል`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'በመጫን ላይ…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ምንም ንጥል የለም',
  noResults: 'ምንም ተዛማጅ አልተገኘም',
  loading: 'በመጫን ላይ…',
  loadError: 'ንጥሎችን መጫን አልተሳካም',
  retry: 'እንደገና ሞክር',
  searchLabel: 'ፈልግ',
  selectAll: 'ሁሉንም ምረጥ',
  resultCount: { zero: 'ምንም ውጤት የለም', one: '{count} ውጤት', other: '{count} ውጤቶች' },
  selectionLimit: 'የምርጫ ገደብ ላይ ተደርሷል ({max})',
  moved: '{label}፦ ወደ ቦታ {position} ከ{count} ተወስዷል',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'የጥቆማ አስተያየቶች',
  noResults: 'ምንም ውጤት የለም',
  loading: 'በመጫን ላይ…',
  loadError: 'የጥቆማ አስተያየቶችን መጫን አልተቻለም',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'የሚገኙ',
  targetList: 'የተመረጡ',
  moveToTarget: 'ወደ ተመረጡ አንቀሳቅስ',
  moveToSource: 'ወደ የሚገኙ መልስ',
  remove: 'አስወግድ፦ {label}',
  selectAll: 'ሁሉንም ምረጥ',
  searchLabel: 'ፈልግ',
  noData: 'ምንም ንጥል የለም',
  noResults: 'ምንም ተዛማጅ አልተገኘም',
  previousPage: 'ቀዳሚ ገጽ',
  nextPage: 'ቀጣይ ገጽ',
});
