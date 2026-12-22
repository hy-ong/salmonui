// Kannada text of the @salmonui/buttons families. Names come after a colon
// throughout: a case ending cannot follow a placeholder.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳು',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ಸಂದರ್ಭ ಮೆನು',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ಹಿಂದಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
  scrollForward: 'ಮುಂದಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ತೆಗೆದುಹಾಕಿ: ${label}`,
});

export const backToTop: LocalePack['backToTop'] = /* @__PURE__ */ Object.freeze({
  label: 'ಮೇಲಕ್ಕೆ ಹಿಂತಿರುಗಿ',
});
