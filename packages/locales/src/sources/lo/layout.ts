// Lao text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'ສຳເນົາ',
  copied: 'ສຳເນົາແລ້ວ',
  expand: 'ຂະຫຍາຍ',
  collapse: 'ຫຍໍ້',
});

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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'ເບິ່ງຕົວຢ່າງ',
  close: 'ປິດ',
  previous: 'ກ່ອນໜ້າ',
  next: 'ຕໍ່ໄປ',
  zoomIn: 'ຊູມເຂົ້າ',
  zoomOut: 'ຊູມອອກ',
  rotateLeft: 'ໝຸນໄປທາງຊ້າຍ',
  rotateRight: 'ໝຸນໄປທາງຂວາ',
  flipHorizontal: 'ປີ້ນຕາມແນວນອນ',
  flipVertical: 'ປີ້ນຕາມແນວຕັ້ງ',
  reset: 'ຄືນຄ່າເດີມ',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'ສຳເລັດ',
  error: 'ຂໍ້ຜິດພາດ',
  info: 'ຂໍ້ມູນ',
  warning: 'ຄຳເຕືອນ',
  notFound: 'ບໍ່ພົບໜ້າ',
  forbidden: 'ການເຂົ້າເຖິງຖືກປະຕິເສດ',
  serverError: 'ຂໍ້ຜິດພາດຂອງເຊີບເວີ',
});
