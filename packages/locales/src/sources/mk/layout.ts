// Macedonian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Копирај',
  copied: 'Копирано',
  expand: 'Прошири',
  collapse: 'Собери',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Нема податоци',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Промени ја големината',
  collapsePane: 'Собери',
  expandPane: 'Прошири',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панел',
  instructions:
    'Притиснете Enter или празно место за да го подигнете панелот. Копчињата со стрелки го преместуваат, Shift со копчињата со стрелки му ја менува големината, Enter или празно место го спушта, а Escape откажува.',
  grabbed: 'Подигнато: {label}. Ред: {row}, колона: {column}.',
  moved: 'Преместено: {label}. Ред: {row}, колона: {column}.',
  resized: '{label}: новата големина е {width} × {height}.',
  dropped: 'Спуштено: {label}. Ред: {row}, колона: {column}.',
  cancelled: 'Вратено на почетното место: {label}. Ред: {row}, колона: {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Преглед',
  close: 'Затвори',
  previous: 'Претходно',
  next: 'Следно',
  zoomIn: 'Зголеми',
  zoomOut: 'Намали',
  rotateLeft: 'Ротирај налево',
  rotateRight: 'Ротирај надесно',
  flipHorizontal: 'Преврти хоризонтално',
  flipVertical: 'Преврти вертикално',
  reset: 'Ресетирај',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Успех',
  error: 'Грешка',
  info: 'Информации',
  warning: 'Предупредување',
  notFound: 'Страницата не е пронајдена',
  forbidden: 'Пристапот е одбиен',
  serverError: 'Грешка на серверот',
});
