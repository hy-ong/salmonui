// Sanskrit text of the @salmonui/layout families. The panel label follows
// "फलकम्" (unchanged before the placeholder), so no word agrees with it.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकारपरिवर्तनम्',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'फलकम्',
  instructions: 'फलकग्रहणाय Enter अथवा Space नुद्यताम्। बाणकुञ्चिकाः फलकं सारयन्ति, Shift-बाणकुञ्चिकाभिस्तस्याकारः परिवर्त्यते, Enter अथवा Space स्थापयति, Escape निरस्यति।',
  grabbed: 'फलकम् {label} गृहीतम् — पङ्क्तिः {row}, स्तम्भः {column}।',
  moved: 'फलकम् {label} सारितम् — पङ्क्तिः {row}, स्तम्भः {column}।',
  resized: 'फलकम् {label} — नूतनाकारः {width} × {height}।',
  dropped: 'फलकम् {label} स्थापितम् — पङ्क्तिः {row}, स्तम्भः {column}।',
  cancelled: 'फलकम् {label} पूर्वस्थानं नीतम् — पङ्क्तिः {row}, स्तम्भः {column}।',
});
