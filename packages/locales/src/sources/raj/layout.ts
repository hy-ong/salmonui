// Rajasthani text of the @salmonui/layout families (Devanagari, Marwari-based
// standard).

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदळो',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पैनल',
  instructions: 'पैनल उठावण सारू Enter या Space दबावो। तीर वाळी कुंजियां इणनै सरकावै, Shift साथै तीर वाळी कुंजियां आकार बदळै, Enter या Space छोडै, Escape रद्द करै।',
  grabbed: '{label} पंगत {row}, कॉलम {column} पर उठायो।',
  moved: '{label} पंगत {row}, कॉलम {column} पर सरकायो।',
  resized: '{label} रो आकार {width} × {height} हुयो।',
  dropped: '{label} पंगत {row}, कॉलम {column} पर छोड्यो।',
  cancelled: '{label} पंगत {row}, कॉलम {column} पर पाछो आयो।',
});
