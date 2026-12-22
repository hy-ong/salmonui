// Lao text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'ບໍ່ມີຂໍ້ມູນ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ປ່ຽນຂະໜາດ',
  collapsePane: 'ຫຍໍ້',
  expandPane: 'ຂະຫຍາຍ',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ແຜງ',
  instructions: 'ກົດ Enter ຫຼື Space ເພື່ອຈັບແຜງ. ໃຊ້ປຸ່ມລູກສອນເພື່ອຍ້າຍ, ກົດ Shift ພ້ອມປຸ່ມລູກສອນເພື່ອປ່ຽນຂະໜາດ, ກົດ Enter ຫຼື Space ເພື່ອວາງ, ກົດ Escape ເພື່ອຍົກເລີກ',
  grabbed: 'ຈັບ {label} ທີ່ແຖວ {row}, ຖັນ {column} ແລ້ວ',
  moved: 'ຍ້າຍ {label} ໄປແຖວ {row}, ຖັນ {column} ແລ້ວ',
  resized: 'ປ່ຽນຂະໜາດ {label} ເປັນ {width} x {height} ແລ້ວ',
  dropped: 'ວາງ {label} ທີ່ແຖວ {row}, ຖັນ {column} ແລ້ວ',
  cancelled: '{label} ກັບຄືນໄປແຖວ {row}, ຖັນ {column} ແລ້ວ',
});
