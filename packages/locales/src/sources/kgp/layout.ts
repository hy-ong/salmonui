// Kaingang text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Tamanho',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'painel',
  instructions: 'Painel pegar: Enter ketũmỹr Space. Seta ag: mover. Shift kar seta ag: tamanho. Enter ketũmỹr Space: soltar. Escape: cancelar.',
  grabbed: 'Painel pegar ja: {label}, linha {row}, coluna {column}.',
  moved: 'Painel mover ja: {label}, linha {row}, coluna {column}.',
  resized: 'Painel tamanho tag: {label}, {width} × {height}.',
  dropped: 'Painel soltar ja: {label}, linha {row}, coluna {column}.',
  cancelled: 'Painel kãtĩ ja: {label}, linha {row}, coluna {column}.',
});
