// Lao text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ຕ້ອງປ້ອນຂໍ້ມູນໃນຊ່ອງນີ້',
  validationMin: 'ກະລຸນາປ້ອນຄ່າທີ່ໃຫຍ່ກວ່າ ຫຼື ເທົ່າກັບ {0}',
  validationMax: 'ກະລຸນາປ້ອນຄ່າທີ່ນ້ອຍກວ່າ ຫຼື ເທົ່າກັບ {0}',
  validationRange: 'ກະລຸນາປ້ອນຄ່າລະຫວ່າງ {0} ຫາ {1}',
  validationMinLength: 'ກະລຸນາປ້ອນຢ່າງໜ້ອຍ {0} ຕົວອັກສອນ',
  validationMaxLength: 'ກະລຸນາປ້ອນບໍ່ເກີນ {0} ຕົວອັກສອນ',
  validationRangeLength: 'ກະລຸນາປ້ອນ {0} ຫາ {1} ຕົວອັກສອນ',
  validationNumber: 'ກະລຸນາປ້ອນຕົວເລກທີ່ຖືກຕ້ອງ',
  validationDigits: 'ກະລຸນາປ້ອນສະເພາະຕົວເລກ',
  validationEmail: 'ກະລຸນາປ້ອນທີ່ຢູ່ອີເມວທີ່ຖືກຕ້ອງ',
  validationUrl: 'ກະລຸນາປ້ອນ URL ທີ່ຖືກຕ້ອງ',
  validationDate: 'ກະລຸນາປ້ອນວັນທີທີ່ຖືກຕ້ອງ',
  validationDateIso: 'ກະລຸນາປ້ອນວັນທີທີ່ຖືກຕ້ອງ (ISO)',
  validationCreditcard: 'ກະລຸນາປ້ອນເລກບັດເຄຣດິດທີ່ຖືກຕ້ອງ',
  validationTel: 'ກະລຸນາປ້ອນເບີໂທລະສັບທີ່ຖືກຕ້ອງ',
  validationPattern: 'ກະລຸນາປ້ອນຄ່າທີ່ຖືກຕ້ອງ',
  validationValidate: 'ກະລຸນາປ້ອນຄ່າທີ່ຖືກຕ້ອງ',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ດ້ານເທິງ',
  bottom: 'ດ້ານລຸ່ມ',
  start: 'ດ້ານຕົ້ນ',
  end: 'ດ້ານທ້າຍ',
  topStart: 'ມຸມເທິງດ້ານຕົ້ນ',
  topEnd: 'ມຸມເທິງດ້ານທ້າຍ',
  bottomStart: 'ມຸມລຸ່ມດ້ານຕົ້ນ',
  bottomEnd: 'ມຸມລຸ່ມດ້ານທ້າຍ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ປິດ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ຍ້າຍໄປ ${position.x}, ${position.y} ແລ້ວ`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ປ່ຽນຂະໜາດເປັນ ${size.width} x ${size.height} ແລ້ວ`,
  resize: 'ປ່ຽນຂະໜາດ',
  resizeEdge: (edge: string): string => `ປ່ຽນຂະໜາດ (${EDGES[edge] ?? edge})`,
});
