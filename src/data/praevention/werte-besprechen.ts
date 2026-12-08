/**
 * „Wir schauen uns Ihre Werte gemeinsam an“ (08.12.2026, Nicki und Alex, Freigabe der Leitsitzung).
 *
 * Kurzer, einladender Block oben auf Laborwerte-Check und Gesundheitscheck: Wir besprechen die Werte
 * gemeinsam, und es gibt einen schriftlichen Befundbericht (Beispielbild mit erfundenen Werten aus einer
 * Testinstanz der Praxissoftware, Design D). Bewusst keine Erklärung je Wert auf den Seiten, nur ein Link
 * zum vorhandenen Ratgeber. Kein Betrag, kein eigener Knopf. Kein Heilversprechen: „worauf Sie selbst
 * Einfluss nehmen können“ (der Bericht hat dafür „Ihr persönlicher Ratgeber“ mit „Was Sie tun können“).
 * Auf den übrigen Seiten steht höchstens ein Satz mit Verweis.
 */
import type { Localized } from '../types';

export const WERTE_BESPRECHEN_ID = 'werte-besprechen';
/** Ziel der Verweise von den allgemeinen Seiten. */
export const WERTE_BESPRECHEN_PFAD = '/praevention/laborwerte-check';

export const werteBesprechen = {
  kicker: { de: 'Ihr Befund', en: 'Your results' } satisfies Localized,
  titel: { de: 'Wir schauen uns Ihre Werte gemeinsam an', en: 'We go through your results together' } satisfies Localized,
  text: {
    de: 'Wenn alle Werte vorliegen, nehmen wir uns Zeit und gehen sie mit Ihnen in Ruhe durch: was jeder Wert bedeutet und worauf Sie selbst Einfluss nehmen können. Dazu bekommen Sie Ihren persönlichen Befundbericht, übersichtlich und zum Nachlesen.',
    en: 'Once all values are in, we take the time to go through them with you calmly: what each value means and what you can influence yourself. You also receive your personal results report, clearly laid out to read at home.',
  } satisfies Localized,
  punkte: [
    { de: 'Gemeinsam besprochen, in verständlicher Sprache', en: 'Discussed together, in plain language' },
    { de: 'Ihr Befundbericht mit allen Werten auf einen Blick', en: 'Your results report with all values at a glance' },
  ] satisfies Localized[],
  unterschrift: { de: 'Beispiel mit erfundenen Werten', en: 'Example with made-up values' } satisfies Localized,
  /** Vorn Seite 1 des Berichts, versetzt dahinter eine Seite aus „Ihr persönlicher Ratgeber“. */
  bilder: {
    vorn: {
      src: '/images/praevention/befundbericht-beispiel-seite1.webp',
      width: 1100,
      height: 1557,
      alt: {
        de: 'Beispiel-Befundbericht, erste Seite: Blutwerte mit Normbereich des Labors auf einen Blick (erfundene Werte)',
        en: 'Example results report, first page: blood values with the laboratory reference range at a glance (made-up values)',
      } satisfies Localized,
    },
    hinten: {
      src: '/images/praevention/befundbericht-beispiel-ratgeber.webp',
      width: 1100,
      height: 1557,
      alt: {
        de: 'Beispiel-Befundbericht, persönlicher Ratgeber mit „Was Sie tun können“ (erfundene Werte)',
        en: 'Example results report, personal guide with “What you can do” (made-up values)',
      } satisfies Localized,
    },
  },
  link: {
    vorsatz: { de: 'Mehr zu einzelnen Werten:', en: 'More on individual values:' } satisfies Localized,
    label: { de: 'Blutwerte einfach erklärt', en: 'Blood values explained' } satisfies Localized,
    path: '/ratgeber/blutwerte-erklaert',
  },
};

/** Ein Satz für die allgemeinen Seiten, jeweils mit Verweis auf den Block (Beispielbericht). */
export const werteBesprechenSaetze = {
  verweis: { de: 'So sieht der Befundbericht aus', en: 'See an example report' } satisfies Localized,
  praevention: {
    de: 'Ihre Werte schauen wir gemeinsam mit Ihnen an, dazu gibt es einen schriftlichen Befundbericht.',
    en: 'We go through your results together with you, and you receive a written report.',
  } satisfies Localized,
  leistungen: {
    de: 'Ihre Werte besprechen wir gemeinsam mit Ihnen.',
    en: 'We go through your results together with you.',
  } satisfies Localized,
};
