// Sakha (Yakut) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Кээмэйин уларытыы',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панелы ыларга Enter эбэтэр Пробел күлүүһү баттааҥ. Ох күлүүстэр көһөрөллөр, Shift уонна ох күлүүстэр кээмэйин уларыталлар, Enter эбэтэр Пробел туруораллар, Escape көтүрэр.',
  grabbed: 'Ылынна: {label}. Устуруока {row}, колонка {column}.',
  moved: 'Көһөрүлүннэ: {label}. Устуруока {row}, колонка {column}.',
  resized: 'Кээмэйэ уларыйда: {label}. Саҥа кээмэйэ: {width} × {height}.',
  dropped: 'Туруорулунна: {label}. Устуруока {row}, колонка {column}.',
  cancelled: 'Төннөрүлүннэ: {label}. Устуруока {row}, колонка {column}.',
});
