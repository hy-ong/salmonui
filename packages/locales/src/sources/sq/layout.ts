// Albanian text of the @salmonui/layout families. Panel names stand before a
// colon, so nothing agrees with them.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopjo',
  copied: 'U kopjua',
  expand: 'Zgjero',
  collapse: 'Palos',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ndrysho madhësinë',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions:
    'Shtypni Enter ose tastin e hapësirës për ta marrë panelin. Tastet me shigjeta e zhvendosin, Shift me tastet me shigjeta ia ndryshon madhësinë, Enter ose tasti i hapësirës e lëshon, Escape e anulon.',
  grabbed: '{label}: u mor në rreshtin {row}, kolona {column}.',
  moved: '{label}: u zhvendos në rreshtin {row}, kolona {column}.',
  resized: '{label}: madhësia e re {width} × {height}.',
  dropped: '{label}: u lëshua në rreshtin {row}, kolona {column}.',
  cancelled: '{label}: u kthye në rreshtin {row}, kolona {column}.',
});
