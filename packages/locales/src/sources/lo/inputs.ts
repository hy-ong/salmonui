// Lao text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ສີແດງ'],
  [45, 'ສີສົ້ມ'],
  [70, 'ສີເຫຼືອງ'],
  [100, 'ສີເຫຼືອງປົນຂຽວ'],
  [155, 'ສີຂຽວ'],
  [190, 'ສີຟ້າປົນຂຽວ'],
  [250, 'ສີຟ້າ'],
  [285, 'ສີມ່ວງ'],
  [330, 'ສີມ່ວງປົນແດງ'],
  [345, 'ສີບົວ'],
  [361, 'ສີແດງ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ສີແດງ';

/** Modifiers follow the color: the hue, then grayish or vibrant, then light or dark. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ໂປ່ງໃສ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ແກ່ຫຼາຍ' : l < 38 ? ' ແກ່' : l > 85 ? ' ອ່ອນຫຼາຍ' : l > 65 ? ' ອ່ອນ' : '';
  let name: string;
  if (l < 6) name = 'ສີດຳ';
  else if (l > 97) name = 'ສີຂາວ';
  else if (s < 10) name = `ສີຂີ້ເຖົ່າ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ສີສົ້ມ' || hue === 'ສີແດງ') && l < 38 && s < 85;
    name = `${brown ? 'ສີນ້ຳຕານ' : hue}${s < 35 ? ' ປົນຂີ້ເຖົ່າ' : s > 85 ? ' ສົດ' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ຄວາມທຶບ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ລ້າງ',
  showPassword: 'ສະແດງລະຫັດຜ່ານ',
  search: 'ຄົ້ນຫາ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ລ້າງ',
  incomplete: 'ກະລຸນາປ້ອນຄ່າໃຫ້ຄົບ',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ເພີ່ມຄ່າ',
  decrement: 'ຫຼຸດຄ່າ',
  clear: 'ລ້າງ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ປ້ອນໃຫ້ຄົບ {0} ຕົວ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} ຈາກ {1} ດາວ',
  clear: 'ລ້າງການໃຫ້ຄະແນນ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ຄ່າຕ່ຳສຸດ',
  end: 'ຄ່າສູງສຸດ',
  thumb: 'ຄ່າທີ {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ເລືອກໄຟລ໌ ຫຼື ລາກໄຟລ໌ມາວາງ',
  uploadAll: 'ອັບໂຫຼດ',
  clearAll: 'ລ້າງ',
  removeFile: 'ເອົາ {0} ອອກ',
  cancelFile: 'ຍົກເລີກ {0}',
  retryFile: 'ລອງ {0} ໃໝ່',
  filesAdded: 'ເພີ່ມ {0} ໄຟລ໌ແລ້ວ',
  preparing: 'ກຳລັງປະມວນຜົນ',
  queued: 'ພ້ອມແລ້ວ',
  uploading: 'ກຳລັງອັບໂຫຼດ',
  uploaded: 'ອັບໂຫຼດແລ້ວ',
  error: 'ອັບໂຫຼດບໍ່ສຳເລັດ',
  canceled: 'ຍົກເລີກແລ້ວ',
  type: 'ບໍ່ອະນຸຍາດໄຟລ໌ປະເພດນີ້',
  tooSmall: 'ນ້ອຍກວ່າ {0}',
  tooLarge: 'ໃຫຍ່ກວ່າ {0}',
  tooMany: 'ຫຼາຍກວ່າ {0} ໄຟລ໌',
  upload: 'ອັບໂຫຼດບໍ່ສຳເລັດ',
  remove: 'ເອົາອອກບໍ່ສຳເລັດ',
  previewFile: 'ເບິ່ງຕົວຢ່າງ {0}',
  downloadFile: 'ດາວໂຫຼດ {0}',
  rejected: 'ໄຟລ໌ຖືກປະຕິເສດ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ລາຍເຊັນ, ຍັງບໍ່ໄດ້ເຊັນ',
  signed: 'ລາຍເຊັນ, ເຊັນແລ້ວ',
  typeMode: 'ພິມຊື່ຂອງທ່ານ',
  typeLabel: 'ຊື່',
  clear: 'ລ້າງ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ສີ',
  dialog: 'ຕົວເລືອກສີ',
  area: 'ຄວາມອີ່ມຕົວ ແລະ ຄວາມສະຫວ່າງ',
  colors: 'ລາຍການສີ',
  recentColors: 'ສີທີ່ໃຊ້ຫຼ້າສຸດ',
  noColor: 'ບໍ່ມີສີ',
  apply: 'ນຳໃຊ້',
  cancel: 'ຍົກເລີກ',
  current: 'ປັດຈຸບັນ',
  previous: 'ກ່ອນໜ້າ',
  clear: 'ລ້າງ',
  hex: 'Hex',
  switchToSwatches: 'ສະແດງຕົວຢ່າງສີ',
  switchToArea: 'ສະແດງພື້ນທີ່ເລືອກສີ',
  saturation: 'ຄວາມອີ່ມຕົວ',
  brightness: 'ຄວາມສະຫວ່າງ',
  hue: 'ໂທນສີ',
  alpha: 'ຄວາມທຶບ',
  format: 'ຮູບແບບສີ',
  solid: 'ສີດຽວ',
  gradient: 'ໄລ່ລະດັບສີ',
  stop: 'ຈຸດສີ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ສີ',
  saturation: 'ຄວາມອີ່ມຕົວ',
  brightness: 'ຄວາມສະຫວ່າງ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ໂທນສີ',
  alpha: 'ຄວາມທຶບ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ລ້າງ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ບໍ່ມີສີ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ລາຍການສີ',
  noColor: 'ບໍ່ມີສີ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ປ່ຽນສຽງເວົ້າເປັນຂໍ້ຄວາມ',
  start: 'ເລີ່ມຟັງ',
  stop: 'ຢຸດຟັງ',
  unsupported: 'ບຣາວເຊີນີ້ບໍ່ຮອງຮັບການຮັບຮູ້ສຽງເວົ້າ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ສົ່ງ',
});
