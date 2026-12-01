// Asturian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Redimensionar',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions:
    'Primi Intro o Espaciu pa garrar el panel. Les tecles de flecha muévenlu, Mayúscules coles tecles de flecha redimensiónalu, Intro o Espaciu suéltalu y Escape encaboxa.',
  grabbed: 'Garróse {label} na filera {row}, columna {column}.',
  moved: '{label}: posición nueva na filera {row}, columna {column}.',
  resized: '{label}: tamañu nuevu {width} × {height}.',
  dropped: 'Soltóse {label} na filera {row}, columna {column}.',
  cancelled: '{label} volvió a la filera {row}, columna {column}.',
});
