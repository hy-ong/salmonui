// Icelandic text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Afrita',
  copied: 'Afritað',
  expand: 'Fella út',
  collapse: 'Fella saman',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Breyta stærð',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'spjald',
  instructions: 'Ýttu á Enter eða bilslá til að taka spjaldið upp. Örvalyklar færa það, Shift með örvalyklum breytir stærð þess, Enter eða bilslá sleppir því og Escape hættir við.',
  grabbed: '{label}: tekið upp í röð {row}, dálki {column}.',
  moved: '{label}: fært í röð {row}, dálk {column}.',
  resized: '{label}: stærð breytt í {width} × {height}.',
  dropped: '{label}: sleppt í röð {row}, dálki {column}.',
  cancelled: '{label}: fært aftur í röð {row}, dálk {column}.',
});
