// Basque text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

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
