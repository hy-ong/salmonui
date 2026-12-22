// he text of the @salmonui/dropdowns families (see ../he.ts). The functions
// take the plural category of the count from the component.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'לא נמצאו תוצאות',
  noData: 'אין אפשרויות',
  loading: 'בטעינה…',
  loadError: 'הבקשה נכשלה',
  retry: 'ניסיון חוזר',
  selectAll: 'בחירת הכול',
  deselectAll: 'ביטול בחירת הכול',
  clear: 'ניקוי',
  removeValue: (label: string): string => `הסרה: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `נבחר פריט אחד (${count})` : `נבחרו ${count} פריטים`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'אין תוצאות' : plural === 'one' ? `תוצאה אחת (${count})` : `${count} תוצאות`),
  limitReached: (max: number): string => `הבחירה הגיעה למגבלה: ${max}`,
  search: 'חיפוש',
  close: 'סגירה',
  toggle: 'הצגת האפשרויות',
  selectedValues: 'הערכים שנבחרו',
  create: (text: string): string => `הוספת "${text}"`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'בטעינה…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'אין פריטים',
  noResults: 'לא נמצאו התאמות',
  loading: 'בטעינה…',
  loadError: 'לא ניתן לטעון את הפריטים',
  retry: 'ניסיון חוזר',
  searchLabel: 'חיפוש',
  selectAll: 'בחירת הכול',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'אין תוצאות', one: 'תוצאה אחת', two: '{count} תוצאות', other: '{count} תוצאות' }),
  selectionLimit: 'הבחירה הגיעה למגבלה: {max}',
  moved: 'בוצעה העברה: {label}, מיקום {position} מתוך {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'הצעות',
  noResults: 'אין תוצאות',
  loading: 'בטעינה…',
  loadError: 'לא ניתן לטעון את ההצעות',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'זמינים',
  targetList: 'נבחרים',
  moveToTarget: 'העברה לנבחרים',
  moveToSource: 'החזרה לזמינים',
  remove: 'הסרה: {label}',
  selectAll: 'בחירת הכול',
  searchLabel: 'חיפוש',
  noData: 'אין פריטים',
  noResults: 'לא נמצאו התאמות',
  previousPage: 'הדף הקודם',
  nextPage: 'הדף הבא',
});
