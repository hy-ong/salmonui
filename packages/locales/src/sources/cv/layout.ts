// Chuvash text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Копиле',
  copied: 'Копиленӗ',
  expand: 'Сар',
  collapse: 'Пытар',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Даннӑйсем ҫук',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Виҫине улӑштар',
  collapsePane: 'Пытар',
  expandPane: 'Сар',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Умкурӑм',
  close: 'Хуп',
  previous: 'Каялла',
  next: 'Малалла',
  zoomIn: 'Пысӑклат',
  zoomOut: 'Пӗчӗклет',
  rotateLeft: 'Сулахаялла ҫавӑр',
  rotateRight: 'Сылтӑмалла ҫавӑр',
  flipHorizontal: 'Сулахайпа сылтӑма улӑштар',
  flipVertical: 'Ҫӳлтипе аялтине улӑштар',
  reset: 'Малтанхине тавӑр',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Ӑнӑҫлӑ',
  error: 'Йӑнӑш',
  info: 'Информаци',
  warning: 'Асӑрхаттару',
  notFound: 'Страницӑна тупайман',
  forbidden: 'Кӗме юрамасть',
  serverError: 'Сервер йӑнӑшӗ',
});
