// Konkani (Devanagari) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'डेटा ना',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदलात',
  collapsePane: 'आंखडायात',
  expandPane: 'विस्तार करात',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पॅनल',
  instructions: 'पॅनल उखलपाक Enter वा Space दामात. बाणाच्यो कळो तें हालयतात, Shift आनी बाणाच्यो कळो ताचो आकार बदलतात, Enter वा Space तें सोडटा, Escape रद्द करता.',
  grabbed: 'उखल्लें: {label}. ओळ {row}, स्तंभ {column}.',
  moved: 'हालयलें: {label}. ओळ {row}, स्तंभ {column}.',
  resized: '{label}: नवो आकार {width} × {height}.',
  dropped: 'सोडलें: {label}. ओळ {row}, स्तंभ {column}.',
  cancelled: 'मूळ सुवातेर परत हाडलें: {label}. ओळ {row}, स्तंभ {column}.',
});
