/**
 * Schalter für die „Privatärztliche Sprechstunde“ (Nicki 07.12.2026, 16:45 Uhr, nach der
 * Entscheidungsvorlage Website-2026-12/Privataerztliche-Sprechstunde-Vorlage.pdf): Gespräch zu Ihren
 * Fragen zur Gesundheit, 15 Minuten, Nr. 3; mit körperlicher Untersuchung Nr. 3 + 7 (vorher angesagt).
 * Ruhe-EKG und Dermatoskop kosten extra (Nr. 3 steht nicht neben 651/750), den Betrag nennen wir vorher.
 * Präventionspraxis: kein Notfallsatz, keine 112/116117, kein „akut“ (Nicki 07.12.2026, 17:30 Uhr).
 * Mit Schalter löst die Sprechstunde das Erstgespräch der Prävention ab: ein Angebot, ein Name
 * (das Erstgespräch Haarausfall `pv-haare-erst` bleibt). Seite, Kachel, Einstieg, Kosten, Fragen und
 * Termin-Übersicht erscheinen erst, wenn die Leitsitzung zusammen mit der Buchung mit
 * `PUBLIC_SPRECHSTUNDE=an` baut. Eigene Datei ohne Importe aus dem Bereich (kein Kreis).
 */
import type { Localized } from '../types';

export const sprechstundeSichtbar = import.meta.env.PUBLIC_SPRECHSTUNDE === 'an';

/**
 * Terminart in der Praxissoftware (`?art=`): Die Buchung benennt die vorhandene Terminart des
 * Erstgesprächs um (Leitsitzung 07.12.2026), es gibt keine neue. Gleicher Wert wie
 * `ERSTGESPRAECH_ART`, bewusst nicht von dort importiert.
 */
export const SPRECHSTUNDE_ART = 'pv-erst';

export const sprechstundeName: Localized = { de: 'Privatärztliche Sprechstunde', en: 'Private medical consultation' };

export const sprechstundeKnopf: Localized = { de: 'Sprechstunde buchen', en: 'Book a consultation' };

/** Ruhiger Satz zu den Geräten: Ruhe-EKG und Dermatoskop sind nicht im Betrag der Sprechstunde enthalten. */
export const geraeteSatz: Localized = {
  de: 'Ist ein Ruhe-EKG oder ein Blick mit dem Dermatoskop sinnvoll, nennen wir Ihnen den Betrag vorher.',
  en: 'If a resting ECG or a look with the dermatoscope makes sense, we tell you the amount beforehand.',
};
