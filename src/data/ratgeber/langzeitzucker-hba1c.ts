/**
 * Ratgeber „Langzeitzucker HbA1c" (DE/EN), Bereich Prävention, Teil der
 * Ratgeberreihe zu einzelnen Blutwerten (Nicki über die Leitsitzung, 04.12.2026).
 *
 * Aussagen wie in `blutwerte-erklaert` (Abschnitt Nüchternzucker und HbA1c) und
 * im Laborkonzept (medizin-labor.md 5): Durchschnitt der letzten etwa acht bis
 * zwölf Wochen, keine Nüchternheit, Störgrößen (Blutarmut, Eisenmangel,
 * Blutverlust, Schwangerschaft, Varianten des roten Blutfarbstoffs). Quellen
 * `gbaGesundheitsuntersuchung`, `escPraevention2021`. Keine Grenzwerte in
 * Zahlen, keine Arzneimittel. Vor dem Veröffentlichen ärztlich gegenlesen.
 */
import type { ClinicalPage, Localized } from '../types';
import { individuell, kostenAbsaetze, kostenAntwort } from './werte-bausteine';

export const hba1cSummary: Localized = {
  de: 'Was der Langzeitzucker HbA1c zeigt, für wen er wichtig ist, was ein erhöhter Wert bedeutet und was die Messung kostet.',
  en: 'What the long-term blood sugar value HbA1c shows, who it matters for, what a raised value means and what the test costs.',
};

const kosten = kostenAbsaetze(
  {
    de: 'Für den Langzeitzucker HbA1c müssen Sie nicht nüchtern sein.',
    en: 'You do not need to fast for the long-term blood sugar value HbA1c.',
  },
  'werte',
);

export const hba1cGuide: ClinicalPage = {
  meta: {
    title: { de: 'Langzeitzucker HbA1c: Was der Wert über Ihren Blutzucker sagt', en: 'Long-term blood sugar HbA1c: what the value says about your blood sugar' },
    description: {
      de: 'HbA1c testen lassen: Was der Langzeitzucker zeigt, für wen er wichtig ist, was ein erhöhter Wert bedeutet und was der Test kostet. Ohne nüchtern zu sein.',
      en: 'Having your HbA1c tested: what long-term blood sugar shows, who it matters for, what a raised value means and what the test costs. No fasting needed.',
    },
    eyebrow: { de: 'Ratgeber Blutwerte', en: 'Blood values guide' },
    lead: {
      de: 'Ein erhöhter Blutzucker macht lange keine Beschwerden. Der Langzeitzucker HbA1c zeigt mit einer einzigen Blutabnahme, wo Sie stehen, ganz ohne nüchtern zu sein. Hier lesen Sie, für wen der Wert wichtig ist, was das Ergebnis bedeutet und was die Messung kostet.',
      en: 'Raised blood sugar causes no symptoms for a long time. The long-term value HbA1c shows where you stand with a single blood sample, with no need to fast. Here you can read who the value matters for, what the result means and what the test costs.',
    },
  },
  sections: [
    {
      id: 'was',
      heading: { de: 'Was der HbA1c ist', en: 'What HbA1c is' },
      body: {
        de: [
          'Der HbA1c, auch Langzeitzucker genannt, zeigt den durchschnittlichen Blutzucker der letzten etwa acht bis zwölf Wochen. Er hängt nicht davon ab, was Sie am Tag der Blutabnahme gegessen haben.',
          'Der Nüchternzucker ist dagegen eine Momentaufnahme nach mindestens acht Stunden ohne Essen. Er zeigt, ob Ihr Körper den Zucker über Nacht gut reguliert. Beide Werte ergänzen sich.',
        ],
        en: [
          'HbA1c, also called long-term blood sugar, shows your average blood sugar over roughly the last eight to twelve weeks. It does not depend on what you ate on the day of the blood sample.',
          'Fasting blood sugar, by contrast, is a snapshot after at least eight hours without food. It shows whether your body regulates sugar well overnight. The two values complement each other.',
        ],
      },
    },
    {
      id: 'fuer-wen',
      heading: { de: 'Für wen der Wert wichtig sein kann', en: 'Who the value can be important for' },
      body: {
        de: ['Sinnvoll ist der Blutzucker ab 35 Jahren im Rahmen einer Gesundheitsuntersuchung. Früher lohnt er sich'],
        en: ['Checking blood sugar makes sense from the age of 35 as part of a health check. It is worthwhile earlier'],
      },
      list: {
        de: ['bei Übergewicht,', 'bei Bluthochdruck,', 'bei Diabetes in der Familie,', 'nach einem Schwangerschaftsdiabetes.'],
        en: ['if you are overweight,', 'with high blood pressure,', 'with diabetes in the family,', 'after gestational diabetes.'],
      },
    },
    {
      id: 'ergebnis',
      heading: { de: 'Was das Ergebnis bedeutet und was nicht', en: 'What the result means and what it does not' },
      body: {
        de: [
          'Der Wert zeigt, ob Ihr Blutzucker im normalen Bereich liegt, leicht erhöht ist oder für einen Diabetes spricht. Ist er erhöht, messen wir zur Bestätigung noch einmal.',
          'Ein leicht erhöhter Wert ist eine Chance: Wer ihn früh kennt, kann mit Ernährung, Bewegung und Gewicht gegensteuern. Dabei begleiten wir Sie in der Sprechstunde Ernährung, Gewicht und Stoffwechsel.',
          'In manchen Situationen kann der HbA1c falsch ausfallen: bei Blutarmut, Eisenmangel, nach einem Blutverlust, in der Schwangerschaft und bei manchen angeborenen Varianten des roten Blutfarbstoffs. Dann nehmen wir den Nüchternzucker dazu.',
        ],
        en: [
          'The value shows whether your blood sugar is in the normal range, slightly raised or suggests diabetes. If it is raised, we measure again to confirm.',
          'A slightly raised value is an opportunity: if you know about it early, you can counteract it with diet, exercise and weight. We support you with this in the nutrition, weight and metabolism consultation.',
          'In some situations HbA1c can be inaccurate: with anaemia, iron deficiency, after blood loss, in pregnancy and with some inherited variants of haemoglobin. We then add fasting blood sugar.',
        ],
      },
      links: [{ label: { de: 'Ernährung, Gewicht und Stoffwechsel: ärztlich begleitet', en: 'Nutrition, weight and metabolism: medically guided' }, path: '/praevention/gewicht-und-stoffwechsel' }],
    },
    {
      id: 'kosten',
      heading: { de: 'Was der HbA1c-Test kostet', en: 'What the HbA1c test costs' },
      body: kosten,
      links: [{ label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' }],
    },
    {
      id: 'naechster-schritt',
      heading: { de: 'Ihr nächster Schritt', en: 'Your next step' },
      body: {
        de: [
          'Der Langzeitzucker ist im Blut-Check-up enthalten, zusammen mit Blutzucker, Blutfetten, Leber- und Nierenwerten. Möchten Sie nur diesen Wert, buchen Sie den Laborwerte-Check: Wir rufen Sie an, die Blutabnahme buchen Sie danach über Ihren persönlichen Link, je nach Woche auch am Abend oder am Samstag. Für den HbA1c müssen Sie nicht nüchtern sein. Wenn Sie Ihr Risiko für Herz und Gefäße insgesamt kennen möchten, ist der Gesundheitscheck der passende Weg; der Langzeitzucker gehört dort dazu.',
          individuell.de,
        ],
        en: [
          'Long-term blood sugar is included in the blood check-up, together with blood sugar, blood lipids, liver and kidney values. If you only want this value, book the lab value check: we call you, and you then book the blood sample via your personal link, depending on the week also in the evening or on Saturday. You do not need to fast for HbA1c. If you want to know your overall cardiovascular risk, the health check-up is the right route; long-term blood sugar is part of it.',
          individuell.en,
        ],
      },
      links: [
        { label: { de: 'Blut-Check-up: HbA1c ist dabei', en: 'Blood check-up: HbA1c is included' }, path: '/praevention/blut-check-up' },
        { label: { de: 'Laborwerte-Check: Blutuntersuchung auf Wunsch', en: 'Lab value check: blood tests on request' }, path: '/praevention/laborwerte-check' },
        { label: { de: 'Gesundheitscheck mit Risikoeinschätzung', en: 'Health check-up with risk assessment' }, path: '/praevention/gesundheitscheck' },
      ],
    },
  ],
  sourceIds: ['gbaGesundheitsuntersuchung', 'escPraevention2021', 'goae'],
  lastReviewed: new Date('2026-12-04'),
  related: [
    { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
    { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    { label: { de: 'Ernährung, Gewicht und Stoffwechsel', en: 'Nutrition, weight and metabolism' }, path: '/praevention/gewicht-und-stoffwechsel' },
    { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
  ],
  faq: [
    {
      q: { de: 'Muss ich für den HbA1c nüchtern sein?', en: 'Do I need to fast for HbA1c?' },
      a: {
        de: 'Nein. Der Langzeitzucker hängt nicht von der letzten Mahlzeit ab. Sie können auch am Abend oder am Samstag zur Blutabnahme kommen.',
        en: 'No. Long-term blood sugar does not depend on your last meal. You can also come for the blood sample in the evening or on Saturday.',
      },
    },
    {
      q: { de: 'Was ist der Unterschied zwischen HbA1c und Nüchternzucker?', en: 'What is the difference between HbA1c and fasting blood sugar?' },
      a: {
        de: 'Der HbA1c zeigt den Durchschnitt der letzten etwa acht bis zwölf Wochen, der Nüchternzucker eine Momentaufnahme nach mindestens acht Stunden ohne Essen.',
        en: 'HbA1c shows the average of roughly the last eight to twelve weeks, fasting blood sugar a snapshot after at least eight hours without food.',
      },
    },
    {
      q: { de: 'Zahlt die Krankenkasse den Blutzuckertest?', en: 'Does health insurance pay for the blood sugar test?' },
      a: {
        de: 'Gesetzlich Versicherte erhalten den Blutzucker ab 35 Jahren alle drei Jahre mit der Gesundheitsuntersuchung in der Hausarztpraxis. Bei uns können Sie den Langzeitzucker jederzeit als Selbstzahler bestimmen lassen.',
        en: 'People with statutory insurance receive a blood sugar test every three years from the age of 35 as part of the health check at their GP. With us you can have long-term blood sugar measured at any time as a self-paying patient.',
      },
    },
    {
      q: { de: 'Mein Wert ist leicht erhöht. Was kann ich tun?', en: 'My value is slightly raised. What can I do?' },
      a: {
        de: 'Früh erkannt lässt sich viel tun: Ernährung, Bewegung und Gewicht beeinflussen den Blutzucker. Wir besprechen mit Ihnen, was bei Ihnen am meisten bringt.',
        en: 'When detected early, a lot can be done: diet, exercise and weight influence blood sugar. We discuss with you what will make the biggest difference for you.',
      },
    },
    {
      q: { de: 'Was kostet der HbA1c-Test?', en: 'What does the HbA1c test cost?' },
      a: {
        de: kostenAntwort.de,
        en: kostenAntwort.en,
      },
    },
  ],
};
