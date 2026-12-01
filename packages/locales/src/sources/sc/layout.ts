// Sardinian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Muda sa mannària',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pannellu',
  instructions: 'Preme Enter o Ispàtziu pro leare su pannellu. Sas fritzas lu tramudant, Shift cun sas fritzas nde mudat sa mannària, Enter o Ispàtziu lu ponent, Esc annullat.',
  grabbed: 'Leadu: {label}. Riga {row}, colunna {column}.',
  moved: 'Tramudadu: {label}. Riga {row}, colunna {column}.',
  resized: 'Mannària mudada: {label}. Mannària noa: {width} × {height}.',
  dropped: 'Postu: {label}. Riga {row}, colunna {column}.',
  cancelled: 'Torradu a su logu suo: {label}. Riga {row}, colunna {column}.',
});
