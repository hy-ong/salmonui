// Kabuverdianu (ALUPEC) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Muda tamanhu',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'painel',
  instructions: 'Karga na Enter o Spasu pa pega na painel. Teklas di seta ta mudal, Shift ku teklas di seta ta muda se tamanhu, Enter o Spasu ta largal, Escape ta kansela.',
  grabbed: '{label} pegadu na linha {row}, koluna {column}.',
  moved: '{label} mudadu pa linha {row}, koluna {column}.',
  resized: 'Tamanhu di {label} mudadu pa {width} × {height}.',
  dropped: '{label} largadu na linha {row}, koluna {column}.',
  cancelled: '{label} volta pa linha {row}, koluna {column}.',
});
