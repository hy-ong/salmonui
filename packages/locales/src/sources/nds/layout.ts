// Low German text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Grött ännern',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Paneel',
  instructions:
    'Drück Enter oder de Spatietast, üm dat Paneel optonehmen. Piltasten verschuuvt dat, Shift mit Piltasten ännert de Grött, Enter oder de Spatietast leggt dat af, Escape breekt af.',
  grabbed: '{label}: opnahmen in Reeg {row}, Kolumn {column}.',
  moved: '{label}: verschoven na Reeg {row}, Kolumn {column}.',
  resized: '{label}: nieg Grött {width} × {height}.',
  dropped: '{label}: afleggt in Reeg {row}, Kolumn {column}.',
  cancelled: '{label}: wedder in Reeg {row}, Kolumn {column}.',
});
