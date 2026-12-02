// Makhuwa text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Otoroka etamaanyu',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'epaneli',
  instructions: 'Enter wala Espasu: okuxa epaneli. Ifleexa: othaamiha. Shift ni ifleexa: otoroka etamaanyu. Enter wala Espasu: ohela vathi. Escape: ohiya.',
  grabbed: '{label}: okuxiwa, elinya {row}, ekoluna {column}.',
  moved: '{label}: othaamihiwa, elinya {row}, ekoluna {column}.',
  resized: '{label}: etamaanyu {width} × {height}.',
  dropped: '{label}: ohelihiwa vathi, elinya {row}, ekoluna {column}.',
  cancelled: '{label}: otthikela, elinya {row}, ekoluna {column}.',
});
