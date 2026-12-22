// Bulgarian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Копиране',
  copied: 'Копирано',
  expand: 'Разгъване',
  collapse: 'Свиване',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Няма данни',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Преоразмеряване',
  collapsePane: 'Свиване',
  expandPane: 'Разгъване',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панел',
  instructions: 'Натиснете Enter или интервал, за да вземете панела. Клавишите със стрелки го преместват, Shift и стрелките променят размера му, Enter или интервал го пуска, Escape отменя.',
  grabbed: 'Взет панел: {label}, ред {row}, колона {column}.',
  moved: 'Преместен панел: {label}, ред {row}, колона {column}.',
  resized: 'Преоразмерен панел: {label}, {width} × {height}.',
  dropped: 'Пуснат панел: {label}, ред {row}, колона {column}.',
  cancelled: 'Върнат панел: {label}, ред {row}, колона {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Визуализация',
  close: 'Затваряне',
  previous: 'Назад',
  next: 'Напред',
  zoomIn: 'Увеличаване',
  zoomOut: 'Намаляване',
  rotateLeft: 'Завъртане наляво',
  rotateRight: 'Завъртане надясно',
  flipHorizontal: 'Обръщане по хоризонтала',
  flipVertical: 'Обръщане по вертикала',
  reset: 'Нулиране',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Успех',
  error: 'Грешка',
  info: 'Информация',
  warning: 'Предупреждение',
  notFound: 'Страницата не е намерена',
  forbidden: 'Достъпът е отказан',
  serverError: 'Грешка в сървъра',
});
