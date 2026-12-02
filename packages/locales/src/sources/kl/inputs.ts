// Greenlandic (Kalaallisut) text of the @salmonui/inputs families. In color
// names the attributes follow the color word ("tungujortoq taartoq", dark
// blue); counts follow the noun, so no suffix follows a placeholder.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'aappaluttoq';
const ORANGE = 'appelsiinitut qalipaatilik';

const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, 'sungaartoq'],
  [100, 'qorsuk sungaaqqasoq'],
  [155, 'qorsuk'],
  [190, 'tungujortoq qorsooqqasoq'],
  [250, 'tungujortoq'],
  [285, 'violetti'],
  [330, 'aappaluttoq violetti'],
  [345, 'rosa'],
  [361, RED],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'iluatigut takuneqarsinnaasoq';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'taartorujussuaq' : l < 38 ? 'taartoq' : l > 85 ? 'qaamarujussuaq' : l > 65 ? 'qaamasoq' : '';
  let words: string[];
  if (l < 6) words = ['qernertoq'];
  else if (l > 97) words = ['qaqortoq'];
  else if (s < 10) words = ['qasertoq', lightness];
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    words = [brown ? 'kajortoq' : hue, s < 35 ? 'qaserteqqasoq' : s > 85 ? 'qillalaartoq' : '', lightness];
  }
  const name = words.filter((word) => word).join(' ');
  return color.alpha < 1 ? `${name}, ersissuseq ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Asaguk',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Asaguk',
  incomplete: 'Naleq naammassiuk.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Amerlisiguk',
  decrement: 'Ikilisiguk',
  clear: 'Asaguk',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Naqinneq {0} tamaat allaguk', other: 'Naqinnerit {0} tamaasa allakkit' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Ulloriat: {0} / {1}', other: 'Ulloriat: {0} / {1}' },
  clear: 'Nalilersuineq asaguk',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minnerpaaq',
  end: 'Annerpaaq',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Filit toqqakkit imaluunniit maangamut ilikkit',
  uploadAll: 'Nassiuguk',
  clearAll: 'Asaguk',
  removeFile: 'Peeruk: {0}',
  cancelFile: 'Taamaatiguk: {0}',
  retryFile: 'Misileqqiguk: {0}',
  filesAdded: { one: 'Fili {0} ilanngunneqarpoq', other: 'Filit {0} ilanngunneqarput' },
  queued: 'Piareerpoq',
  uploading: 'Nassiunneqarpoq',
  uploaded: 'Nassiunneqareerpoq',
  error: 'Nassiussinermi kukkuneqarpoq',
  canceled: 'Taamaatinneqarpoq',
  type: 'Fili suussusia akuerineqanngilaq',
  tooSmall: 'Mikivallaarpoq (minnerpaamik {0})',
  tooLarge: 'Angivallaarpoq (annerpaamik {0})',
  tooMany: { one: 'Filit amerlavallaarput (annerpaamik {0})', other: 'Filit amerlavallaarput (annerpaamik {0})' },
  upload: 'Nassiussinermi kukkuneqarpoq',
  remove: 'Peersinermi kukkuneqarpoq',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Atsiorneq, imaqanngilaq',
  signed: 'Atsiorneq, atsiorneqarpoq',
  typeMode: 'Aqqit allaguk',
  typeLabel: 'Ateq',
  clear: 'Asaguk',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Qalipaat',
  dialog: 'Qalipaatinik toqqaaneq',
  area: 'Qalipaatip nukinga qaamassusialu',
  colors: 'Qalipaatit',
  recentColors: 'Qalipaatit kingullerpaat',
  noColor: 'Qalipaateqanngitsoq',
  apply: 'Atoruk',
  cancel: 'Taamaatiguk',
  current: 'Atorneqartoq',
  previous: 'Siuliani',
  clear: 'Asaguk',
  hex: 'Hex',
  switchToSwatches: 'Qalipaatit takutikkit',
  switchToArea: 'Qalipaatit sumiiffiat takutiguk',
  saturation: 'Qalipaatip nukinga',
  brightness: 'Qaamassuseq',
  hue: 'Qalipaat',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Qalipaat',
  saturation: 'Qalipaatip nukinga',
  brightness: 'Qaamassuseq',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Qalipaat',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Asaguk',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Qalipaateqanngitsoq',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Qalipaatit',
  noColor: 'Qalipaateqanngitsoq',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Nipikkut allaneq',
  start: 'Tusarnaalerit',
  stop: 'Tusarnaarunnaarit',
  unsupported: 'Oqalunnermik paasinninneq browserimi uani atorneqarsinnaanngilaq',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Nassiuguk',
});
