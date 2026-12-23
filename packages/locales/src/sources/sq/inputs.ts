// Albanian text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees. The names are feminine,
// like "ngjyrë" (color), and so are the modifiers.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'e kuqe'],
  [45, 'portokalli'],
  [70, 'e verdhë'],
  [100, 'e verdhë-gjelbër'],
  [155, 'e gjelbër'],
  [190, 'e kaltër në të gjelbër'],
  [250, 'blu'],
  [285, 'vjollcë'],
  [330, 'e purpurt'],
  [345, 'rozë'],
  [361, 'e kuqe'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'e kuqe';

/** The modifiers follow the color, joined by "dhe" ("blu shumë e errët dhe e gjallë"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'e tejdukshme';
  const { s, l } = color.toHsl();
  const modifiers = [l < 22 ? 'shumë e errët' : l < 38 ? 'e errët' : l > 85 ? 'shumë e çelët' : l > 65 ? 'e çelët' : ''];
  let name: string;
  if (l < 6) name = 'e zezë';
  else if (l > 97) name = 'e bardhë';
  else {
    if (s < 10) name = 'gri';
    else {
      const hue = hueName(color.hue);
      name = (hue === 'portokalli' || hue === 'e kuqe') && l < 38 && s < 85 ? 'kafe' : hue;
      modifiers.push(s < 35 ? 'e zbehtë në gri' : s > 85 ? 'e gjallë' : '');
    }
    const used = modifiers.filter(Boolean);
    if (used.length) name = `${name} ${used.join(' dhe ')}`;
  }
  return color.alpha < 1 ? `${name}, opaciteti ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pastro',
  showPassword: 'Shfaq fjalëkalimin',
  search: 'Kërko',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pastro',
  incomplete: 'Plotësoni vlerën.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Rrit',
  decrement: 'Ul',
  clear: 'Pastro',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Shkruani të gjitha karakteret (gjithsej {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Yje: {0} nga {1}',
  clear: 'Pastro vlerësimin',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimumi',
  end: 'Maksimumi',
  thumb: 'Vlera {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Zgjidhni skedarë ose lëshojini këtu',
  uploadAll: 'Ngarko',
  clearAll: 'Pastro',
  removeFile: 'Hiq: {0}',
  cancelFile: 'Anulo: {0}',
  retryFile: 'Provo përsëri: {0}',
  filesAdded: 'Skedarë të shtuar: {0}',
  preparing: 'Po përpunohet',
  queued: 'Gati',
  uploading: 'Po ngarkohet',
  uploaded: 'U ngarkua',
  error: 'Ngarkimi dështoi',
  canceled: 'U anulua',
  type: 'Ky lloj skedari nuk lejohet',
  tooSmall: 'Më i vogël se {0}',
  tooLarge: 'Më i madh se {0}',
  tooMany: 'Numri i skedarëve është më i madh se {0}',
  upload: 'Ngarkimi dështoi',
  remove: 'Heqja dështoi',
  previewFile: 'Shiko paraprakisht: {0}',
  downloadFile: 'Shkarko: {0}',
  rejected: 'Skedari u refuzua',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Nënshkrimi, bosh',
  signed: 'Nënshkrimi, i nënshkruar',
  typeMode: 'Shkruani emrin tuaj',
  typeLabel: 'Emri',
  clear: 'Pastro',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ngjyra',
  dialog: 'Zgjedhësi i ngjyrës',
  area: 'Ngopja dhe shkëlqimi',
  colors: 'Ngjyrat',
  recentColors: 'Ngjyrat e fundit',
  noColor: 'Pa ngjyrë',
  apply: 'Zbato',
  cancel: 'Anulo',
  current: 'Aktuale',
  previous: 'E mëparshme',
  clear: 'Pastro',
  hex: 'Hex',
  switchToSwatches: 'Shfaq mostrat e ngjyrave',
  switchToArea: 'Shfaq zonën e ngjyrave',
  saturation: 'Ngopja',
  brightness: 'Shkëlqimi',
  hue: 'Nuanca',
  alpha: 'Opaciteti',
  format: 'Formati i ngjyrës',
  solid: 'E njëtrajtshme',
  gradient: 'Gradient',
  stop: 'Pika e ngjyrës {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ngjyra',
  saturation: 'Ngopja',
  brightness: 'Shkëlqimi',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nuanca',
  alpha: 'Opaciteti',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pastro',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Pa ngjyrë',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ngjyrat',
  noColor: 'Pa ngjyrë',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Shndërrimi i të folurit në tekst',
  start: 'Nis dëgjimin',
  stop: 'Ndalo dëgjimin',
  unsupported: 'Njohja e të folurit nuk mbështetet në këtë shfletues',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Dërgo',
});
