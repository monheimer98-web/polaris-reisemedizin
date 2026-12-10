/**
 * Gemeinsame Sätze der Angebote mit zwei Terminen (Ersttermin mit
 * Blutabnahme, danach Befundbesprechung; Nickis Vorgabe vom 20.11.2026):
 * Gesundheitscheck, Laborwerte-Check, Sprechstunde Gewicht und Stoffwechsel.
 * Eine Stelle, damit Kosten und Abrechnung auf allen Seiten gleich klingen.
 * Keine Festpreise, kein „inklusive", keine Pakete; Beträge stehen als „ca."
 * auf den Angebotsseiten (Regelsatz aus `../preise`).
 */
import type { Localized } from '../../types';

/** Pflichtsatz im Kosten-Abschnitt: Kosten vorab schriftlich, GOÄ, Labor rechnet selbst ab. */
export const kostenVorab: Localized = {
  de: 'Die voraussichtlichen Kosten nennen wir Ihnen vorher schriftlich. Wir rechnen privat nach der Gebührenordnung für Ärzte ab, je Termin und nur für das, was stattfindet. Einen Teil der Laborwerte rechnet das Labor direkt mit Ihnen ab.',
  en: 'We tell you the expected costs in writing beforehand. We bill privately under the German fee schedule for doctors (GOÄ), per appointment and only for what takes place. The laboratory bills some of the lab values to you directly.',
};

/** Erstattung für Privatversicherte und Beihilfe, ohne Zusage; freundlich formuliert (Nicki 10.12.2026). */
export const erstattung: Localized = {
  de: 'Sie bekommen von uns eine Rechnung, die Sie bei Ihrer privaten Krankenversicherung oder der Beihilfe einreichen können; wie viel erstattet wird, hängt von Ihrem Tarif ab. Gesetzlich Versicherte sind genauso willkommen und zahlen die Rechnung selbst.',
  en: 'You receive an invoice from us that you can submit to your private health insurer or Beihilfe; how much is reimbursed depends on your tariff. People with statutory insurance are just as welcome and pay the invoice themselves.',
};

/** Hinweis vor der Blutabnahme: Nahrungsergänzung mit Biotin kann Messungen stören. */
export const biotinHinweis: Localized = {
  de: 'Bitte nennen Sie uns Ihre Nahrungsergänzung. Präparate mit Biotin können einige Messungen stören, zum Beispiel Schilddrüsenwerte, und sollten vorher pausiert werden. Wie lange, besprechen wir vorher mit Ihnen.',
  en: 'Please tell us about your supplements. Products containing biotin can interfere with some tests, for example thyroid values, and should be paused beforehand. We discuss with you beforehand for how long.',
};
