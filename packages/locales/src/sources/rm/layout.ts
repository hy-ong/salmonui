// Romansh (Rumantsch Grischun) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Midar la grondezza',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Smatga Enter u la tasta da spazi per prender il panel. Las tastas da flizza al spostan, Shift cun las tastas da flizza mida sia grondezza, Enter u la tasta da spazi al depona, Escape interrumpa.',
  grabbed: 'Prendì: {label}, lingia {row}, colonna {column}.',
  moved: 'Spustà: {label}, lingia {row}, colonna {column}.',
  resized: 'Grondezza midada: {label}, {width} × {height}.',
  dropped: 'Deponì: {label}, lingia {row}, colonna {column}.',
  cancelled: 'Returnà: {label}, lingia {row}, colonna {column}.',
});
