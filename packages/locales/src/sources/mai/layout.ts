// Maithili text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदलू',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पैनल',
  instructions: 'पैनल उठएबाक लेल Enter वा Space दबाउ। तीर कुंजीसँ ओकरा ससारू, Shift सँग तीर कुंजीसँ आकार बदलू, Enter वा Space सँ राखू, Escape सँ रद्द करू।',
  grabbed: '{label} उठाओल गेल: पंक्ति {row}, स्तम्भ {column}।',
  moved: '{label} ससारल गेल: पंक्ति {row}, स्तम्भ {column}।',
  resized: '{label}: नव आकार {width} × {height}।',
  dropped: '{label} राखल गेल: पंक्ति {row}, स्तम्भ {column}।',
  cancelled: '{label} घुरि आएल: पंक्ति {row}, स्तम्भ {column}।',
});
