// Turkmen text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Maglumat ýok',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ölçegini üýtget',
  collapsePane: 'Ýygna',
  expandPane: 'Giňelt',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Paneli tutmak üçin Enter ýa-da Space düwmesine basyň. Peýkam düwmeleri paneli süýşürýär, Shift bilen peýkam düwmeleri ölçegini üýtgedýär, Enter ýa-da Space paneli goýýar, Escape hereketi ýatyrýar.',
  grabbed: 'Tutuldy: {label}. Setir {row}, sütün {column}.',
  moved: 'Süýşürildi: {label}. Setir {row}, sütün {column}.',
  resized: 'Ölçegi üýtgedildi: {label}. Täze ölçegi: {width} × {height}.',
  dropped: 'Goýuldy: {label}. Setir {row}, sütün {column}.',
  cancelled: 'Öňki ornuna gaýtaryldy: {label}. Setir {row}, sütün {column}.',
});
