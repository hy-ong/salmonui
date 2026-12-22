// Filipino text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopyahin',
  copied: 'Nakopya na',
  expand: 'I-expand',
  collapse: 'I-collapse',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Walang data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Baguhin ang laki',
  collapsePane: 'I-collapse',
  expandPane: 'I-expand',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Pindutin ang Enter o Space para damputin ang panel. Inililipat ito ng mga arrow key, binabago ng Shift at mga arrow key ang laki nito, ibinababa ito ng Enter o Space, nagkakansela ang Escape.',
  grabbed: 'Dinampot ang {label} sa row {row}, column {column}.',
  moved: 'Inilipat ang {label} sa row {row}, column {column}.',
  resized: 'Binago ang laki ng {label} sa {width} × {height}.',
  dropped: 'Ibinaba ang {label} sa row {row}, column {column}.',
  cancelled: 'Ibinalik ang {label} sa row {row}, column {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Preview',
  close: 'Isara',
  previous: 'Nakaraan',
  next: 'Susunod',
  zoomIn: 'Mag-zoom in',
  zoomOut: 'Mag-zoom out',
  rotateLeft: 'I-rotate pakaliwa',
  rotateRight: 'I-rotate pakanan',
  flipHorizontal: 'I-flip nang pahalang',
  flipVertical: 'I-flip nang patayo',
  reset: 'I-reset',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Tagumpay',
  error: 'Error',
  info: 'Impormasyon',
  warning: 'Babala',
  notFound: 'Hindi nahanap ang page',
  forbidden: 'Tinanggihan ang access',
  serverError: 'Error sa server',
});
