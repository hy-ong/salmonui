// Albanian text of the @salmonui/layout families. Panel names stand before a
// colon, so nothing agrees with them.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopjo',
  copied: 'U kopjua',
  expand: 'Zgjero',
  collapse: 'Palos',
});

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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Pamja paraprake',
  close: 'Mbyll',
  previous: 'E mëparshmja',
  next: 'Tjetra',
  zoomIn: 'Zmadho',
  zoomOut: 'Zvogëlo',
  rotateLeft: 'Rrotullo majtas',
  rotateRight: 'Rrotullo djathtas',
  flipHorizontal: 'Pasqyro horizontalisht',
  flipVertical: 'Pasqyro vertikalisht',
  reset: 'Rivendos',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Sukses',
  error: 'Gabim',
  info: 'Informacion',
  warning: 'Paralajmërim',
  notFound: 'Faqja nuk u gjet',
  forbidden: 'Qasja u refuzua',
  serverError: 'Gabim i serverit',
});
