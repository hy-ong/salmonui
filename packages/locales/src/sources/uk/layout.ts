// uk text of the @salmonui/layout families (see ../uk.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Копіювати',
  copied: 'Скопійовано',
  expand: 'Розгорнути',
  collapse: 'Згорнути',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Змінити розмір',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Натисніть Enter або Пробіл, щоб захопити панель. Клавіші зі стрілками переміщують її, Shift зі стрілками змінює розмір, Enter або Пробіл розміщує панель, Esc скасовує дію.',
  grabbed: 'Захоплено панель: {label}. Рядок {row}, стовпець {column}.',
  moved: 'Переміщено панель: {label}. Рядок {row}, стовпець {column}.',
  resized: 'Змінено розмір панелі: {label}. Новий розмір: {width} × {height}.',
  dropped: 'Розміщено панель: {label}. Рядок {row}, стовпець {column}.',
  cancelled: 'Повернуто на місце панель: {label}. Рядок {row}, стовпець {column}.',
});
