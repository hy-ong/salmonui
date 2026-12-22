// uk text of the @salmonui/layout families (see ../uk.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Копіювати',
  copied: 'Скопійовано',
  expand: 'Розгорнути',
  collapse: 'Згорнути',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Немає даних',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Змінити розмір',
  collapsePane: 'Згорнути',
  expandPane: 'Розгорнути',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Попередній перегляд',
  close: 'Закрити',
  previous: 'Назад',
  next: 'Вперед',
  zoomIn: 'Збільшити',
  zoomOut: 'Зменшити',
  rotateLeft: 'Повернути ліворуч',
  rotateRight: 'Повернути праворуч',
  flipHorizontal: 'Віддзеркалити горизонтально',
  flipVertical: 'Віддзеркалити вертикально',
  reset: 'Скинути',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Успіх',
  error: 'Помилка',
  info: 'Інформація',
  warning: 'Попередження',
  notFound: 'Сторінку не знайдено',
  forbidden: 'Доступ заборонено',
  serverError: 'Помилка сервера',
});
