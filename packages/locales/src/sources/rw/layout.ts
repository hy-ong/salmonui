// Kinyarwanda text of the @salmonui/layout families. Panel labels follow
// "Igice" so that the verbs agree with it (class 7: cyimuwe).

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Hindura ingano',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'igice',
  instructions: "Kanda Enter cyangwa Space kugira ngo uterure igice. Utwambi turacyimura, Shift n'utwambi bihindura ingano yacyo, Enter cyangwa Space birashyira hasi, Escape irahagarika.",
  grabbed: 'Igice {label} cyateruwe ku murongo {row}, inkingi {column}.',
  moved: 'Igice {label} cyimuriwe ku murongo {row}, inkingi {column}.',
  resized: "Ingano y'igice {label} yahinduwe: {width} × {height}.",
  dropped: 'Igice {label} cyashyizwe ku murongo {row}, inkingi {column}.',
  cancelled: 'Igice {label} cyasubijwe ku murongo {row}, inkingi {column}.',
});
