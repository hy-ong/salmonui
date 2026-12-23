// Scottish Gaelic text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'dearg'],
  [45, 'orains'],
  [70, 'buidhe'],
  [100, 'buidhe-uaine'],
  [155, 'uaine'],
  [190, 'saidhean'],
  [250, 'gorm'],
  [285, 'purpaidh'],
  [330, 'magenta'],
  [345, 'pinc'],
  [361, 'dearg'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'dearg';

/** The adjectives follow the color: "gorm glè dhorcha, car liath". */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trìd-shoilleir';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' glè dhorcha' : l < 38 ? ' dorcha' : l > 85 ? ' glè shoilleir' : l > 65 ? ' soilleir' : '';
  let name: string;
  if (l < 6) name = 'dubh';
  else if (l > 97) name = 'geal';
  else if (s < 10) name = `liath${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orains' || hue === 'dearg') && l < 38 && s < 85;
    name = `${brown ? 'donn' : hue}${lightness}${s < 35 ? ', car liath' : s > 85 ? ', beothail' : ''}`;
  }
  return color.alpha < 1 ? `${name}, trìd-dhoilleireachd ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Falamhaich',
  showPassword: 'Seall am facal-faire',
  search: 'Lorg',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Falamhaich',
  incomplete: 'Cuir crìoch air an luach.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Meudaich',
  decrement: 'Lùghdaich',
  clear: 'Falamhaich',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Cuir a-steach a h-uile caractar ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Rionnagan: {0} à {1}',
  clear: 'Falamhaich an rangachadh',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'As lugha',
  end: 'As motha',
  thumb: 'Luach {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Brabhsaich no leig às faidhlichean an-seo',
  uploadAll: 'Luchdaich suas',
  clearAll: 'Falamhaich',
  removeFile: 'Thoir air falbh {0}',
  cancelFile: 'Sguir dheth: {0}',
  retryFile: 'Feuch ris a-rithist: {0}',
  filesAdded: {
    one: 'Chaidh {0} fhaidhle a chur ris',
    two: 'Chaidh {0} fhaidhle a chur ris',
    few: 'Chaidh {0} faidhlichean a chur ris',
    other: 'Chaidh {0} faidhle a chur ris',
  },
  preparing: '’Ga phròiseasadh',
  queued: 'Deiseil',
  uploading: 'Ga luchdadh suas',
  uploaded: 'Air a luchdadh suas',
  error: 'Cha deach a luchdadh suas',
  canceled: 'Chaidh sgur dheth',
  type: 'Chan eil an seòrsa faidhle seo ceadaichte',
  tooSmall: 'Nas lugha na {0}',
  tooLarge: 'Nas motha na {0}',
  tooMany: {
    one: 'Barrachd air {0} fhaidhle',
    two: 'Barrachd air {0} fhaidhle',
    few: 'Barrachd air {0} faidhlichean',
    other: 'Barrachd air {0} faidhle',
  },
  upload: 'Cha deach a luchdadh suas',
  remove: 'Cha deach a thoirt air falbh',
  previewFile: 'Ro-shealladh air {0}',
  downloadFile: 'Luchdaich a-nuas {0}',
  rejected: 'Chaidh am faidhle a dhiùltadh',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ainm-sgrìobhte, falamh',
  signed: 'Ainm-sgrìobhte, air a chur ris',
  typeMode: 'Sgrìobh d’ ainm',
  typeLabel: 'Ainm',
  clear: 'Falamhaich',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Dath',
  dialog: 'Roghnaichear dhathan',
  area: 'Sàthachd is soilleireachd',
  colors: 'Dathan',
  recentColors: 'Dathan o chionn goirid',
  noColor: 'Gun dath',
  apply: 'Cuir an sàs',
  cancel: 'Sguir dheth',
  current: 'Làithreach',
  previous: 'Roimhe',
  clear: 'Falamhaich',
  hex: 'Hex',
  switchToSwatches: 'Seall na sampaill dhathan',
  switchToArea: 'Seall raon nan dathan',
  saturation: 'Sàthachd',
  brightness: 'Soilleireachd',
  hue: 'Tuar',
  alpha: 'Trìd-dhoilleireachd',
  format: 'Fòrmat datha',
  solid: 'Aon-dathach',
  gradient: 'Caisead',
  stop: 'Stad datha {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Dath',
  saturation: 'Sàthachd',
  brightness: 'Soilleireachd',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tuar',
  alpha: 'Trìd-dhoilleireachd',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Falamhaich',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Gun dath',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Dathan',
  noColor: 'Gun dath',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Cainnt gu teacsa',
  start: 'Tòisich ag èisteachd',
  stop: 'Sguir a dh’èisteachd',
  unsupported: 'Cha chuir am brabhsair seo taic ri aithneachadh cainnte',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Cuir a-null',
});
