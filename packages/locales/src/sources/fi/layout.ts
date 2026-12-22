// Finnish text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopioi',
  copied: 'Kopioitu',
  expand: 'Laajenna',
  collapse: 'Tiivistä',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Muuta kokoa',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paneeli',
  instructions: 'Poimi paneeli painamalla Enteriä tai välilyöntiä. Nuolinäppäimet siirtävät paneelia, vaihtonäppäin ja nuolinäppäimet muuttavat sen kokoa, Enter tai välilyönti pudottaa sen ja Esc peruuttaa.',
  grabbed: '{label}: poimittu, rivi {row}, sarake {column}.',
  moved: '{label}: siirretty, rivi {row}, sarake {column}.',
  resized: '{label}: uusi koko {width} × {height}.',
  dropped: '{label}: pudotettu, rivi {row}, sarake {column}.',
  cancelled: '{label}: palautettu, rivi {row}, sarake {column}.',
});
