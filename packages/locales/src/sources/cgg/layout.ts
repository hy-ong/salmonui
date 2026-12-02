// Chiga (Rukiga) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Hindura obunene',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ekicweka',
  instructions: 'Nyiga Enter nari Space kwimutsya ekicweka. Emyambi nejunjura, Shift n’emyambi nibihindura obunene, Enter nari Space nibita ahansi, Escape neesazamu.',
  grabbed: '{label}: kyimutsiibwe, omurongo {row}, ekikondo {column}.',
  moved: '{label}: kyajunjuzirwe, omurongo {row}, ekikondo {column}.',
  resized: '{label}: obunene obuhyaka {width} × {height}.',
  dropped: '{label}: kyateirwe ahansi, omurongo {row}, ekikondo {column}.',
  cancelled: '{label}: kyagarukire, omurongo {row}, ekikondo {column}.',
});
