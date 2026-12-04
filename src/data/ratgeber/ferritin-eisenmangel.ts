/**
 * Ratgeber „Ferritin und Eisenmangel" (DE/EN), Bereich Prävention, Teil der
 * Ratgeberreihe zu einzelnen Blutwerten (Nicki über die Leitsitzung, 04.12.2026).
 * Gesucht wird „eisenmangel testen lassen", „wo kann ich eisenmangel testen
 * lassen", „ferritin"; bei Haarausfall und Müdigkeit der am häufigsten gefragte
 * Wert.
 *
 * Aussagen wie in `blutwerte-erklaert` (Abschnitt Ferritin), im Vitamin-Ratgeber
 * und im Laborkonzept (medizin-labor.md 5 und 6): Ferritin mit kleinem Blutbild,
 * Eisen allein schwankt, nicht im Infekt messen, niedriger Speicher bei Männern
 * und nach den Wechseljahren abklären. Keine Präparate, keine Grenzwerte in
 * Zahlen. Vor dem Veröffentlichen ärztlich gegenlesen.
 */
import type { ClinicalPage, Localized } from '../types';
import { laborwert, caDe, caEn } from '../praevention/preise';
import { individuell, kostenAbsaetze } from './werte-bausteine';

export const ferritinSummary: Localized = {
  de: 'Was Ferritin über Ihren Eisenspeicher sagt, für wen der Wert wichtig ist, was ein niedriges Ergebnis bedeutet und was die Messung kostet.',
  en: 'What ferritin says about your iron stores, who the value matters for, what a low result means and what the test costs.',
};

const kosten = kostenAbsaetze(
  {
    de: `Ferritin mit kleinem Blutbild kostet beim Labor ${caDe(laborwert.ferritinMitBlutbild)}. Sie müssen dafür nicht nüchtern sein.`,
    en: `Ferritin with a basic blood count costs ${caEn(laborwert.ferritinMitBlutbild)} at the laboratory. You do not need to fast.`,
  },
  'werte',
);

export const ferritinGuide: ClinicalPage = {
  meta: {
    title: { de: 'Ferritin und Eisenmangel: Was der Eisenspeicher zeigt', en: 'Ferritin and iron deficiency: what your iron stores show' },
    description: {
      de: 'Eisenmangel testen lassen: Was Ferritin zeigt, für wen der Wert wichtig ist, was ein niedriges Ergebnis bedeutet und was der Test kostet. Langenfeld.',
      en: 'Testing for iron deficiency: what ferritin shows, who the value matters for, what a low result means and what the test costs. Langenfeld.',
    },
    eyebrow: { de: 'Ratgeber Blutwerte', en: 'Blood values guide' },
    lead: {
      de: 'Müde, blass, mehr Haare in der Bürste? Oft lohnt ein Blick auf den Eisenspeicher. Ferritin zeigt, wie gut er gefüllt ist, und ist damit aussagekräftiger als das Eisen im Blut. Hier lesen Sie, für wen der Wert wichtig ist, was das Ergebnis bedeutet und was die Messung kostet.',
      en: 'Tired, pale, more hair in the brush? It is often worth looking at your iron stores. Ferritin shows how well they are filled and is therefore more informative than iron in the blood. Here you can read who the value matters for, what the result means and what the test costs.',
    },
  },
  sections: [
    {
      id: 'was',
      heading: { de: 'Was Ferritin ist', en: 'What ferritin is' },
      body: {
        de: [
          'Ferritin ist das Speichereiweiß für Eisen. Der Wert im Blut zeigt, wie gut Ihre Eisenspeicher gefüllt sind. Das Eisen im Blut selbst schwankt über den Tag stark und sagt allein wenig aus.',
          'Wir bestimmen Ferritin zusammen mit einem kleinen Blutbild. So sehen wir auch, ob schon zu wenig roter Blutfarbstoff vorhanden ist.',
        ],
        en: [
          'Ferritin is the storage protein for iron. The value in the blood shows how well your iron stores are filled. Iron in the blood itself varies strongly over the day and tells you little on its own.',
          'We measure ferritin together with a basic blood count. This also shows whether there is already too little haemoglobin.',
        ],
      },
    },
    {
      id: 'fuer-wen',
      heading: { de: 'Für wen der Wert wichtig sein kann', en: 'Who the value can be important for' },
      body: { de: ['Ein Blick auf den Eisenspeicher lohnt sich besonders'], en: ['A look at your iron stores is particularly worthwhile'] },
      list: {
        de: [
          'bei starker Regelblutung,',
          'nach einer Schwangerschaft,',
          'bei rein pflanzlicher Ernährung,',
          'bei regelmäßiger Blutspende,',
          'bei viel Ausdauersport,',
          'bei vermehrtem Haarausfall,',
          'bei anhaltender Müdigkeit, zusammen mit weiteren Werten.',
        ],
        en: [
          'with heavy periods,',
          'after a pregnancy,',
          'with a purely plant-based diet,',
          'if you donate blood regularly,',
          'with a lot of endurance sport,',
          'with increased hair loss,',
          'with persistent tiredness, together with other values.',
        ],
      },
      links: [
        { label: { de: 'Haarausfall: Was tun?', en: 'Hair loss: what to do?' }, path: '/ratgeber/haarausfall-was-tun' },
        { label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
      ],
    },
    {
      id: 'ergebnis',
      heading: { de: 'Was das Ergebnis bedeutet und was nicht', en: 'What the result means and what it does not' },
      list: {
        de: [
          'Niedriger Wert: Der Eisenspeicher ist leer oder fast leer. Dann klären wir die Ursache und besprechen, wie Sie den Speicher wieder auffüllen.',
          'Bei Männern und bei Frauen nach den Wechseljahren braucht ein niedriger Speicherwert immer eine Abklärung der Ursache.',
          'Unauffälliger Wert: Der Speicher ist gefüllt. Eisen zusätzlich einzunehmen bringt dann nichts, und zu viel Eisen schadet.',
          'Während eines Infekts oder einer Entzündung kann Ferritin falsch hoch ausfallen. Dann messen wir später.',
        ],
        en: [
          'Low value: the iron stores are empty or almost empty. We then clarify the cause and discuss how to replenish them.',
          'In men and in women after menopause, a low value always needs the cause to be clarified.',
          'Normal value: the stores are filled. Taking extra iron then brings no benefit, and too much iron is harmful.',
          'During an infection or inflammation, ferritin can be falsely high. In that case we measure later.',
        ],
      },
      body: {
        de: ['Wir ordnen Ihr Ergebnis schriftlich ein. Welcher Wert für Sie niedrig ist, hängt vom Labor und von Ihrer Situation ab. Das sollten Sie dazu wissen:'],
        en: ['We explain your result in writing. Which value is low for you depends on the laboratory and on your situation. Here is what you should know:'],
      },
      callout: {
        variant: 'info',
        title: { de: 'Eisen erst nach der Messung', en: 'Iron only after the test' },
        text: {
          de: 'Nehmen Sie Eisen gezielt, wenn ein Mangel gemessen ist. So wissen Sie, dass es Ihnen nützt, und können den Erfolg später am Wert sehen.',
          en: 'Take iron specifically once a deficiency has been measured. That way you know it benefits you, and you can later see the effect in the value.',
        },
      },
    },
    {
      id: 'kosten',
      heading: { de: 'Was der Ferritin-Test kostet', en: 'What the ferritin test costs' },
      body: kosten,
      links: [{ label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' }],
    },
    {
      id: 'naechster-schritt',
      heading: { de: 'Ihr nächster Schritt', en: 'Your next step' },
      body: {
        de: [
          'Buchen Sie den Ersttermin des Laborwerte-Checks: Wir besprechen kurz Ihre Frage und nehmen direkt Blut ab, auch am Abend oder am Samstag. Geht es Ihnen vor allem um Ihr Haar, ist die Haarsprechstunde der passende Weg; Ferritin gehört dort dazu.',
          individuell.de,
        ],
        en: [
          'Book the first appointment of the lab value check: we briefly discuss your question and take blood straight away, also in the evening or on Saturday. If your main concern is your hair, the hair consultation is the right route; ferritin is part of it.',
          individuell.en,
        ],
      },
      links: [
        { label: { de: 'Laborwerte-Check: Blutuntersuchung auf Wunsch', en: 'Lab value check: blood tests on request' }, path: '/praevention/laborwerte-check' },
        { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
      ],
    },
  ],
  sourceIds: ['awmfMuedigkeit', 'goae'],
  lastReviewed: new Date('2026-12-04'),
  related: [
    { label: { de: 'Laborwerte-Check', en: 'Lab value check' }, path: '/praevention/laborwerte-check' },
    { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
    { label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
    { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
  ],
  faq: [
    {
      q: { de: 'Wo kann ich Eisenmangel testen lassen?', en: 'Where can I get tested for iron deficiency?' },
      a: {
        de: 'Bei uns in Langenfeld ohne Überweisung: Wir bestimmen Ferritin mit einem kleinen Blutbild und ordnen das Ergebnis schriftlich ein. Bei Beschwerden übernimmt die Krankenkasse die Messung in der Hausarztpraxis.',
        en: 'With us in Langenfeld without a referral: we measure ferritin with a basic blood count and explain the result in writing. If you have symptoms, statutory insurance covers the test at your GP.',
      },
    },
    {
      q: { de: 'Reicht es, das Eisen im Blut zu messen?', en: 'Is it enough to measure iron in the blood?' },
      a: {
        de: 'Nein. Das Eisen im Blut schwankt über den Tag stark. Aussagekräftig ist das Ferritin, weil es den Speicher zeigt.',
        en: 'No. Iron in the blood varies strongly over the day. Ferritin is the informative value because it shows the stores.',
      },
    },
    {
      q: { de: 'Muss ich nüchtern sein?', en: 'Do I need to fast?' },
      a: { de: 'Nein. Sie können auch am Abend oder am Samstag zur Blutabnahme kommen.', en: 'No. You can also come for the blood sample in the evening or on Saturday.' },
    },
    {
      q: { de: 'Kann Eisenmangel Haarausfall auslösen?', en: 'Can iron deficiency cause hair loss?' },
      a: {
        de: 'Ein leerer Eisenspeicher kann zu vermehrtem Haarausfall beitragen, zum Beispiel nach einer Schwangerschaft oder bei starker Regelblutung. Deshalb gehört Ferritin zu den Blutwerten der Haarsprechstunde.',
        en: 'Empty iron stores can contribute to increased hair loss, for example after a pregnancy or with heavy periods. That is why ferritin is one of the blood tests in the hair consultation.',
      },
    },
    {
      q: { de: 'Was kostet der Ferritin-Test?', en: 'What does the ferritin test cost?' },
      a: {
        de: `Ferritin mit kleinem Blutbild kostet beim Labor ${caDe(laborwert.ferritinMitBlutbild)}. Dazu kommt das ärztliche Honorar für den Termin. Die voraussichtlichen Kosten erhalten Sie vorher schriftlich.`,
        en: `Ferritin with a basic blood count costs ${caEn(laborwert.ferritinMitBlutbild)} at the laboratory. The medical fee for the appointment is added. You receive the expected costs in writing beforehand.`,
      },
    },
  ],
};
