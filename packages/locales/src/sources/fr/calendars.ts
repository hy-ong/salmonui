// fr text of the @salmonui/calendars families (see ../fr.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mois précédent',
  nextMonth: 'Mois suivant',
  previousYear: 'Année précédente',
  nextYear: 'Année suivante',
  previousDecade: 'Décennie précédente',
  nextDecade: 'Décennie suivante',
  today: 'Aujourd’hui',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Sem.',
  weekNumberHeader: 'Semaine',
  weekNumberLabel: 'Semaine {week}',
  rangeStartSelected: 'Date de début sélectionnée : {date}',
  rangeEndSelected: 'Date de fin sélectionnée : {date}',
  selectedRange: {
    one: 'Du {start} au {end}, {count} jour',
    many: 'Du {start} au {end}, {count} de jours',
    other: 'Du {start} au {end}, {count} jours',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'jj',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'année',
  quarterLabel: 'trimestre',
  monthLabel: 'mois',
  weekLabel: 'semaine',
  dayLabel: 'jour',
  hourLabel: 'heure',
  minuteLabel: 'minute',
  secondLabel: 'seconde',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vide',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Choisir une date',
  chooseDateTime: 'Choisir une date et une heure',
  clear: 'Effacer',
  close: 'Fermer',
  time: 'Heure',
  timeList: 'Heures',
  rangeUnderflow: 'Première date autorisée : {min}.',
  rangeOverflow: 'Dernière date autorisée : {max}.',
  unavailable: 'Cette date n’est pas disponible.',
  now: 'Maintenant',
  apply: 'Appliquer',
  cancel: 'Annuler',
  presets: 'Périodes prédéfinies',
  removeDate: 'Retirer {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Choisir une période',
  startDate: 'Date de début',
  endDate: 'Date de fin',
  startTime: 'Heure de début',
  endTime: 'Heure de fin',
  presets: 'Périodes prédéfinies',
  apply: 'Appliquer',
  cancel: 'Annuler',
  clear: 'Effacer',
  selectedDays: { one: '{count} jour', many: '{count} de jours', other: '{count} jours' },
  noRange: 'Aucune période sélectionnée',
  rangeUnderflow: 'Première date autorisée : {min}.',
  rangeOverflow: 'Dernière date autorisée : {max}.',
  tooShort: { one: 'Sélectionnez au moins {min} jour.', many: 'Sélectionnez au moins {min} de jours.', other: 'Sélectionnez au moins {min} jours.' },
  tooLong: { one: 'Sélectionnez au maximum {max} jour.', many: 'Sélectionnez au maximum {max} de jours.', other: 'Sélectionnez au maximum {max} jours.' },
  reversed: 'La date de fin précède la date de début.',
  unavailable: 'La période contient une date non disponible.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Choisir une heure',
  clear: 'Effacer',
  timeList: 'Heures',
  rangeUnderflow: 'Première heure autorisée : {min}.',
  rangeOverflow: 'Dernière heure autorisée : {max}.',
  unavailable: 'Cette heure n’est pas disponible.',
  now: 'Maintenant',
  apply: 'Appliquer',
  cancel: 'Annuler',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Choisir une heure',
  startTime: 'Heure de début',
  endTime: 'Heure de fin',
  apply: 'Appliquer',
  cancel: 'Annuler',
  clear: 'Effacer',
  now: 'Maintenant',
  presets: 'Périodes prédéfinies',
  rangeUnderflow: 'Première heure autorisée : {min}.',
  rangeOverflow: 'Dernière heure autorisée : {max}.',
  unavailable: 'Cette heure n’est pas disponible.',
});
