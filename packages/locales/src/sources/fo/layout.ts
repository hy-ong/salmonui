// Faroese text of the @salmonui/layout families. Panel names may have any
// gender, so the announcements use "label: name".
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Broyt stødd',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions:
    'Trýst á Enter ella millumrúmsknøttin fyri at taka panelið upp. Pílaknøttarnir flyta tað, Shift við pílaknøttunum broytir støddina, Enter ella millumrúmsknøtturin sleppir tí, og Escape angrar.',
  grabbed: 'Tikið upp: {label}, rað {row}, kolonna {column}.',
  moved: 'Flutt: {label}, rað {row}, kolonna {column}.',
  resized: 'Stødd broytt: {label}, {width} × {height}.',
  dropped: 'Slept: {label}, rað {row}, kolonna {column}.',
  cancelled: 'Aftur á stað: {label}, rað {row}, kolonna {column}.',
});
