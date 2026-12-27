/**
 * Gemeinsame Sätze der Ratgeberreihe zu einzelnen Blutwerten (Lp(a), Ferritin,
 * Schilddrüsenwert, Blutfette, Langzeitzucker; Nicki über die Leitsitzung,
 * 04.12.2026). Eine Stelle, damit Kosten und nächster Schritt auf allen Seiten
 * gleich klingen und sich mit dem Preiskonzept an einer Stelle ändern lassen.
 * Beträge nur aus `praevention/preise.ts`; öffentlich nur das Honorar mit Betrag,
 * Labor als „zzgl. Laborkosten“ (Nicki 04.12.2026).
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
 * Honorar-Satz der Wert-Seiten: ärztliches Honorar mit Betrag, dahinter „zzgl. Laborkosten“.
 * Genaue Laborbeträge nennen wir öffentlich nicht (Nicki 04.12.2026: sie können sich ändern).
 */
export function kostenSatz(weg: 'werte' | 'check'): Localized {
  const honorar = weg === 'check' ? zweiTermineWeg.check : zweiTermineWeg.werte;
  return weg === 'check'
    ? {
        de: `Im Gesundheitscheck mit Untersuchung, Blutabnahme und Befundbesprechung beträgt das ärztliche Honorar für beide Termine zusammen ${caDe(honorar)}, zzgl. Laborkosten.`,
        en: `In the health check-up with examination, blood sample and results discussion, the medical fee for both appointments together is ${caEn(honorar)}, plus lab costs.`,
      }
    : {
        de: `Im Laborwerte-Check beträgt das ärztliche Honorar für Telefonat, Blutabnahme und Befundbesprechung zusammen ${caDe(honorar)}, zzgl. Laborkosten.`,
        en: `In the lab value check, the medical fee for the phone call, blood sample and results discussion is ${caEn(honorar)} in total, plus lab costs.`,
      };
}

/** Antwort auf „Was kostet …?“ in den Fragen der Wert-Seiten. */
export const kostenAntwort: Localized = {
  de: `${kostenSatz('werte').de} Die voraussichtlichen Kosten erhalten Sie vorher schriftlich.`,
  en: `${kostenSatz('werte').en} You receive the expected costs in writing beforehand.`,
};

/** Kosten-Absätze einer Wert-Seite: Honorar-Satz, ein Hinweis zum Wert, Kosten vorab. */
export function kostenAbsaetze(hinweis: Localized, weg: 'werte' | 'check'): Localized<string[]> {
  return {
    de: [`${kostenSatz(weg).de} ${hinweis.de}`, kostenVorab.de],
    en: [`${kostenSatz(weg).en} ${hinweis.en}`, kostenVorab.en],
  };
}
