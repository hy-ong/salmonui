// Q'eqchi' text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: "Tento naq tatz'iib'a sa' li na'aj a'in.",
  validationMin: "Tz'iib'a jun tzaq nim chiru {0} malaj juntaq'eet rik'in.",
  validationMax: "Tz'iib'a jun tzaq kach'in chiru {0} malaj juntaq'eet rik'in.",
  validationRange: "Tz'iib'a jun tzaq sa' xyanjiik {0} ut {1}.",
  validationMinLength: "Tz'iib'a {0} tz'iib' malaj k'iila chik.",
  validationMaxLength: "Tz'iib'a {0} tz'iib' malaj kach'in chik.",
  validationRangeLength: "Li tz'iib' tento wank sa' xyanjiik {0} ut {1}.",
  validationNumber: "Tz'iib'a jun tz'aqal ajlanb'il.",
  validationDigits: "Ajlanb'il ajwi' taatz'iib'a.",
  validationEmail: "Tz'iib'a jun tz'aqal xna'aj li email.",
  validationUrl: "Tz'iib'a jun tz'aqal URL.",
  validationDate: "Tz'iib'a jun tz'aqal kutan.",
  validationDateIso: "Tz'iib'a jun tz'aqal kutan (ISO).",
  validationCreditcard: "Tz'iib'a jun tz'aqal xajlal li tarjeta re kreditu.",
  validationTel: "Tz'iib'a jun tz'aqal xajlal li telefon.",
  validationPattern: "Tz'iib'a jun tz'aqal tzaq.",
  validationValidate: "Tz'iib'a jun tz'aqal tzaq.",
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: "xb'een ru",
  bottom: "rub'el",
  start: "xtz'e",
  end: 'xnim',
  topStart: "xb'een, xtz'e",
  topEnd: "xb'een, xnim",
  bottomStart: "rub'el, xtz'e",
  bottomEnd: "rub'el, xnim",
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: "Tz'apb'",
  moved: (position: { readonly x: number; readonly y: number }): string => `Xeek: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Xjal xnimal: ${size.width} × ${size.height}`,
  resize: 'Jal xnimal',
  resizeEdge: (edge: string): string => `Jal xnimal (${EDGES[edge] ?? edge})`,
});
