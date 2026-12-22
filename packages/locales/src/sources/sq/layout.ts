// Albanian text of the @salmonui/layout families. Panel names stand before a
// colon, so nothing agrees with them.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nuk ka të dhëna',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ndrysho madhësinë',
  collapsePane: 'Palos',
  expandPane: 'Zgjero',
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
