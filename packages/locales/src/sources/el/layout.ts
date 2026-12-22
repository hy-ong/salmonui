// Greek (monotonic) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Αντιγραφή',
  copied: 'Αντιγράφηκε',
  expand: 'Ανάπτυξη',
  collapse: 'Σύμπτυξη',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Αλλαγή μεγέθους',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'πλαίσιο',
  instructions: 'Πατήστε Enter ή το πλήκτρο διαστήματος για να πιάσετε το πλαίσιο. Τα πλήκτρα βέλους το μετακινούν, το Shift με τα πλήκτρα βέλους αλλάζει το μέγεθός του, το Enter ή το πλήκτρο διαστήματος το αποθέτει, το Escape ακυρώνει.',
  grabbed: 'Πιάστηκε: {label}, γραμμή {row}, στήλη {column}.',
  moved: 'Μετακίνηση: {label}, γραμμή {row}, στήλη {column}.',
  resized: 'Αλλαγή μεγέθους: {label}, {width} επί {height}.',
  dropped: 'Απόθεση: {label}, γραμμή {row}, στήλη {column}.',
  cancelled: 'Επιστροφή: {label}, γραμμή {row}, στήλη {column}.',
});
