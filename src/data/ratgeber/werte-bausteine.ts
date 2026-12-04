/**
 * Gemeinsame Sätze der Ratgeberreihe zu einzelnen Blutwerten (Lp(a), Ferritin,
 * Schilddrüsenwert, Blutfette, Langzeitzucker; Nicki über die Leitsitzung,
 * 04.12.2026). Eine Stelle, damit Kosten und nächster Schritt auf allen Seiten
 * gleich klingen und sich mit dem Preiskonzept an einer Stelle ändern lassen.
 * Beträge nur aus `praevention/preise.ts`; Labor und Honorar bleiben getrennt,
 * es wird keine Summe aus beiden gebildet.
 */
import type { Localized } from '../types';
import { zweiTermineWeg, caDe, caEn } from '../praevention/preise';
import { kostenVorab } from '../praevention/angebote/zwei-termine';
import { preventionOffers } from '../praevention/index';

/** Leitgedanke: individuell zusammenstellen, selbst wählen oder beraten lassen. */
export const individuell: Localized = {
  de: 'Wir stellen Ihre Blutuntersuchung individuell zusammen: Sie können den Wert einzeln bestimmen lassen, mit anderen Werten kombinieren oder sich erst beraten lassen, welche Werte zu Ihrer Frage passen.',
  en: 'We put your blood tests together individually: you can have the value measured on its own, combine it with other values or first get advice on which values fit your question.',
};

/** Terminart eines Angebots aus den Daten (bleibt richtig, wenn sich Terminarten ändern). */
export function terminart(slug: string): string | undefined {
  return preventionOffers.find((o) => o.slug === slug)?.bookingType;
}

/**
 * Kosten-Absätze einer Wert-Seite: Laborkosten des Werts (Satz mit Betrag aus
 * `laborwert`), dazu das ärztliche Honorar des passenden Wegs.
 */
export function kostenAbsaetze(labor: Localized, weg: 'werte' | 'check'): Localized<string[]> {
  const honorar = weg === 'check' ? zweiTermineWeg.check : zweiTermineWeg.werte;
  return {
    de: [
      `${labor.de} Die Laborkosten kommen zum ärztlichen Honorar dazu. ${
        weg === 'check'
          ? `Im Gesundheitscheck mit Untersuchung, Blutabnahme und Befundbesprechung beträgt es für beide Termine zusammen ${caDe(honorar)}.`
          : `Für Beratung, Blutabnahme und Befundbesprechung beträgt es zusammen ${caDe(honorar)}.`
      }`,
      kostenVorab.de,
    ],
    en: [
      `${labor.en} Lab costs are added to the medical fee. ${
        weg === 'check'
          ? `In the health check-up with examination, blood sample and results discussion it is ${caEn(honorar)} for both appointments together.`
          : `For advice, blood sample and results discussion it is ${caEn(honorar)} in total.`
      }`,
      kostenVorab.en,
    ],
  };
}
