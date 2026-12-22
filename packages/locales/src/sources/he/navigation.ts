// he text of the @salmonui/navigation families (see ../he.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ניווט בין דפים',
  firstPage: 'הדף הראשון',
  previousPage: 'הדף הקודם',
  nextPage: 'הדף הבא',
  lastPage: 'הדף האחרון',
  previousPages: 'הדפים הקודמים',
  nextPages: 'הדפים הבאים',
  pageButton: 'דף {page}',
  pageLabel: '',
  pagerInfo: 'דף {page} מתוך {pageCount}',
  pagerInfoUnknown: 'דף {page}',
  pagerItems: { one: '({count} פריט)', two: '({count} פריטים)', other: '({count} פריטים)' },
  pageSize: 'פריטים בדף',
  allItems: 'הכול',
  goToPage: 'מעבר לדף',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'נתיב ניווט',
  ellipsis: 'הצגת הפריטים המוסתרים בנתיב הניווט',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'קרוסלה',
  slide: 'שקופית',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} מתוך ${total}` : `${index} מתוך ${total}`),
  previous: 'השקופית הקודמת',
  next: 'השקופית הבאה',
  play: 'הפעלת מצגת אוטומטית',
  pause: 'עצירת המצגת האוטומטית',
  indicators: 'בחירת השקופית להצגה',
  indicator: (index: number, _total: number, label?: string): string => (label ? `שקופית ${index}: ${label}` : `שקופית ${index}`),
  fraction: (index: number, total: number): string => `${index} מתוך ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'סרגל צד',
  toggle: 'הצגה/הסתרה של סרגל הצד',
  collapse: 'כיווץ סרגל הצד',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'אופציונלי',
  invalid: 'שגיאה',
  completed: 'הושלם',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'גלילת הכרטיסיות אחורה',
  scrollForward: 'גלילת הכרטיסיות קדימה',
  moreTabs: 'כרטיסיות נוספות',
  close: 'סגירה',
  addTab: 'הוספת כרטיסייה',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'עוד',
  scrollBack: 'גלילה אחורה',
  scrollForward: 'גלילה קדימה',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'בטעינה…',
  loadError: 'הטעינה נכשלה',
  retry: 'ניסיון חוזר',
  rename: 'שינוי שם: {label}',
  moved: { '=1': 'בוצעה העברה: {label}', one: 'הועבר פריט אחד ({count})', two: 'הועברו {count} פריטים', other: 'הועברו {count} פריטים' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'תפריט ראשי',
});
