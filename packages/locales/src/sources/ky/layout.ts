// Kyrgyz text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Көчүрүү',
  copied: 'Көчүрүлдү',
  expand: 'Жайып көрсөтүү',
  collapse: 'Жыйыштыруу',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Өлчөмүн өзгөртүү',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панелди көтөрүү үчүн Enter же Space баскычын басыңыз. Жебе баскычтары аны жылдырат, Shift менен жебе баскычтары өлчөмүн өзгөртөт, Enter же Space аны коёт, Escape жокко чыгарат.',
  grabbed: 'Көтөрүлдү: {label}. Сап: {row}, мамыча: {column}.',
  moved: 'Жылдырылды: {label}. Сап: {row}, мамыча: {column}.',
  resized: '{label}: жаңы өлчөмү {width} × {height}.',
  dropped: 'Коюлду: {label}. Сап: {row}, мамыча: {column}.',
  cancelled: 'Мурунку ордуна кайтарылды: {label}. Сап: {row}, мамыча: {column}.',
});
