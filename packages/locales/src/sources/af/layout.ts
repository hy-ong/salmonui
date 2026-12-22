// Afrikaans text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopieer',
  copied: 'Gekopieer',
  expand: 'Vou uit',
  collapse: 'Vou in',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Geen data nie',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Verander grootte',
  collapsePane: 'Vou in',
  expandPane: 'Vou uit',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paneel',
  instructions: 'Druk Enter of die spasiebalk om die paneel op te tel. Pyltjiesleutels skuif dit, Shift met die pyltjiesleutels verander die grootte, Enter of die spasiebalk sit dit neer, Escape kanselleer.',
  grabbed: '{label} opgetel by ry {row}, kolom {column}.',
  moved: '{label} geskuif na ry {row}, kolom {column}.',
  resized: 'Grootte van {label} verander na {width} by {height}.',
  dropped: '{label} neergesit by ry {row}, kolom {column}.',
  cancelled: '{label} teruggeplaas by ry {row}, kolom {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Voorskou',
  close: 'Maak toe',
  previous: 'Vorige',
  next: 'Volgende',
  zoomIn: 'Zoem in',
  zoomOut: 'Zoem uit',
  rotateLeft: 'Draai links',
  rotateRight: 'Draai regs',
  flipHorizontal: 'Keer horisontaal om',
  flipVertical: 'Keer vertikaal om',
  reset: 'Stel terug',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Sukses',
  error: 'Fout',
  info: 'Inligting',
  warning: 'Waarskuwing',
  notFound: 'Bladsy nie gevind nie',
  forbidden: 'Toegang geweier',
  serverError: 'Bedienerfout',
});
