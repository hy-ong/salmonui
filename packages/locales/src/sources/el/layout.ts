// Greek (monotonic) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Αντιγραφή',
  copied: 'Αντιγράφηκε',
  expand: 'Ανάπτυξη',
  collapse: 'Σύμπτυξη',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Δεν υπάρχουν δεδομένα',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Αλλαγή μεγέθους',
  collapsePane: 'Σύμπτυξη',
  expandPane: 'Ανάπτυξη',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Προεπισκόπηση',
  close: 'Κλείσιμο',
  previous: 'Προηγούμενο',
  next: 'Επόμενο',
  zoomIn: 'Μεγέθυνση',
  zoomOut: 'Σμίκρυνση',
  rotateLeft: 'Περιστροφή αριστερά',
  rotateRight: 'Περιστροφή δεξιά',
  flipHorizontal: 'Οριζόντια αναστροφή',
  flipVertical: 'Κατακόρυφη αναστροφή',
  reset: 'Επαναφορά',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Επιτυχία',
  error: 'Σφάλμα',
  info: 'Πληροφορίες',
  warning: 'Προειδοποίηση',
  notFound: 'Η σελίδα δεν βρέθηκε',
  forbidden: 'Δεν επιτρέπεται η πρόσβαση',
  serverError: 'Σφάλμα διακομιστή',
});
