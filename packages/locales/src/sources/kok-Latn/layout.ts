// Konkani (Latin, Romi Konknni) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Akar bodlat',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pannel',
  instructions: 'Pannel ukhlunk Enter vo Space damat. Bannacheo kollo tem haloitat, Shift ani bannacheo kollo tacho akar bodltat, Enter vo Space tem soddta, Escape rodd korta.',
  grabbed: 'Ukhllem: {label}. Oll {row}, stombh {column}.',
  moved: 'Haloilem: {label}. Oll {row}, stombh {column}.',
  resized: '{label}: novo akar {width} × {height}.',
  dropped: 'Soddlem: {label}. Oll {row}, stombh {column}.',
  cancelled: 'Mull suvater porot haddlem: {label}. Oll {row}, stombh {column}.',
});
