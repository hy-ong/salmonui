// Bosnian (Cyrillic) text of the @salmonui/layout families. Panel names may have any
// gender, so the announcements use "label: name".
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Промијени величину',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панел',
  instructions: 'Притисните Enter или размакницу да подигнете панел. Помјерајте га тастерима са стрелицама, а величину мијењајте тастером Shift и стрелицама. Enter или размакница спушта панел, а Escape отказује.',
  grabbed: 'Подигнуто: {label}, ред {row}, колона {column}.',
  moved: 'Помјерено: {label}, ред {row}, колона {column}.',
  resized: 'Промијењена величина: {label}, {width} × {height}.',
  dropped: 'Спуштено: {label}, ред {row}, колона {column}.',
  cancelled: 'Враћено: {label}, ред {row}, колона {column}.',
});
