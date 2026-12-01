// Old Prussian (revived) text of the @salmonui/kanban families.
// Plural forms: `one` (1, 21, 31...) takes the singular, `zero` (0, 10-20,
// 30...) and `other` take the plural.
import type { LocalePack } from '../../locale-pack.js';

export const kanban: LocalePack['kanban'] = /* @__PURE__ */ Object.freeze({
  board: 'lentā',
  card: 'kārti',
  count: { zero: '{count} kārtis', one: '{count} kārti', other: '{count} kārtis' },
  limitMin: 'Mas. {min}',
  limitMax: 'Daūg. {max}',
  overLimit: {
    zero: '{column}: daūgis kāigi rūbiks {max} ({count} kārtis)',
    one: '{column}: daūgis kāigi rūbiks {max} ({count} kārti)',
    other: '{column}: daūgis kāigi rūbiks {max} ({count} kārtis)',
  },
  underLimit: {
    zero: '{column}: massais kāigi rūbiks {min} ({count} kārtis)',
    one: '{column}: massais kāigi rūbiks {min} ({count} kārti)',
    other: '{column}: massais kāigi rūbiks {min} ({count} kārtis)',
  },
  collapse: 'Uzwērt: {column}',
  expand: 'Etwērt: {column}',
  addCard: { withLane: 'Pridāt kārtin: {column}, {lane}', withoutLane: 'Pridāt kārtin: {column}' },
  cellLabel: {
    zero: '{column}: {cards}',
    one: '{column}: {cards}',
    other: '{column}: {cards}',
  },
  cellLabelLane: {
    zero: '{column}, {lane}: {cards}',
    one: '{column}, {lane}: {cards}',
    other: '{column}, {lane}: {cards}',
  },
  cellLabelGroup: {
    zero: '{group} – {column}: {cards}',
    one: '{group} – {column}: {cards}',
    other: '{group} – {column}: {cards}',
  },
  cellLabelGroupLane: {
    zero: '{group} – {column}, {lane}: {cards}',
    one: '{group} – {column}, {lane}: {cards}',
    other: '{group} – {column}, {lane}: {cards}',
  },
  add: 'Pridāt kārtin',
  unassigned: 'Ni pridātan',
  empty: 'Niainas kārtis',
  loading: 'Pakrāusnā…',
  loadError: 'Ni mazīngi pakrāut kārtins',
  writeError: 'Pomaīnisna ni mazēi būt pakūnsta',
  dragInstructions: 'Spaūdaiti Space, kai imtun. Strēlis pernes, Space etlaīsta, Escape etwerpa.',
  lifted: 'Imta kārti: {card}. {position}',
  position: {
    withLane: {
      zero: '{column}, {lane}, dāiktan {index} is {count}',
      one: '{column}, {lane}, dāiktan {index} is {count}',
      other: '{column}, {lane}, dāiktan {index} is {count}',
    },
    withoutLane: {
      zero: '{column}, dāiktan {index} is {count}',
      one: '{column}, dāiktan {index} is {count}',
      other: '{column}, dāiktan {index} is {count}',
    },
  },
  dropped: 'Etlaīsta kārti: {card}. {position}',
  cancelled: 'Pernesisna etwerpta, {card} ast atpakkan',
  columnPicker: 'Stulps',
  moveColumn: 'Pernest stulpan: {column}',
  columnMoved: {
    zero: '{column} pernests prei dāiktan {index} is {count}',
    one: '{column} pernests prei dāiktan {index} is {count}',
    other: '{column} pernests prei dāiktan {index} is {count}',
  },
  editTitle: 'Pomaīnint kārtin',
  newTitle: 'Naunā kārti',
  save: 'Pakūnst',
  cancel: 'Etwerpt',
  delete: 'Istrīnt',
  required: '{label}: turri būt ēnpeisāts',
  fieldHeader: 'Tītulis',
  fieldContent: 'Apeisāsna',
  fieldColumn: 'Stulps',
  fieldSwimlane: 'Jūsta',
});
