// Serbian (Cyrillic, Ekavian) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Копирај',
  copied: 'Копирано',
  expand: 'Прошири',
  collapse: 'Скупи',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Промени величину',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панел',
  instructions:
    'Притисните Enter или размак да бисте подигли панел. Стрелице га померају, Shift са стрелицама му мења величину, Enter или размак га спушта, а Escape отказује радњу.',
  grabbed: '{label}: подигнуто, ред {row}, колона {column}.',
  moved: '{label}: померено, ред {row}, колона {column}.',
  resized: '{label}: нова величина је {width} × {height}.',
  dropped: '{label}: спуштено, ред {row}, колона {column}.',
  cancelled: '{label}: враћено, ред {row}, колона {column}.',
});
