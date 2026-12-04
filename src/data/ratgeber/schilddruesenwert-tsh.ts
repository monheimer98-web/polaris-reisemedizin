/**
 * Ratgeber „Schilddrüsenwert TSH" (DE/EN), Bereich Prävention, Teil der
 * Ratgeberreihe zu einzelnen Blutwerten (Nicki über die Leitsitzung, 04.12.2026).
 * Gesucht wird „schilddrüse testen lassen" mit Kosten, Hausarzt, welcher Arzt,
 * nüchtern; „blutuntersuchung schilddrüse".
 *
 * Aussagen wie in `blutwerte-erklaert` (Abschnitt TSH) und im Laborkonzept
 * (medizin-labor.md 5 und 6): TSH als bester Einzelwert, weitere Werte erst bei
 * auffälligem TSH, Biotin pausieren, nicht während einer akuten Erkrankung
 * messen. Keine Grenzwerte in Zahlen, keine Arzneimittel. Vor dem
 * Veröffentlichen ärztlich gegenlesen.
 */
import type { ClinicalPage, Localized } from '../types';
import { laborwert, caDe, caEn } from '../praevention/preise';
import { biotinHinweis } from '../praevention/angebote/zwei-termine';
import { individuell, kostenAbsaetze } from './werte-bausteine';

export const tshSummary: Localized = {
  de: 'Was der Schilddrüsenwert TSH zeigt, bei welchen Beschwerden er weiterhilft, was ein auffälliges Ergebnis bedeutet und was die Messung kostet.',
  en: 'What the thyroid value TSH shows, which symptoms it helps with, what an abnormal result means and what the test costs.',
};

const kosten = kostenAbsaetze(
  {
    de: `Der Schilddrüsenwert TSH kostet beim Labor ${caDe(laborwert.tsh)}. Sie müssen dafür nicht nüchtern sein.`,
    en: `The thyroid value TSH costs ${caEn(laborwert.tsh)} at the laboratory. You do not need to fast.`,
  },
  'werte',
);

export const tshGuide: ClinicalPage = {
  meta: {
    title: { de: 'Schilddrüsenwert TSH: Wann ein Test sinnvoll ist', en: 'Thyroid value TSH: when a test makes sense' },
    description: {
      de: 'Schilddrüse testen lassen: Was der TSH-Wert zeigt, bei welchen Beschwerden er weiterhilft, was das Ergebnis bedeutet und was der Test kostet. Langenfeld.',
      en: 'Having your thyroid tested: what the TSH value shows, which symptoms it helps with, what the result means and what the test costs. Langenfeld.',
    },
    eyebrow: { de: 'Ratgeber Blutwerte', en: 'Blood values guide' },
    lead: {
      de: 'Ständig müde, unruhig, das Gewicht verändert sich ohne Grund, oder das Haar wird dünner? Dann fällt oft das Wort Schilddrüse. Ein einziger Blutwert, das TSH, zeigt zuverlässig, ob die Schilddrüse den Körper ausreichend versorgt. Hier lesen Sie, wann der Test sinnvoll ist, was das Ergebnis bedeutet und was er kostet.',
      en: 'Constantly tired, restless, your weight changes for no reason, or your hair is getting thinner? Then the thyroid often comes up. A single blood value, TSH, reliably shows whether the thyroid is supplying the body adequately. Here you can read when the test makes sense, what the result means and what it costs.',
    },
  },
  sections: [
    {
      id: 'was',
      heading: { de: 'Was der TSH-Wert ist', en: 'What the TSH value is' },
      body: {
        de: [
          'TSH ist das Hormon, mit dem die Hirnanhangdrüse die Schilddrüse steuert. Es ist der beste Einzelwert, um zu prüfen, ob die Schilddrüse den Körper ausreichend versorgt.',
          'Ein hoher Wert kann auf eine Unterfunktion hinweisen, ein niedriger auf eine Überfunktion. Ist das TSH auffällig, bestimmen wir aus derselben Probe weitere Schilddrüsenwerte.',
        ],
        en: [
          'TSH is the hormone with which the pituitary gland controls the thyroid. It is the best single value for checking whether the thyroid is supplying the body adequately.',
          'A high value can point to an underactive thyroid, a low one to an overactive thyroid. If TSH is abnormal, we measure further thyroid values from the same sample.',
        ],
      },
    },
    {
      id: 'fuer-wen',
      heading: { de: 'Für wen der Wert wichtig sein kann', en: 'Who the value can be important for' },
      body: { de: ['Der Schilddrüsenwert hilft weiter'], en: ['The thyroid value helps'] },
      list: {
        de: [
          'bei anhaltender Müdigkeit,',
          'bei einer Gewichtsveränderung ohne Erklärung,',
          'bei Herzrasen oder innerer Unruhe,',
          'bei Haarausfall,',
          'bei Zyklusstörungen oder Kinderwunsch,',
          'zur Kontrolle einer bekannten Schilddrüsenerkrankung.',
        ],
        en: [
          'with persistent tiredness,',
          'with an unexplained change in weight,',
          'with palpitations or inner restlessness,',
          'with hair loss,',
          'with cycle irregularities or when trying to conceive,',
          'to monitor a known thyroid condition.',
        ],
      },
    },
    {
      id: 'ergebnis',
      heading: { de: 'Was das Ergebnis bedeutet und was nicht', en: 'What the result means and what it does not' },
      body: { de: ['Wir ordnen Ihr Ergebnis schriftlich ein. Das sollten Sie dazu wissen:'], en: ['We explain your result in writing. Here is what you should know:'] },
      list: {
        de: [
          'Unauffälliger Wert: Die Schilddrüse arbeitet ausreichend. Als Ursache Ihrer Beschwerden ist sie dann unwahrscheinlich, und wir können gezielt weitersuchen.',
          'Leicht erhöhter Wert: Das ist häufig. Der Wert schwankt und normalisiert sich oft von selbst. Eine Kontrolle nach einigen Wochen schafft Klarheit.',
          'Deutlich auffälliger Wert: Wir bestimmen weitere Schilddrüsenwerte und besprechen mit Ihnen die nächsten Schritte, auf Wunsch gemeinsam mit Ihrer Hausarztpraxis.',
          'Während einer akuten Erkrankung messen wir nicht, weil der Wert dann vorübergehend verändert sein kann.',
        ],
        en: [
          'Normal value: the thyroid is working adequately. It is then unlikely to be the cause of your symptoms, and we can look further in a targeted way.',
          'Slightly raised value: this is common. The value fluctuates and often returns to normal on its own. A recheck after a few weeks brings clarity.',
          'Clearly abnormal value: we measure further thyroid values and discuss the next steps with you, together with your GP if you wish.',
          'We do not measure during an acute illness, because the value can then be temporarily altered.',
        ],
      },
      callout: {
        variant: 'info',
        title: { de: 'Biotin vor dem Test pausieren', en: 'Pause biotin before the test' },
        text: { de: biotinHinweis.de, en: biotinHinweis.en },
      },
    },
    {
      id: 'kosten',
      heading: { de: 'Was der Schilddrüsentest kostet', en: 'What the thyroid test costs' },
      body: kosten,
      links: [{ label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' }],
    },
    {
      id: 'naechster-schritt',
      heading: { de: 'Ihr nächster Schritt', en: 'Your next step' },
      body: {
        de: [
          'Buchen Sie den Ersttermin des Laborwerte-Checks: Wir besprechen kurz Ihre Beschwerden und nehmen direkt Blut ab, auch am Abend oder am Samstag. Bei Müdigkeit oder Haarausfall bestimmen wir auf Wunsch gleich den Eisenspeicher mit.',
          individuell.de,
        ],
        en: [
          'Book the first appointment of the lab value check: we briefly discuss your symptoms and take blood straight away, also in the evening or on Saturday. With tiredness or hair loss we can measure your iron stores at the same time if you wish.',
          individuell.en,
        ],
      },
      links: [
        { label: { de: 'Laborwerte-Check: Blutuntersuchung auf Wunsch', en: 'Lab value check: blood tests on request' }, path: '/praevention/laborwerte-check' },
        { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
      ],
    },
  ],
  sourceIds: ['awmfMuedigkeit', 'goae'],
  lastReviewed: new Date('2026-12-04'),
  related: [
    { label: { de: 'Laborwerte-Check', en: 'Lab value check' }, path: '/praevention/laborwerte-check' },
    { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
    { label: { de: 'Haarausfall: Was tun?', en: 'Hair loss: what to do?' }, path: '/ratgeber/haarausfall-was-tun' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
  ],
  faq: [
    {
      q: { de: 'Welcher Wert zeigt, ob die Schilddrüse in Ordnung ist?', en: 'Which value shows whether the thyroid is fine?' },
      a: {
        de: 'Das TSH. Ist es unauffällig, arbeitet die Schilddrüse ausreichend. Weitere Schilddrüsenwerte bestimmen wir, wenn das TSH auffällig ist.',
        en: 'TSH. If it is normal, the thyroid is working adequately. We measure further thyroid values if TSH is abnormal.',
      },
    },
    {
      q: { de: 'Muss ich für den Schilddrüsentest nüchtern sein?', en: 'Do I need to fast for the thyroid test?' },
      a: {
        de: 'Nein. Wichtig ist nur, Präparate mit Biotin vorher zu pausieren, weil sie den Wert verfälschen können.',
        en: 'No. The only important thing is to pause products containing biotin beforehand, as they can falsify the value.',
      },
    },
    {
      q: { de: 'Zu welchem Arzt gehe ich für einen Schilddrüsentest?', en: 'Which doctor do I see for a thyroid test?' },
      a: {
        de: 'Den TSH-Wert kann jede Arztpraxis bestimmen. Bei uns geht das ohne Überweisung; bei Beschwerden übernimmt die Krankenkasse die Messung in der Hausarztpraxis.',
        en: 'Any doctor’s practice can measure TSH. With us you need no referral; if you have symptoms, statutory insurance covers the test at your GP.',
      },
    },
    {
      q: { de: 'Mein TSH ist leicht erhöht. Was nun?', en: 'My TSH is slightly raised. What now?' },
      a: {
        de: 'Das ist häufig und normalisiert sich oft von selbst. Meist ist eine Kontrolle nach einigen Wochen der richtige nächste Schritt.',
        en: 'This is common and often returns to normal on its own. Usually a recheck after a few weeks is the right next step.',
      },
    },
    {
      q: { de: 'Was kostet der Schilddrüsentest?', en: 'What does the thyroid test cost?' },
      a: {
        de: `Der TSH-Wert kostet beim Labor ${caDe(laborwert.tsh)}. Dazu kommt das ärztliche Honorar für den Termin. Die voraussichtlichen Kosten erhalten Sie vorher schriftlich.`,
        en: `The TSH value costs ${caEn(laborwert.tsh)} at the laboratory. The medical fee for the appointment is added. You receive the expected costs in writing beforehand.`,
      },
    },
  ],
};
