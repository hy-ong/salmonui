// Old Prussian (revived) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Pomaīnint debīkumu',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'lentā',
  instructions: 'Spaūdaiti Enter anga Space, kai imtun lentan. Strēlis pernes, Shift sen strēlimans pomaīni debīkumu, Enter anga Space etlaīsta, Escape etwerpa.',
  grabbed: '{label} imts: rīnda {row}, stulps {column}.',
  moved: '{label} pernests: rīnda {row}, stulps {column}.',
  resized: '{label}: nauns debīkumas {width} × {height}.',
  dropped: '{label} etlaīsts: rīnda {row}, stulps {column}.',
  cancelled: '{label} ast atpakkan: rīnda {row}, stulps {column}.',
});
