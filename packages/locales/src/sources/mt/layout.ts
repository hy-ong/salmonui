// Maltese text of the @salmonui/layout families. The panel name comes before
// a colon, so the participles need not agree with it.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ibdel id-daqs',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pannell',
  instructions:
    'Agħfas Enter jew Space biex terfa’ l-pannell. Il-vleġeġ iċaqilquh, Shift mal-vleġeġ ibiddel id-daqs tiegħu, Enter jew Space iqiegħduh, Escape jikkanċella.',
  grabbed: '{label}: merfugħ fir-ringiela {row}, kolonna {column}.',
  moved: '{label}: imċaqlaq għar-ringiela {row}, kolonna {column}.',
  resized: '{label}: daqs ġdid {width} × {height}.',
  dropped: '{label}: imqiegħed fir-ringiela {row}, kolonna {column}.',
  cancelled: '{label}: lura fir-ringiela {row}, kolonna {column}.',
});
