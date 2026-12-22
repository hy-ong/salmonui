// he text of the @salmonui/layout families (see ../he.ts).

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'אין נתונים',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'שינוי גודל',
  collapsePane: 'כיווץ',
  expandPane: 'הרחבה',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'לוח',
  instructions: 'כדי להרים את הלוח יש להקיש על Enter או על מקש הרווח. מקשי החיצים מזיזים אותו, Shift עם מקשי החיצים משנה את גודלו, Enter או מקש הרווח מניחים אותו, ו-Escape מבטל.',
  grabbed: 'בוצעה הרמה: {label}, שורה {row}, עמודה {column}.',
  moved: 'בוצעה הזזה: {label}, שורה {row}, עמודה {column}.',
  resized: 'הגודל שונה: {label}, {width} על {height}.',
  dropped: 'בוצעה הנחה: {label}, שורה {row}, עמודה {column}.',
  cancelled: 'בוצעה החזרה: {label}, שורה {row}, עמודה {column}.',
});
