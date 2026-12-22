// Norwegian Nynorsk text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopier',
  copied: 'Kopiert',
  expand: 'Fald ut',
  collapse: 'Fald saman',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Endre storleik',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Trykk Enter eller mellomrom for å ta opp panelet. Flytt det med piltastane, endre storleiken med Shift og piltastane, slepp det med Enter eller mellomrom, og avbryt med Escape.',
  grabbed: 'Teke opp: {label}. Rad {row}, kolonne {column}.',
  moved: '{label} er flytta til rad {row}, kolonne {column}.',
  resized: '{label}: Storleiken er endra til {width} × {height}.',
  dropped: 'Sleppt: {label}. Rad {row}, kolonne {column}.',
  cancelled: '{label} er flytta tilbake til rad {row}, kolonne {column}.',
});
