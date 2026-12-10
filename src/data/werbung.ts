/**
 * Werbebotschaften für die Zielseiten der Anzeigen, die Startseite und die Reiseimpfungen
 * (Nicki 10.12.2026: „ganz unkompliziert, beides in einem Termin, einfach online buchen,
 * direkt kommen, sicher reisen“; Lektorat 10.12.2026). Eine Stelle, damit die Sätze überall
 * gleich klingen. Keine Beträge (die stehen als eine ruhige Zeile weiter unten und unter /kosten),
 * keine Kassennamen, keine Zusage für den Einzelfall. „in der Regel“ bei den Impfstoffen bleibt.
 */
import type { Localized } from './types';

export const werbung = {
  reiseTitel: { de: 'Unkompliziert zur Reiseimpfung', en: 'Your travel vaccination, without the fuss' } as Localized,
  startTitel: { de: 'So unkompliziert ist Ihr Termin bei uns', en: 'How easy it is to see us' } as Localized,
  /** Kernbotschaften Reise, in dieser Reihenfolge. */
  reisePunkte: [
    { de: 'Beraten und geimpft in einem Termin', en: 'Advice and vaccination in a single appointment' },
    { de: 'Gängige Reiseimpfstoffe in der Regel vorrätig', en: 'Common travel vaccines usually in stock' },
    { de: 'Termine auch abends und samstags, online buchbar', en: 'Evening and Saturday appointments, bookable online' },
  ] as Localized[],
  /** Startseite: Reise und Prävention zusammen. */
  startPunkte: [
    { de: 'Beraten und geimpft in einem Termin', en: 'Advice and vaccination in a single appointment' },
    { de: 'Gängige Reiseimpfstoffe in der Regel vorrätig', en: 'Common travel vaccines usually in stock' },
    { de: 'Blutabnahme ohne Überweisung', en: 'Blood tests without a referral' },
    { de: 'Termine auch abends und samstags, online buchbar', en: 'Evening and Saturday appointments, bookable online' },
  ] as Localized[],
  knopf: { de: 'Termin online buchen', en: 'Book an appointment online' } as Localized,
  /** Erstattung, wahr und ohne Versprechen für den Einzelfall. */
  erstattung: {
    de: 'Viele gesetzliche Krankenkassen erstatten Reiseimpfungen ganz oder zum Teil. Unsere Rechnung reichen Sie dafür bei Ihrer Kasse ein.',
    en: 'Many statutory health insurers reimburse travel vaccinations in full or in part. You claim the cost back by submitting our invoice to your insurer.',
  } as Localized,
  abrechnung: {
    de: 'Wir rechnen privat nach der Gebührenordnung für Ärzte ab.',
    en: 'We bill privately under the German fee schedule for doctors (GOÄ).',
  } as Localized,
};
