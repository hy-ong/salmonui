// Bemba (Ichibemba) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ici cifulo cilakabilwa.',
  validationMin: 'Napapata, lembeni umutengo uwalingana na {0} nangu uwacila.',
  validationMax: 'Napapata, lembeni umutengo uwalingana na {0} nangu uwacepa.',
  validationRange: 'Napapata, lembeni umutengo uuli pakati ka {0} na {1}.',
  validationMinLength: 'Napapata, lembeni amalembo {0} nangu ukucilapo.',
  validationMaxLength: 'Napapata, mwilacilamo amalembo {0}.',
  validationRangeLength: 'Napapata, lembeni amalembo ayali pakati ka {0} na {1}.',
  validationNumber: 'Napapata, lembeni inamba iyalungama.',
  validationDigits: 'Napapata, lembeni fye inamba.',
  validationEmail: 'Napapata, lembeni adilesi ya email iyalungama.',
  validationUrl: 'Napapata, lembeni URL iyalungama.',
  validationDate: 'Napapata, lembeni ubushiku ubwalungama.',
  validationDateIso: 'Napapata, lembeni ubushiku ubwalungama (ISO).',
  validationCreditcard: 'Napapata, lembeni inamba ya kadi ya credit iyalungama.',
  validationTel: 'Napapata, lembeni inamba ya foni iyalungama.',
  validationPattern: 'Napapata, lembeni umutengo uwalungama.',
  validationValidate: 'Napapata, lembeni umutengo uwalungama.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'uluputi lwa pa muulu',
  bottom: 'uluputi lwa pa nshi',
  start: 'uluputi lwa ku kuso',
  end: 'uluputi lwa ku kulyo',
  topStart: 'akakona ka pa muulu ku kuso',
  topEnd: 'akakona ka pa muulu ku kulyo',
  bottomStart: 'akakona ka pa nshi ku kuso',
  bottomEnd: 'akakona ka pa nshi ku kulyo',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Isala',
  moved: (position: { readonly x: number; readonly y: number }): string => `Apapya: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ubukulu bupya: ${size.width} × ${size.height}`,
  resize: 'Alula ubukulu',
  resizeEdge: (edge: string): string => `Alula ubukulu (${EDGES[edge] ?? edge})`,
});
