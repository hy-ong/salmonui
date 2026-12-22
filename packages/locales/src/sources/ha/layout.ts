// Hausa text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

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
