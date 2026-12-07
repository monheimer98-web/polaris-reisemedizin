/**
 * Schalter für die „Privatärztliche Sprechstunde“ (Nicki 07.12.2026, 16:45 Uhr, nach der
 * Entscheidungsvorlage Website-2026-12/Privataerztliche-Sprechstunde-Vorlage.pdf): Gespräch zu jeder
 * Gesundheitsfrage, 15 Minuten, Nr. 3; ist eine Untersuchung nötig und passt sie in den Termin,
 * kommt Nr. 7 dazu (vorher angesagt). Seite, Kachel, Einstieg, Kosten, Fragen und Termin-Übersicht
 * erscheinen erst, wenn die Leitsitzung die Buchung freigeschaltet hat und mit
 * `PUBLIC_SPRECHSTUNDE=an` baut. Eigene Datei ohne Importe aus dem Bereich (kein Kreis).
 */
import type { Localized } from '../types';

export const sprechstundeSichtbar = import.meta.env.PUBLIC_SPRECHSTUNDE === 'an';

/**
 * Terminart in der Praxissoftware (`?art=`). Die Vorlage nannte das Erstgespräch `pv-erst`;
 * die Leitsitzung hat am 07.12.2026 `sprechstunde` festgelegt. Nur hier ändern.
 */
export const SPRECHSTUNDE_ART = 'sprechstunde';

export const sprechstundeName: Localized = { de: 'Privatärztliche Sprechstunde', en: 'Private medical consultation' };

export const sprechstundeKnopf: Localized = { de: 'Sprechstunde buchen', en: 'Book a consultation' };

/** Fester Satz auf Seite und Buchung (Vorlage: Grenzen mit Lösung). */
export const notfallSatz: Localized = {
  de: 'Bei Notfällen und akuten Beschwerden mit Warnzeichen wie Brustschmerz, Atemnot oder Lähmung wählen Sie bitte sofort 112. Nachts und am Wochenende erreichen Sie den ärztlichen Bereitschaftsdienst unter 116117.',
  en: 'In an emergency or with acute symptoms and warning signs such as chest pain, shortness of breath or paralysis, please call 112 immediately. At night and at weekends you can reach the medical on-call service on 116117.',
};
