// Nheengatu text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'piranga'],
  [45, 'piranga-tawá'],
  [70, 'tawá'],
  [100, 'tawá-suikiri'],
  [155, 'suikiri'],
  [190, 'suikiri-murutinga'],
  [250, 'suikiri-pixuna'],
  [285, 'piranga-pixuna'],
  [330, 'piranga-suikiri'],
  [345, 'piranga-murutinga'],
  [361, 'piranga'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'piranga';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'uyusasá sesá';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' pixuna rete' : l < 38 ? ' pixuna' : l > 85 ? ' murutinga rete' : l > 65 ? ' murutinga' : '';
  let name: string;
  if (l < 6) name = 'pixuna';
  else if (l > 97) name = 'murutinga';
  else if (s < 10) name = `tuíra${lightness}`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'sararaka' : hue}${lightness}${s < 35 ? ', tuíra yawé' : s > 85 ? ', ratã' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ti uyusasá sesá` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Reyuká upaĩ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Reyuká upaĩ',
  incomplete: 'Rembúri waru upaĩ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Remuapiri',
  decrement: 'Remumirĩ',
  clear: 'Reyuká upaĩ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Rembúri upaĩ letra itá ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'Yasí-tatá {0} / {1}' },
  clear: 'Reyuká yasí-tatá itá',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mirĩ rete',
  end: 'Turusú rete',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Resikari u rembúri arkivu itá',
  uploadAll: 'Remundu',
  clearAll: 'Reyuká upaĩ',
  removeFile: 'Reyuká: {0}',
  cancelFile: 'Rexari: {0}',
  retryFile: 'Reyupirũ yuíri: {0}',
  filesAdded: { other: 'Arkivu remuapiri itá: {0}' },
  queued: 'Usaru',
  uploading: 'Umundu kuíri',
  uploaded: 'Umundu',
  error: 'Ti upuderi umundu',
  canceled: 'Rexari',
  type: 'Kuá arkivu yawesawa ti upuderi',
  tooSmall: 'Mirĩ {0} suí',
  tooLarge: 'Turusú {0} suí',
  tooMany: { other: 'Arkivu itá turusú rete {0}' },
  upload: 'Ti upuderi umundu',
  remove: 'Ti upuderi uyuká',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Rera-kuatiara, ti aikué maã',
  signed: 'Rera-kuatiara, ukuatiá',
  typeMode: 'Rekuatiá nde rera',
  typeLabel: 'Rera',
  clear: 'Reyuká upaĩ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kúri',
  dialog: 'Kúri purawakasawa',
  area: 'Kúri pirantãsawa asuí membekasawa',
  colors: 'Kúri itá',
  recentColors: 'Kúri repurú kuera itá',
  noColor: 'Ti aikué kúri',
  apply: 'Repurú',
  cancel: 'Rexari',
  current: 'Kuíriwara',
  previous: 'Kuera',
  clear: 'Reyuká upaĩ',
  hex: 'HEX',
  switchToSwatches: 'Remukameẽ kúri itá',
  switchToArea: 'Remukameẽ kúri rendawa',
  saturation: 'Kúri pirantãsawa',
  brightness: 'Membekasawa',
  hue: 'Kúri',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kúri',
  saturation: 'Kúri pirantãsawa',
  brightness: 'Membekasawa',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Kúri',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Reyuká upaĩ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ti aikué kúri',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kúri itá',
  noColor: 'Ti aikué kúri',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Nheẽga ukuatiá',
  start: 'Reyupirũ resendu',
  stop: 'Repitasuka resendu',
  unsupported: 'Kuá navegadoru ti ukuau nheẽga',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Remundu',
});
