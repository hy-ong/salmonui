// Basque text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiatu',
  copied: 'Kopiatuta',
  expand: 'Zabaldu',
  collapse: 'Tolestu',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ez dago daturik',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Aldatu tamaina',
  collapsePane: 'Tolestu',
  expandPane: 'Zabaldu',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panela',
  instructions: 'Sakatu Sartu edo Zuriunea panela hartzeko. Gezi-teklek panela mugitzen dute, Maius teklak gezi-teklekin batera tamaina aldatzen dio, Sartu edo Zuriunea teklak jaregin egiten du eta Ihes teklak eragiketa bertan behera uzten du.',
  grabbed: '{label}: hartuta, {row}. errenkada, {column}. zutabea.',
  moved: '{label}: lekuz aldatuta, {row}. errenkada, {column}. zutabea.',
  resized: '{label}: tamaina berria {width} × {height}.',
  dropped: '{label}: jareginda, {row}. errenkada, {column}. zutabea.',
  cancelled: '{label}: hasierako lekuan berriro, {row}. errenkada, {column}. zutabea.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Aurrebista',
  close: 'Itxi',
  previous: 'Aurrekoa',
  next: 'Hurrengoa',
  zoomIn: 'Handiagotu',
  zoomOut: 'Txikiagotu',
  rotateLeft: 'Biratu ezkerrera',
  rotateRight: 'Biratu eskuinera',
  flipHorizontal: 'Irauli horizontalki',
  flipVertical: 'Irauli bertikalki',
  reset: 'Berrezarri',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Arrakasta',
  error: 'Errorea',
  info: 'Informazioa',
  warning: 'Abisua',
  notFound: 'Ez da orria aurkitu',
  forbidden: 'Sarbidea ukatuta',
  serverError: 'Zerbitzariaren errorea',
});
