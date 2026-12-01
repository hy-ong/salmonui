// Bashkir text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ҙурлыҡты үҙгәртеү',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панелде алыу өсөн Enter йәки Space төймәһенә баҫығыҙ. Уҡ төймәләре уны күсерә, Shift менән уҡ төймәләре ҙурлығын үҙгәртә, Enter йәки Space ҡуя, Escape баш тарта.',
  grabbed: '{label} алынды: юл {row}, бағана {column}.',
  moved: '{label} күсерелде: юл {row}, бағана {column}.',
  resized: '{label}, яңы ҙурлыҡ: {width} × {height}.',
  dropped: '{label} ҡуйылды: юл {row}, бағана {column}.',
  cancelled: '{label} кире ҡайтарылды: юл {row}, бағана {column}.',
});
