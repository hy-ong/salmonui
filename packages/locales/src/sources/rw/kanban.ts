// Kinyarwanda text of the @salmonui/kanban families. Kinyarwanda has only the
// plural form "other"; "=1" gives the singular (ikarita 1, amakarita 2).
// Column names are introduced by "Inkingi" so that the verbs agree with it.

import type { LocalePack } from '../../locale-pack.js';

export const kanban: LocalePack['kanban'] = /* @__PURE__ */ Object.freeze({
  board: 'ikibaho',
  card: 'ikarita',
  count: { '=1': 'Ikarita 1', other: 'Amakarita {count}' },
  limitMin: 'Nibura {min}',
  limitMax: 'Ntarengwa {max}',
  overLimit: {
    '=1': 'Inkingi {column} irenze umubare ntarengwa wa {max} (ikarita 1)',
    other: 'Inkingi {column} irenze umubare ntarengwa wa {max} (amakarita {count})',
  },
  underLimit: {
    '=1': "Inkingi {column} iri munsi y'umubare muto wa {min} (ikarita 1)",
    other: "Inkingi {column} iri munsi y'umubare muto wa {min} (amakarita {count})",
  },
  collapse: 'Hina {column}',
  expand: 'Fungura {column}',
  addCard: { other: 'Ongeraho ikarita muri {column}' },
  cellLabel: { other: '{column}, {cards}' },
  cellLabelLane: { other: '{column}, {lane}, {cards}' },
  cellLabelGroup: { other: '{group}: {column}, {cards}' },
  cellLabelGroupLane: { other: '{group}: {column}, {lane}, {cards}' },
  add: 'Ongeraho ikarita',
  unassigned: 'Ntibyahawe umuntu',
  empty: 'Nta makarita',
  loading: 'Birimo gupakirwa…',
  loadError: 'Amakarita ntiyashoboye gupakirwa',
  writeError: 'Impinduka ntiyashoboye kubikwa',
  dragInstructions: 'Kanda Space kugira ngo uterure. Utwambi turimura, Space irashyira hasi, Escape irahagarika.',
  lifted: 'Byateruwe: {card}. {position}',
  position: { other: '{column}{lane}, umwanya {index} kuri {count}' },
  dropped: 'Byashyizwe hasi: {card}. {position}',
  cancelled: 'Kwimura byahagaritswe; byasubijwe aho byari biri: {card}',
  columnPicker: 'Inkingi',
  moveColumn: 'Imura inkingi {column}',
  columnMoved: { other: 'Inkingi {column} yimuriwe ku mwanya {index} kuri {count}' },
  editTitle: 'Hindura ikarita',
  newTitle: 'Ikarita nshya',
  save: 'Bika',
  cancel: 'Hagarika',
  delete: 'Siba',
  required: '{label}: uyu mwanya ugomba kuzuzwa',
  fieldHeader: 'Umutwe',
  fieldContent: 'Ibisobanuro',
  fieldColumn: 'Inkingi',
  fieldSwimlane: 'Umuhora',
});
