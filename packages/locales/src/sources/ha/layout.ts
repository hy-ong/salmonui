// Hausa text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kwafa',
  copied: 'An kwafa',
  expand: 'Faɗaɗa',
  collapse: 'Naɗe',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Babu bayanai',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Sauya girma',
  collapsePane: 'Naɗe',
  expandPane: 'Faɗaɗa',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'allo',
  instructions: 'Danna Enter ko Space don ɗaukar allon. Maɓallan kibiya suna matsar da shi, Shift tare da maɓallan kibiya suna sauya girmansa, Enter ko Space yana sauke shi, Escape yana sokewa.',
  grabbed: 'An ɗauki {label} a jere na {row}, ginshiƙi na {column}.',
  moved: 'An matsar da {label} zuwa jere na {row}, ginshiƙi na {column}.',
  resized: 'Sabon girman {label}: {width} × {height}.',
  dropped: 'An sauke {label} a jere na {row}, ginshiƙi na {column}.',
  cancelled: 'An mayar da {label} zuwa jere na {row}, ginshiƙi na {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Samfoti',
  close: 'Rufe',
  previous: 'Na baya',
  next: 'Na gaba',
  zoomIn: 'Zuƙo kusa',
  zoomOut: 'Zuƙa nesa',
  rotateLeft: 'Juya hagu',
  rotateRight: 'Juya dama',
  flipHorizontal: 'Kifa a kwance',
  flipVertical: 'Kifa a tsaye',
  reset: 'Mayar da na farko',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Nasara',
  error: 'Kuskure',
  info: 'Bayani',
  warning: 'Gargaɗi',
  notFound: 'Ba a samu shafin ba',
  forbidden: 'An hana shiga',
  serverError: 'Kuskuren sabar',
});
