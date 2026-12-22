// Finnish text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopioi',
  copied: 'Kopioitu',
  expand: 'Laajenna',
  collapse: 'Tiivistä',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ei tietoja',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Muuta kokoa',
  collapsePane: 'Tiivistä',
  expandPane: 'Laajenna',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Esikatselu',
  close: 'Sulje',
  previous: 'Edellinen',
  next: 'Seuraava',
  zoomIn: 'Lähennä',
  zoomOut: 'Loitonna',
  rotateLeft: 'Kierrä vasemmalle',
  rotateRight: 'Kierrä oikealle',
  flipHorizontal: 'Käännä vaakasuunnassa',
  flipVertical: 'Käännä pystysuunnassa',
  reset: 'Palauta',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Onnistui',
  error: 'Virhe',
  info: 'Tiedot',
  warning: 'Varoitus',
  notFound: 'Sivua ei löytynyt',
  forbidden: 'Pääsy estetty',
  serverError: 'Palvelinvirhe',
});
