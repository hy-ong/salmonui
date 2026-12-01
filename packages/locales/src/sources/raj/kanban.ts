// Rajasthani text of the @salmonui/kanban families (Devanagari, Marwari-based
// standard). Rajasthani has no plural forms in CLDR; कार्ड stays the same
// after any number.

import type { LocalePack } from '../../locale-pack.js';

export const kanban: LocalePack['kanban'] = /* @__PURE__ */ Object.freeze({
  board: 'बोर्ड',
  card: 'कार्ड',
  count: { other: '{count} कार्ड' },
  limitMin: 'कम सूं कम {min}',
  limitMax: 'बेसी सूं बेसी {max}',
  overLimit: { other: '{column} आपरी हद {max} सूं बेसी है ({count} कार्ड)' },
  underLimit: { other: '{column} आपरी न्यूनतम हद {min} सूं कम है ({count} कार्ड)' },
  collapse: '{column} समेटो',
  expand: '{column} खोलो',
  addCard: {
    withLane: { other: '{column}, {lane} में कार्ड जोड़ो' },
    withoutLane: { other: '{column} में कार्ड जोड़ो' },
  },
  cellLabel: { other: '{column}, {cards}' },
  cellLabelLane: { other: '{column}, {lane}, {cards}' },
  cellLabelGroup: { other: '{group}: {column}, {cards}' },
  cellLabelGroupLane: { other: '{group}: {column}, {lane}, {cards}' },
  add: 'कार्ड जोड़ो',
  unassigned: 'किणी नै कोनी सूंप्यो',
  empty: 'कोई कार्ड कोनी',
  loading: 'लोड हो रह्यो है…',
  loadError: 'कार्ड लोड कोनी हो सक्या',
  writeError: 'बदळाव सेव कोनी हो सक्यो',
  dragInstructions: 'उठावण सारू Space दबावो। तीर वाळी कुंजियां सरकावै, Space छोडै, Escape रद्द करै।',
  lifted: '{card} उठायो। {position}',
  position: {
    withLane: { other: '{column}, {lane}, {count} मांय सूं जगां {index}' },
    withoutLane: { other: '{column}, {count} मांय सूं जगां {index}' },
  },
  dropped: '{card} छोड्यो। {position}',
  cancelled: 'सरकावणो रद्द हुयो, {card} पाछो आयो',
  columnPicker: 'कॉलम',
  moveColumn: 'कॉलम {column} सरकावो',
  columnMoved: { other: '{column} {count} मांय सूं जगां {index} पर सरकायो' },
  editTitle: 'कार्ड सुधारो',
  newTitle: 'नुवो कार्ड',
  save: 'सेव करो',
  cancel: 'रद्द करो',
  delete: 'मेटो',
  required: '{label} जरूरी है',
  fieldHeader: 'सिरैनांव',
  fieldContent: 'ब्यौरो',
  fieldColumn: 'कॉलम',
  fieldSwimlane: 'लेन',
});
