// Hawaiian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Hoʻololi i ka nui',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pā',
  instructions:
    'Kaomi i Enter a i ʻole Space e lālau i ka pā. Hoʻoneʻe nā pihi pua iā ia, hoʻololi ʻo Shift me nā pihi pua i kona nui, hoʻokuʻu ʻo Enter a i ʻole Space iā ia, hoʻopau ʻo Escape.',
  grabbed: 'Ua lālau ʻia ʻo {label} ma ka lālani {row}, kolamu {column}.',
  moved: 'Ua hoʻoneʻe ʻia ʻo {label} i ka lālani {row}, kolamu {column}.',
  resized: 'Ua hoʻololi ʻia ka nui o {label} i {width} × {height}.',
  dropped: 'Ua hoʻokuʻu ʻia ʻo {label} ma ka lālani {row}, kolamu {column}.',
  cancelled: 'Ua hoʻi ʻo {label} i ka lālani {row}, kolamu {column}.',
});
