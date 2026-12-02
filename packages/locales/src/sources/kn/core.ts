// Kannada text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ಈ ಕ್ಷೇತ್ರವನ್ನು ಭರ್ತಿ ಮಾಡಬೇಕು.',
  validationMin: 'ದಯವಿಟ್ಟು {0} ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ.',
  validationMax: 'ದಯವಿಟ್ಟು {0} ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ.',
  validationRange: 'ದಯವಿಟ್ಟು {0} ಮತ್ತು {1} ನಡುವಿನ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ.',
  validationMinLength: { one: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ {0} ಅಕ್ಷರವನ್ನು ನಮೂದಿಸಿ.', other: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ {0} ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ.' },
  validationMaxLength: { one: 'ದಯವಿಟ್ಟು ಗರಿಷ್ಠ {0} ಅಕ್ಷರವನ್ನು ನಮೂದಿಸಿ.', other: 'ದಯವಿಟ್ಟು ಗರಿಷ್ಠ {0} ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ.' },
  validationRangeLength: 'ದಯವಿಟ್ಟು ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ. ಅಕ್ಷರಗಳ ಸಂಖ್ಯೆ: ಕನಿಷ್ಠ {0}, ಗರಿಷ್ಠ {1}.',
  validationNumber: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
  validationDigits: 'ದಯವಿಟ್ಟು ಅಂಕಿಗಳನ್ನು ಮಾತ್ರ ನಮೂದಿಸಿ.',
  validationEmail: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
  validationUrl: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ URL ಅನ್ನು ನಮೂದಿಸಿ.',
  validationDate: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ.',
  validationDateIso: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ದಿನಾಂಕವನ್ನು (ISO) ನಮೂದಿಸಿ.',
  validationCreditcard: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
  validationTel: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
  validationPattern: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ.',
  validationValidate: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ಮೇಲಿನ ಅಂಚು',
  bottom: 'ಕೆಳಗಿನ ಅಂಚು',
  start: 'ಎಡ ಅಂಚು',
  end: 'ಬಲ ಅಂಚು',
  topStart: 'ಮೇಲಿನ ಎಡ ಮೂಲೆ',
  topEnd: 'ಮೇಲಿನ ಬಲ ಮೂಲೆ',
  bottomStart: 'ಕೆಳಗಿನ ಎಡ ಮೂಲೆ',
  bottomEnd: 'ಕೆಳಗಿನ ಬಲ ಮೂಲೆ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ಮುಚ್ಚಿ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ಹೊಸ ಸ್ಥಾನ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ಹೊಸ ಗಾತ್ರ: ${size.width} × ${size.height}`,
  resize: 'ಗಾತ್ರ ಬದಲಿಸಿ',
  resizeEdge: (edge: string): string => `ಗಾತ್ರ ಬದಲಿಸಿ (${EDGES[edge] ?? edge})`,
});
