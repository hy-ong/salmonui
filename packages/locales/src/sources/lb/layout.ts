// Luxembourgish (Lëtzebuergesch) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Gréisst änneren',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Panel',
  instructions:
    'Dréckt Enter oder Espace, fir de Panel opzehuelen. D’Feiltaste verréckelen en, Shift mat de Feiltaste ännert d’Gréisst, Enter oder Espace setzt en of, Escape brécht of.',
  grabbed: 'Opgeholl: {label}, Zeil {row}, Kolonn {column}.',
  moved: 'Verréckelt: {label}, Zeil {row}, Kolonn {column}.',
  resized: 'Gréisst geännert: {label}, {width} × {height}.',
  dropped: 'Ofgesat: {label}, Zeil {row}, Kolonn {column}.',
  cancelled: 'Zréckgesat: {label}, Zeil {row}, Kolonn {column}.',
});
