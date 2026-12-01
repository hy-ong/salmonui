// Tatar text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Зурлыкны үзгәртү',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панельне алу өчен Enter яки Space басыгыз. Уклы төймәләр аны күчерә, Shift һәм уклы төймәләр зурлыгын үзгәртә, Enter яки Space куя, Escape баш тарта.',
  grabbed: '{label} алынды, юл {row}, багана {column}.',
  moved: '{label} күчерелде, юл {row}, багана {column}.',
  resized: '{label}, яңа зурлык: {width} × {height}.',
  dropped: '{label} куелды, юл {row}, багана {column}.',
  cancelled: '{label} кайтарылды, юл {row}, багана {column}.',
});
