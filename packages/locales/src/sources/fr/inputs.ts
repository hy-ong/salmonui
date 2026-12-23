// fr text of the @salmonui/inputs families (see ../fr.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rouge'],
  [45, 'orange'],
  [70, 'jaune'],
  [100, 'vert-jaune'],
  [155, 'vert'],
  [190, 'cyan'],
  [250, 'bleu'],
  [285, 'violet'],
  [330, 'magenta'],
  [345, 'rose'],
  [361, 'rouge'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("vert"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rouge';

/**
 * The French description of a color for `aria-valuetext` and swatch names
 * ("vert vif foncé", "gris clair", "transparent"). Color nouns are all
 * masculine, so the adjectives agree. Not exported: every named export of
 * this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' très foncé' : l < 38 ? ' foncé' : l > 85 ? ' très clair' : l > 65 ? ' clair' : '';
  let name: string;
  if (l < 6) name = 'noir';
  else if (l > 97) name = 'blanc';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'rouge') && l < 38 && s < 85;
    name = `${brown ? 'marron' : hue}${s < 35 ? ' grisâtre' : s > 85 ? ' vif' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacité : ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Effacer',
  showPassword: 'Afficher le mot de passe',
  search: 'Rechercher',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Effacer',
  incomplete: 'Complétez la valeur.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Augmenter',
  decrement: 'Diminuer',
  clear: 'Effacer',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Saisissez {0} caractère', many: 'Saisissez les {0} de caractères', other: 'Saisissez les {0} caractères' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} sur {1} étoile', many: '{0} sur {1} d’étoiles', other: '{0} sur {1} étoiles' },
  clear: 'Effacer la note',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Valeur {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Parcourir ou déposer des fichiers',
  uploadAll: 'Importer',
  clearAll: 'Effacer',
  removeFile: 'Retirer {0}',
  cancelFile: 'Annuler {0}',
  retryFile: 'Réessayer {0}',
  filesAdded: { one: '{0} fichier ajouté', many: '{0} de fichiers ajoutés', other: '{0} fichiers ajoutés' },
  preparing: 'Traitement en cours',
  queued: 'Prêt',
  uploading: 'Importation en cours',
  uploaded: 'Importé',
  error: 'Échec de l’importation',
  canceled: 'Annulé',
  type: 'Type de fichier non autorisé',
  tooSmall: 'Taille inférieure à {0}',
  tooLarge: 'Taille supérieure à {0}',
  tooMany: { one: 'Plus de {0} fichier', many: 'Plus de {0} de fichiers', other: 'Plus de {0} fichiers' },
  upload: 'Échec de l’importation',
  remove: 'Échec de la suppression',
  previewFile: 'Prévisualiser {0}',
  downloadFile: 'Télécharger {0}',
  rejected: 'Fichier refusé',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signature, vide',
  signed: 'Signature, signée',
  typeMode: 'Saisir votre nom',
  typeLabel: 'Nom',
  clear: 'Effacer',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Couleur',
  dialog: 'Sélecteur de couleur',
  area: 'Saturation et luminosité',
  colors: 'Couleurs',
  recentColors: 'Couleurs récentes',
  noColor: 'Aucune couleur',
  apply: 'Appliquer',
  cancel: 'Annuler',
  current: 'Actuelle',
  previous: 'Précédente',
  clear: 'Effacer',
  hex: 'Hex',
  switchToSwatches: 'Afficher le nuancier',
  switchToArea: 'Afficher la zone de couleur',
  saturation: 'Saturation',
  brightness: 'Luminosité',
  hue: 'Teinte',
  alpha: 'Opacité',
  format: 'Format de couleur',
  solid: 'Uni',
  gradient: 'Dégradé',
  stop: 'Point de couleur {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Couleur',
  saturation: 'Saturation',
  brightness: 'Luminosité',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Teinte',
  alpha: 'Opacité',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Effacer',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Aucune couleur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Couleurs',
  noColor: 'Aucune couleur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Saisie vocale',
  start: 'Démarrer l’écoute',
  stop: 'Arrêter l’écoute',
  unsupported: 'La reconnaissance vocale n’est pas prise en charge dans ce navigateur',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Envoyer',
});
