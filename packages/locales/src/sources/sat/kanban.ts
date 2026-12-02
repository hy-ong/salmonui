// Santali (Ol Chiki) text of the @salmonui/kanban families. Santali plural
// categories are one, two and other; counted nouns do not change. Key names
// (Space, Escape) stay as printed on the keys.

import type { LocalePack } from '../../locale-pack.js';

export const kanban: LocalePack['kanban'] = /* @__PURE__ */ Object.freeze({
  board: 'ᱵᱚᱨᱰ',
  card: 'ᱠᱟᱨᱰ',
  count: { one: '{count} ᱠᱟᱨᱰ', two: '{count} ᱠᱟᱨᱰ', other: '{count} ᱠᱟᱨᱰ' },
  limitMin: 'ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {min}',
  limitMax: 'ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {max}',
  overLimit: {
    one: '{column}: ᱥᱤᱢᱟᱹ ᱯᱟᱨ ᱮᱱᱟ, ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {max} ({count} ᱠᱟᱨᱰ)',
    two: '{column}: ᱥᱤᱢᱟᱹ ᱯᱟᱨ ᱮᱱᱟ, ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {max} ({count} ᱠᱟᱨᱰ)',
    other: '{column}: ᱥᱤᱢᱟᱹ ᱯᱟᱨ ᱮᱱᱟ, ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {max} ({count} ᱠᱟᱨᱰ)',
  },
  underLimit: {
    one: '{column}: ᱠᱚᱢ ᱥᱤᱢᱟᱹ ᱵᱟᱝ ᱥᱮᱴᱮᱨ ᱟᱠᱟᱱᱟ, ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {min} ({count} ᱠᱟᱨᱰ)',
    two: '{column}: ᱠᱚᱢ ᱥᱤᱢᱟᱹ ᱵᱟᱝ ᱥᱮᱴᱮᱨ ᱟᱠᱟᱱᱟ, ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {min} ({count} ᱠᱟᱨᱰ)',
    other: '{column}: ᱠᱚᱢ ᱥᱤᱢᱟᱹ ᱵᱟᱝ ᱥᱮᱴᱮᱨ ᱟᱠᱟᱱᱟ, ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {min} ({count} ᱠᱟᱨᱰ)',
  },
  collapse: '{column} ᱦᱩᱰᱤᱧ',
  expand: '{column} ᱯᱟᱥᱱᱟᱣ',
  addCard: { one: '{column}: ᱠᱟᱨᱰ ᱥᱮᱞᱮᱫ', two: '{column}: ᱠᱟᱨᱰ ᱥᱮᱞᱮᱫ', other: '{column}: ᱠᱟᱨᱰ ᱥᱮᱞᱮᱫ' },
  cellLabel: { one: '{column}, {cards}', two: '{column}, {cards}', other: '{column}, {cards}' },
  cellLabelLane: { one: '{column}, {lane}, {cards}', two: '{column}, {lane}, {cards}', other: '{column}, {lane}, {cards}' },
  cellLabelGroup: { one: '{group}: {column}, {cards}', two: '{group}: {column}, {cards}', other: '{group}: {column}, {cards}' },
  cellLabelGroupLane: { one: '{group}: {column}, {lane}, {cards}', two: '{group}: {column}, {lane}, {cards}', other: '{group}: {column}, {lane}, {cards}' },
  add: 'ᱠᱟᱨᱰ ᱥᱮᱞᱮᱫ',
  unassigned: 'ᱵᱟᱝ ᱮᱢ ᱟᱠᱟᱱ',
  empty: 'ᱠᱟᱨᱰ ᱵᱟᱹᱱᱩᱜᱼᱟ',
  loading: 'ᱞᱟᱫᱮ ᱠᱟᱱᱟ…',
  loadError: 'ᱠᱟᱨᱰ ᱞᱟᱫᱮ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  writeError: 'ᱵᱚᱫᱚᱞ ᱥᱟᱸᱪᱟᱣ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  dragInstructions: 'ᱛᱩᱞ ᱞᱟᱹᱜᱤᱫ Space ᱚᱛᱟᱭ ᱢᱮ ᱾ ᱛᱤᱨ ᱪᱟᱵᱤ ᱛᱮ ᱩᱪᱟᱹᱲᱚᱜᱼᱟ, Space ᱛᱮ ᱫᱚᱦᱚᱜᱼᱟ, Escape ᱛᱮ ᱵᱟᱹᱛᱤᱞᱚᱜᱼᱟ ᱾',
  lifted: '{card} ᱛᱩᱞ ᱮᱱᱟ ᱾ {position}',
  position: { one: '{column}{lane}, ᱡᱟᱭᱜᱟ {index}/{count}', two: '{column}{lane}, ᱡᱟᱭᱜᱟ {index}/{count}', other: '{column}{lane}, ᱡᱟᱭᱜᱟ {index}/{count}' },
  dropped: '{card} ᱫᱚᱦᱚ ᱮᱱᱟ ᱾ {position}',
  cancelled: 'ᱩᱪᱟᱹᱲ ᱵᱟᱹᱛᱤᱞ ᱮᱱᱟ, {card} ᱨᱩᱣᱟᱹᱲ ᱮᱱᱟ',
  columnPicker: 'ᱠᱚᱞᱟᱢ',
  moveColumn: 'ᱠᱚᱞᱟᱢ ᱩᱪᱟᱹᱲ: {column}',
  columnMoved: { one: '{column}: ᱩᱪᱟᱹᱲ ᱮᱱᱟ, ᱡᱟᱭᱜᱟ {index}/{count}', two: '{column}: ᱩᱪᱟᱹᱲ ᱮᱱᱟ, ᱡᱟᱭᱜᱟ {index}/{count}', other: '{column}: ᱩᱪᱟᱹᱲ ᱮᱱᱟ, ᱡᱟᱭᱜᱟ {index}/{count}' },
  editTitle: 'ᱠᱟᱨᱰ ᱥᱟᱯᱲᱟᱣ',
  newTitle: 'ᱱᱟᱶᱟ ᱠᱟᱨᱰ',
  save: 'ᱥᱟᱸᱪᱟᱣ',
  cancel: 'ᱵᱟᱹᱛᱤᱞ',
  delete: 'ᱜᱮᱫ ᱜᱤᱰᱤ',
  required: '{label}: ᱞᱟᱹᱠᱛᱤᱜ ᱠᱟᱱᱟ',
  fieldHeader: 'ᱧᱩᱛᱩᱢ',
  fieldContent: 'ᱵᱤᱵᱨᱚᱬ',
  fieldColumn: 'ᱠᱚᱞᱟᱢ',
  fieldSwimlane: 'ᱥᱩᱭᱤᱢᱞᱮᱱ',
});
