// Chuvash text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Копиле',
  copied: 'Копиленӗ',
  expand: 'Сар',
  collapse: 'Пытар',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Виҫине улӑштар',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панеле илме Enter е Space пусӑр. Стрелкӑсем куҫараҫҫӗ, Shift тата стрелкӑсем виҫине улӑштараҫҫӗ, Enter е Space хурать, Escape пӑрахӑҫлать.',
  grabbed: '{label}: илнӗ, йӗрке {row}, колонка {column}.',
  moved: '{label}: куҫарнӑ, йӗрке {row}, колонка {column}.',
  resized: '{label}: виҫине улӑштарнӑ, {width} × {height}.',
  dropped: '{label}: хунӑ, йӗрке {row}, колонка {column}.',
  cancelled: '{label}: каялла тавӑрнӑ, йӗрке {row}, колонка {column}.',
});
