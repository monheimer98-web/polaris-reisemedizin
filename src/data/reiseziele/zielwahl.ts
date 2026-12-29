/**
 * „Wohin geht Ihre Reise?“ (29.12.2026): kurzer Weg vom Reiseziel zum Termin auf der
 * Startseite. Auswertung vom 29.12.2026: Wer nur seine Impfungen für ein Land möchte,
 * sah auf der Startseite kein Land und kam in die Buchung ohne vorgewählten Termin.
 * Hier stehen die gefragten Länder; der Knopf führt direkt in den Kalender der
 * Reiseberatung mit Impfung. Keine Aussage, welche Impfung jemand braucht.
 */
import type { Localized } from '../types';
import { countryList, type DestinationCountry } from './laender';

/** Terminart der Praxissoftware: Reiseberatung, auf Wunsch gleich mit Impfung. */
export const REISE_TERMINART = 'vollberatung';

const auswahl = [
  'thailand', 'indonesien-bali', 'vietnam', 'sri-lanka', 'philippinen', 'indien',
  'kenia', 'tansania-sansibar', 'suedafrika', 'aegypten', 'mexiko', 'dominikanische-republik', 'brasilien',
];

export const zielLaender: DestinationCountry[] = auswahl.map((slug) => {
  const land = countryList.find((c) => c.slug === slug);
  if (!land) throw new Error(`Zielwahl: unbekanntes Land ${slug}`);
  return land;
});

export const zielwahl = {
  /** Textlink im Kopf der Startseite, direkt unter dem Reise-Absatz. */
  kopfLink: { de: 'Termin für Reiseimpfungen wählen', en: 'Choose a travel vaccination appointment' },
  titel: { de: 'Wohin geht Ihre Reise?', en: 'Where are you travelling?' },
  text: {
    de: 'Tippen Sie auf Ihr Reiseziel und lesen Sie, welche Impfungen dafür empfohlen sind. Oder wählen Sie gleich Tag und Uhrzeit: Im Termin sehen wir uns Ihren Impfpass an, beraten Sie und impfen in der Regel gleich mit.',
    en: 'Tap your destination to read which vaccinations are recommended for it. Or choose a day and time straight away: at your appointment we look at your vaccination record, advise you and can usually vaccinate you straight away.',
  },
  alle: { de: 'Alle Reiseziele', en: 'All destinations' },
  /** Übersicht /reiseziele: Sprung zur Länderliste. */
  hubLink: { de: 'Direkt zu Ihrem Reiseland', en: 'Go straight to your destination' },
  knopf: { de: 'Tag und Uhrzeit wählen', en: 'Choose a day and time' },
  /** Länderseiten: Ablauf in drei Schritten (Komponente WegZumTermin). */
  weg: {
    titel: { de: 'In drei Schritten zur Reiseimpfung', en: 'Three steps to your travel vaccinations' },
    text: {
      de: 'Unsere Praxis liegt in Langenfeld-Richrath, zwischen Düsseldorf und Köln. Eine Überweisung brauchen Sie nicht.',
      en: 'Our practice is in Langenfeld-Richrath, between Düsseldorf and Cologne. You do not need a referral.',
    } as Localized,
    schritte: [
      { de: 'Sie wählen online Tag und Uhrzeit, auch am Abend oder am Samstag.', en: 'You choose a day and time online, including evenings and Saturdays.' },
      { de: 'Wir sehen uns Ihren Impfpass an, beraten Sie zu Ihrer Route und impfen in der Regel gleich im selben Termin.', en: 'We look at your vaccination record, advise you on your route and can usually vaccinate you in the same appointment.' },
      { de: 'Sie nehmen Ihren schriftlichen Impf- und Reiseplan mit nach Hause.', en: 'You take your written vaccination and travel plan home with you.' },
    ] as Localized[],
  },
};
