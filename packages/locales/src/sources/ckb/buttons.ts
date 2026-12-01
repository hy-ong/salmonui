// Central Kurdish (Sorani) text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'بار دەکرێت',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ھەڵبژاردەی زیاتر',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'لیستی کردارەکان',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'خشاندن بۆ دواوە',
  scrollForward: 'خشاندن بۆ پێشەوە',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `لابردن: ${label}`,
});
