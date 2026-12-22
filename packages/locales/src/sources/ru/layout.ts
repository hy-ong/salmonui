// ru text of the @salmonui/layout families (see ../ru.ts).

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Нет данных',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Изменить размер',
  collapsePane: 'Свернуть',
  expandPane: 'Развернуть',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Нажмите Enter или Пробел, чтобы захватить панель. Клавиши со стрелками перемещают её, Shift со стрелками изменяет размер, Enter или Пробел размещает панель, Esc отменяет действие.',
  grabbed: 'Захвачена панель: {label}. Строка {row}, столбец {column}.',
  moved: 'Перемещена панель: {label}. Строка {row}, столбец {column}.',
  resized: 'Изменён размер панели: {label}. Новый размер: {width} × {height}.',
  dropped: 'Размещена панель: {label}. Строка {row}, столбец {column}.',
  cancelled: 'Возвращена на место панель: {label}. Строка {row}, столбец {column}.',
});
