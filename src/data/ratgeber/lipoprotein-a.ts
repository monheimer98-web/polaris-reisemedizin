/**
 * Ratgeber „Lipoprotein(a)" (DE/EN), Bereich Prävention. Text nach dem Entwurf
 * der Sitzung „Prävention live" vom 20.11.2026 (lpa-ratgeber-entwurf.md), von
 * Nicki am 04.12.2026 als Beispiel für die Ratgeberreihe genannt. Gesucht wird
 * „lipoprotein a testen lassen (kosten)"; Trends NRW 20.11.2026: rund 18-mal
 * „gelbfieberimpfung".
 *
 * Quellen: `easLpa2022` (einmal im Leben messen, Schwellen, Familie testen),
 * `escEasLipide2019` (über 180 mg/dl Risiko wie bei angeborener
 * Fettstoffwechselstörung). Kein Arzneimittel genannt. Vor dem Veröffentlichen
 * ärztlich gegenlesen; dabei prüfen, ob der Satz zum Senken des Werts noch dem
 * Stand entspricht. Betrag `laborwert.lpa` mit dem Labor abgleichen.
 */
import type { ClinicalPage, Localized } from '../types';
import { laborwert, caDe, caEn } from '../praevention/preise';
import { individuell, kostenAbsaetze } from './werte-bausteine';

export const lipoproteinASummary: Localized = {
  de: 'Was Lp(a) ist, warum ein einziger Test im Leben reicht, was ein hoher Wert bedeutet und was die Messung kostet.',
  en: 'What Lp(a) is, why a single test in a lifetime is enough, what a high value means and what the test costs.',
};

const kosten = kostenAbsaetze(
  {
    de: `Die Lp(a)-Messung kostet beim Labor ${caDe(laborwert.lpa)}. Sie müssen dafür nicht nüchtern sein.`,
    en: `The Lp(a) test costs ${caEn(laborwert.lpa)} at the laboratory. You do not need to fast.`,
  },
  'check',
);

export const lipoproteinAGuide: ClinicalPage = {
  meta: {
    title: { de: 'Lipoprotein(a): Warum ein Test im Leben reicht', en: 'Lipoprotein(a): why one test in a lifetime is enough' },
    description: {
      de: 'Lipoprotein(a) ist ein vererbtes Blutfett. Für wen die Messung wichtig ist, was ein hoher Wert bedeutet und was der Test kostet. Langenfeld bei Düsseldorf.',
      en: 'Lipoprotein(a) is an inherited blood lipid. Who should have it measured, what a high value means and what the test costs. Langenfeld near Düsseldorf.',
    },
    eyebrow: { de: 'Ratgeber Blutwerte', en: 'Blood values guide' },
    lead: {
      de: 'Lipoprotein(a), kurz Lp(a), ist ein Blutfett, dessen Höhe vor allem vererbt ist. Ein hoher Wert erhöht das Risiko für Herzinfarkt und Schlaganfall, auch wenn Cholesterin und die übrigen Werte gut sind. Etwa jeder fünfte Mensch hat einen erhöhten Wert, meist ohne es zu wissen. Ein einziger Test schafft Klarheit.',
      en: 'Lipoprotein(a), Lp(a) for short, is a blood lipid whose level is mainly inherited. A high value raises the risk of heart attack and stroke, even if cholesterol and the other values are good. About one in five people has a raised value, usually without knowing it. A single test brings clarity.',
    },
  },
  sections: [
    {
      id: 'was',
      heading: { de: 'Was Lp(a) ist', en: 'What Lp(a) is' },
      body: { de: ['Lp(a) ist ein Teilchen im Blut, das Cholesterin transportiert, ähnlich wie das LDL-Cholesterin.'], en: ['Lp(a) is a particle in the blood that transports cholesterol, similar to LDL cholesterol.'] },
      list: {
        de: [
          'Seine Höhe steht schon in der Kindheit fest und bleibt ein Leben lang ähnlich.',
          'Ernährung, Bewegung und Gewicht ändern den Wert kaum.',
          'Der übliche Cholesterintest misst Lp(a) nicht mit. Dafür braucht es eine eigene Messung.',
        ],
        en: [
          'Its level is set in childhood and stays similar throughout life.',
          'Diet, exercise and weight hardly change the value.',
          'The usual cholesterol test does not include Lp(a). It needs a separate measurement.',
        ],
      },
    },
    {
      id: 'fuer-wen',
      heading: { de: 'Für wen die Messung wichtig sein kann', en: 'Who the test can be important for' },
      body: {
        de: ['Die Europäische Atherosklerose-Gesellschaft empfiehlt, Lp(a) bei jedem Erwachsenen einmal im Leben zu bestimmen. Besonders sinnvoll ist es,'],
        en: ['The European Atherosclerosis Society recommends measuring Lp(a) once in a lifetime in every adult. It is particularly useful'],
      },
      list: {
        de: [
          'wenn Eltern oder Geschwister früh einen Herzinfarkt oder Schlaganfall hatten, bei Männern vor dem 55., bei Frauen vor dem 65. Lebensjahr,',
          'wenn in der Familie ein hoher Lp(a)-Wert bekannt ist,',
          'wenn Sie selbst schon eine Herz-Kreislauf-Erkrankung haben und die Ursache unklar ist,',
          'wenn Ihr Risiko für Herz und Kreislauf knapp an einer Grenze liegt und das Ergebnis die Entscheidung ändern würde.',
        ],
        en: [
          'if parents or siblings had a heart attack or stroke early, in men before 55, in women before 65,',
          'if a high Lp(a) value is known in the family,',
          'if you already have cardiovascular disease and the cause is unclear,',
          'if your cardiovascular risk is close to a threshold and the result would change the decision.',
        ],
      },
    },
    {
      id: 'ergebnis',
      heading: { de: 'Was das Ergebnis bedeutet und was nicht', en: 'What the result means and what it does not' },
      body: {
        de: ['Labore geben Lp(a) in mg/dl oder in nmol/l an. Die beiden Einheiten lassen sich nicht genau umrechnen. Grob gilt:'],
        en: ['Laboratories report Lp(a) in mg/dl or in nmol/l. The two units cannot be converted exactly. As a rough guide:'],
      },
      list: {
        de: [
          'unter 30 mg/dl (etwa 75 nmol/l): kein erhöhtes Risiko durch Lp(a),',
          'über 50 mg/dl (etwa 125 nmol/l): erhöhtes Risiko,',
          'über 180 mg/dl (etwa 430 nmol/l): sehr hohes Risiko, ähnlich wie bei einer angeborenen Fettstoffwechselstörung.',
        ],
        en: [
          'below 30 mg/dl (about 75 nmol/l): no increased risk from Lp(a),',
          'above 50 mg/dl (about 125 nmol/l): increased risk,',
          'above 180 mg/dl (about 430 nmol/l): very high risk, similar to an inherited lipid disorder.',
        ],
      },
      callout: {
        variant: 'info',
        title: { de: 'Ein hoher Wert ist keine Krankheit', en: 'A high value is not a disease' },
        text: {
          de: 'Er ist ein Hinweis, die übrigen Risikofaktoren ernster zu nehmen: LDL-Cholesterin, Blutdruck, Rauchen, Bewegung, Gewicht und Blutzucker. Was Ihr Wert für Sie bedeutet, besprechen wir mit Ihnen. Bei einem hohen Wert lohnt es sich, wenn auch Eltern, Geschwister und Kinder einmal messen lassen.',
          en: 'It is a signal to take the other risk factors more seriously: LDL cholesterol, blood pressure, smoking, exercise, weight and blood sugar. We discuss with you what your value means for you. If the value is high, it is worthwhile for parents, siblings and children to be tested once as well.',
        },
      },
    },
    {
      id: 'kosten',
      heading: { de: 'Was die Lp(a)-Messung kostet', en: 'What the Lp(a) test costs' },
      body: kosten,
      links: [
        { label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' },
        { label: { de: 'Cholesterin und Blutfette verstehen', en: 'Understanding cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
      ],
    },
    {
      id: 'naechster-schritt',
      heading: { de: 'Ihr nächster Schritt', en: 'Your next step' },
      body: {
        de: [
          'Am meisten sagt Lp(a) zusammen mit Blutdruck, Blutfetten und Blutzucker. Deshalb bestimmen wir den Wert am liebsten einmalig im Gesundheitscheck mit und rechnen Ihr persönliches Risiko für Herz und Gefäße aus.',
          individuell.de,
        ],
        en: [
          'Lp(a) tells you most together with blood pressure, blood lipids and blood sugar. That is why we prefer to measure it once as part of the health check-up and calculate your personal cardiovascular risk.',
          individuell.en,
        ],
      },
      links: [
        { label: { de: 'Gesundheitscheck mit Risikoeinschätzung', en: 'Health check-up with risk assessment' }, path: '/praevention/gesundheitscheck' },
        { label: { de: 'Laborwerte-Check: einzelne Werte auf Wunsch', en: 'Lab value check: single values on request' }, path: '/praevention/laborwerte-check' },
      ],
    },
  ],
  sourceIds: ['easLpa2022', 'escEasLipide2019', 'goae'],
  lastReviewed: new Date('2026-12-04'),
  related: [
    { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
    { label: { de: 'Beispielkosten', en: 'Example fees' }, path: '/praevention/kosten' },
  ],
  faq: [
    {
      q: { de: 'Muss ich Lp(a) regelmäßig kontrollieren?', en: 'Do I need to check Lp(a) regularly?' },
      a: { de: 'Nein. Der Wert bleibt meist ein Leben lang ähnlich. Ein Test reicht in der Regel.', en: 'No. The value usually stays similar throughout life. One test is generally enough.' },
    },
    {
      q: { de: 'Gehört Lp(a) zum normalen Cholesterintest?', en: 'Is Lp(a) part of the normal cholesterol test?' },
      a: {
        de: 'Nein. Lp(a) wird eigens bestimmt. Wenn Sie frühere Blutwerte haben, bringen Sie sie mit; wir sehen nach, ob der Wert schon dabei war.',
        en: 'No. Lp(a) is measured separately. If you have earlier blood results, bring them along; we check whether the value was already included.',
      },
    },
    {
      q: { de: 'Kann ich Lp(a) durch Ernährung senken?', en: 'Can I lower Lp(a) through diet?' },
      a: {
        de: 'Kaum. Eine gesunde Ernährung lohnt sich trotzdem, weil sie das LDL-Cholesterin und den Blutdruck günstig beeinflusst. Bei einem hohen Lp(a) zählen diese Werte besonders.',
        en: 'Hardly. A healthy diet is still worthwhile because it has a favourable effect on LDL cholesterol and blood pressure. With a high Lp(a), these values matter particularly.',
      },
    },
    {
      q: { de: 'Ab welchem Alter ist der Test sinnvoll?', en: 'From what age does the test make sense?' },
      a: {
        de: 'Bei Erwachsenen jederzeit. Gab es in der Familie früh Herzinfarkte oder einen bekannt hohen Wert, lohnt sich der Test besonders.',
        en: 'At any time in adults. If there were early heart attacks or a known high value in the family, the test is particularly worthwhile.',
      },
    },
    {
      q: { de: 'Was kostet der Lp(a)-Test?', en: 'What does the Lp(a) test cost?' },
      a: {
        de: `Beim Labor ${caDe(laborwert.lpa)}. Dazu kommt das ärztliche Honorar für den Termin. Die voraussichtlichen Kosten erhalten Sie vorher schriftlich.`,
        en: `${caEn(laborwert.lpa)} at the laboratory. The medical fee for the appointment is added. You receive the expected costs in writing beforehand.`,
      },
    },
  ],
};
