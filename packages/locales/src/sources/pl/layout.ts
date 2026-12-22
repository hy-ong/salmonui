// pl text of the @salmonui/layout families (see ../pl.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiuj',
  copied: 'Skopiowano',
  expand: 'Rozwiń',
  collapse: 'Zwiń',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Zmień rozmiar',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Naciśnij Enter lub spację, aby chwycić panel. Klawisze strzałek przesuwają go, Shift ze strzałkami zmienia rozmiar, Enter lub spacja upuszcza panel, Esc anuluje.',
  grabbed: 'Chwycono panel: {label}. Wiersz {row}, kolumna {column}.',
  moved: 'Przeniesiono panel: {label}. Wiersz {row}, kolumna {column}.',
  resized: 'Zmieniono rozmiar panelu: {label}. Nowy rozmiar: {width} × {height}.',
  dropped: 'Upuszczono panel: {label}. Wiersz {row}, kolumna {column}.',
  cancelled: 'Przywrócono położenie panelu: {label}. Wiersz {row}, kolumna {column}.',
});
