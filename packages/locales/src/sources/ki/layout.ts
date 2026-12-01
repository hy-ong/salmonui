// Kikuyu (Gĩkũyũ) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cenjia ũnene',
});

// The sentences name the panel (kĩbaũ, class 7) so the verbs agree with it.
export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'kĩbaũ',
  instructions: 'Hũra Enter kana Space nĩguo ũnyiite kĩbaũ. Batani cia mĩguĩ nĩ igũkĩthamia, Shift hamwe na batani cia mĩguĩ nĩ igũcenjia ũnene wakĩo, Enter kana Space nĩ igũkĩiga thĩ, Escape nĩ ĩgũtiga.',
  grabbed: 'Kĩbaũ kĩanyiitwo: {label}, mũhari {row}, gĩtugĩ {column}.',
  moved: 'Kĩbaũ gĩathamio: {label}, mũhari {row}, gĩtugĩ {column}.',
  resized: 'Ũnene wa kĩbaũ wacenjio: {label}, {width} × {height}.',
  dropped: 'Kĩbaũ kĩaigwo thĩ: {label}, mũhari {row}, gĩtugĩ {column}.',
  cancelled: 'Kĩbaũ gĩacookio: {label}, mũhari {row}, gĩtugĩ {column}.',
});
