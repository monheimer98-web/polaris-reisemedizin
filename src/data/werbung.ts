/**
 * Werbebotschaften für die Zielseiten der Anzeigen, die Startseite und die Reiseimpfungen
 * (Nicki 10.12.2026: „ganz unkompliziert, beides in einem Termin, einfach online buchen,
 * direkt kommen, sicher reisen“). Eine Stelle, damit die Sätze überall gleich klingen.
 * Keine Beträge (die stehen als eine ruhige Zeile weiter unten und unter /kosten),
 * keine Kassennamen, keine Zusage für den Einzelfall.
 */
import type { Localized } from './types';

export const werbung = {
  reiseTitel: { de: 'Ganz unkompliziert zu Ihrer Reiseimpfung', en: 'Your travel vaccination, made simple' } as Localized,
  startTitel: { de: 'So einfach kommen Sie zu uns', en: 'Coming to us is simple' } as Localized,
  /** Kernbotschaften Reise, in dieser Reihenfolge. */
  reisePunkte: [
    { de: 'Beratung und Impfung in einem Termin', en: 'Advice and vaccination in one appointment' },
    { de: 'Die häufigsten Reiseimpfstoffe haben wir in der Regel vorrätig', en: 'We usually have the most common travel vaccines in stock' },
    { de: 'Online buchen, auch abends und samstags', en: 'Book online, including evenings and Saturdays' },
  ] as Localized[],
  /** Startseite: Reise und Prävention zusammen. */
  startPunkte: [
    { de: 'Beratung und Impfung in einem Termin', en: 'Advice and vaccination in one appointment' },
    { de: 'Die häufigsten Reiseimpfstoffe in der Regel vorrätig', en: 'The most common travel vaccines usually in stock' },
    { de: 'Blutabnahme ohne Überweisung', en: 'Blood tests without a referral' },
    { de: 'Online buchen, auch abends und samstags', en: 'Book online, including evenings and Saturdays' },
  ] as Localized[],
  knopf: { de: 'Termin online buchen', en: 'Book an appointment online' } as Localized,
  /** Erstattung, wahr und ohne Versprechen für den Einzelfall. */
  erstattung: {
    de: 'Viele gesetzliche Krankenkassen erstatten Reiseimpfungen ganz oder teilweise. Sie bekommen von uns eine Rechnung zum Einreichen.',
    en: 'Many statutory health insurers reimburse travel vaccinations in full or in part. You receive an invoice from us to submit.',
  } as Localized,
  abrechnung: {
    de: 'Wir rechnen privat nach der Gebührenordnung für Ärzte ab.',
    en: 'We bill privately under the German fee schedule for doctors (GOÄ).',
  } as Localized,
};
