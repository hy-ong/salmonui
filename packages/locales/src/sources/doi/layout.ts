// Dogri text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदलो',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पैनल',
  instructions: 'पैनल चुक्कने आस्तै Enter जां Space दबाओ। ऐरो कुंजियें कन्नै एह् सरकदा ऐ, Shift ते ऐरो कुंजियें कन्नै इसदा आकार बदलदा ऐ, Enter जां Space कन्नै एह् रखोंदा ऐ, ते Escape कन्नै रद्द होंदा ऐ।',
  grabbed: 'चुक्केआ गेआ: {label}। पंगती {row}, कालम {column}।',
  moved: 'सरकाया गेआ: {label}। पंगती {row}, कालम {column}।',
  resized: 'आकार बदलेआ गेआ: {label}। {width} × {height}।',
  dropped: 'रक्खेआ गेआ: {label}। पंगती {row}, कालम {column}।',
  cancelled: 'बापस आया: {label}। पंगती {row}, कालम {column}।',
});
