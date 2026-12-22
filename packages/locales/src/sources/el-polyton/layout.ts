// Greek (polytonic) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Ἀντιγραφή',
  copied: 'Ἀντιγράφηκε',
  expand: 'Ἀνάπτυξη',
  collapse: 'Σύμπτυξη',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ἀλλαγὴ μεγέθους',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'πλαίσιο',
  instructions: 'Πατῆστε Enter ἢ τὸ πλῆκτρο διαστήματος γιὰ νὰ πιάσετε τὸ πλαίσιο. Τὰ πλῆκτρα βέλους τὸ μετακινοῦν, τὸ Shift μὲ τὰ πλῆκτρα βέλους ἀλλάζει τὸ μέγεθός του, τὸ Enter ἢ τὸ πλῆκτρο διαστήματος τὸ ἀποθέτει, τὸ Escape ἀκυρώνει.',
  grabbed: 'Πιάστηκε: {label}, γραμμὴ {row}, στήλη {column}.',
  moved: 'Μετακίνηση: {label}, γραμμὴ {row}, στήλη {column}.',
  resized: 'Ἀλλαγὴ μεγέθους: {label}, {width} ἐπὶ {height}.',
  dropped: 'Ἀπόθεση: {label}, γραμμὴ {row}, στήλη {column}.',
  cancelled: 'Ἐπιστροφή: {label}, γραμμὴ {row}, στήλη {column}.',
});
