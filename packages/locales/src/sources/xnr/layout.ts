// Kangri text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'साइज़ बदला',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पैनल',
  instructions: 'पैनल चुक्कणे ताईं Enter या Space दबा। तीर वाळियां कुंजियां नैं एह सरकदा, Shift कने तीर वाळियां कुंजियां नैं साइज़ बदलदा, Enter या Space नैं थल्ले रखोंदा, Escape नैं रद्द होंदा।',
  grabbed: 'चुक्केया: {label}, पंगत {row}, कालम {column}।',
  moved: 'सरकेया: {label}, पंगत {row}, कालम {column}।',
  resized: 'साइज़ बदलेया: {label}, {width} × {height}।',
  dropped: 'रखेया: {label}, पंगत {row}, कालम {column}।',
  cancelled: 'वापस गेया: {label}, पंगत {row}, कालम {column}।',
});
