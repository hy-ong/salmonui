// West Frisian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Grutte feroarje',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paniel',
  instructions: 'Druk op Enter of Spaasje om it paniel op te pakken. Pylktoetsen ferpleatse it, Shift mei de pylktoetsen feroaret de grutte, Enter of Spaasje set it del, Escape annulearret.',
  grabbed: '{label} oppakt op rige {row}, kolom {column}.',
  moved: '{label} ferpleatst nei rige {row}, kolom {column}.',
  resized: 'Grutte fan {label} feroare nei {width} by {height}.',
  dropped: '{label} delset op rige {row}, kolom {column}.',
  cancelled: '{label} weromset nei rige {row}, kolom {column}.',
});
