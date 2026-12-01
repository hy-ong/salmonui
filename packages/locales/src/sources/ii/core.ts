// Nuosu (Liangshan Yi) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ꊪꄌꋋꀘꑭꁱ。',
  validationMin: 'ꍝꁱ（≥ {0}）。',
  validationMax: 'ꍝꁱ（≤ {0}）。',
  validationRange: 'ꍝꁱ（{0}–{1}）。',
  validationMinLength: 'ꁱꂷꁱ（≥ {0}）。',
  validationMaxLength: 'ꁱꂷꁱ（≤ {0}）。',
  validationRangeLength: 'ꁱꂷꁱ（{0}–{1}）。',
  validationNumber: 'ꎼꊪꃶꐚꁱ。',
  validationDigits: 'ꎼꊪ（0–9）ꁱ。',
  validationEmail: 'ꄂꊪꑿꏦꄂꍝꃶꐚꁱ。',
  validationUrl: 'URL ꃶꐚꁱ。',
  validationDate: 'ꏜꏾꃶꐚꁱ。',
  validationDateIso: 'ꏜꏾꃶꐚꁱ（ISO）。',
  validationCreditcard: 'ꑟꑿꈁꉻꂷꃶꐚꁱ。',
  validationTel: 'ꄂꉷꉻꂷꃶꐚꁱ。',
  validationPattern: 'ꍝꃶꐚꁱ。',
  validationValidate: 'ꍝꃶꐚꁱ。',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ꄩꏯꀜ',
  bottom: 'ꀏꏯꀜ',
  start: 'ꇀꃼꀜ',
  end: 'ꇀꑳꀜ',
  topStart: 'ꄩꏯꇀꃼ',
  topEnd: 'ꄩꏯꇀꑳ',
  bottomStart: 'ꀏꏯꇀꃼ',
  bottomEnd: 'ꀏꏯꇀꑳ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ꇴꀘ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ꄌꑟ：${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ꍸꋆꄺꀱ：${size.width} × ${size.height}`,
  resize: 'ꍸꋆꄺꀱ',
  resizeEdge: (edge: string): string => `ꍸꋆꄺꀱ（${EDGES[edge] ?? edge}）`,
});
