/**
 * Ratgeber „Cholesterin und Blutfette" (DE/EN), Bereich Prävention, Teil der
 * Ratgeberreihe zu einzelnen Blutwerten (Nicki über die Leitsitzung, 04.12.2026).
 * Gesucht wird „cholesterin testen lassen", „wo kann man cholesterin testen
 * lassen", „bluttest herzinfarkt".
 *
 * Aussagen wie in `blutwerte-erklaert` (Abschnitt Blutfette) und im Laborkonzept
 * (medizin-labor.md 5): LDL als wichtigster Wert, Risiko erst zusammen mit
 * Alter, Blutdruck, Rauchen, Blutzucker und Familie, meist nicht nüchtern.
 * Quellen `escEasLipide2019`, `escPraevention2021`, `gbaGesundheitsuntersuchung`.
 * Keine Zielwerte in Zahlen, keine Arzneimittel. Vor dem Veröffentlichen
 * ärztlich gegenlesen.
 */
import type { ClinicalPage, Localized } from '../types';
import { individuell, kostenAbsaetze, kostenAntwort } from './werte-bausteine';

export const blutfetteSummary: Localized = {
  de: 'Was LDL, HDL und Triglyzeride zeigen, für wen die Blutfette wichtig sind, was ein Ergebnis bedeutet und was die Messung kostet.',
  en: 'What LDL, HDL and triglycerides show, who blood lipids matter for, what a result means and what the test costs.',
};

const kosten = kostenAbsaetze(
  {
    de: 'Zu den Blutfetten gehören Gesamtcholesterin, LDL, HDL und Triglyzeride. Nüchtern müssen Sie meist nicht sein.',
    en: 'The blood lipids comprise total cholesterol, LDL, HDL and triglycerides. You usually do not need to fast.',
  },
  'check',
);

export const blutfetteGuide: ClinicalPage = {
  meta: {
    title: { de: 'Cholesterin und Blutfette: LDL, HDL und Triglyzeride verstehen', en: 'Cholesterol and blood lipids: understanding LDL, HDL and triglycerides' },
    description: {
      de: 'Cholesterin testen lassen: Was LDL, HDL und Triglyzeride zeigen, für wen die Werte wichtig sind, was das Ergebnis bedeutet und was der Test kostet.',
      en: 'Having your cholesterol tested: what LDL, HDL and triglycerides show, who the values matter for, what the result means and what the test costs.',
    },
    eyebrow: { de: 'Ratgeber Blutwerte', en: 'Blood values guide' },
    lead: {
      de: 'Hohe Blutfette spürt man nicht. Trotzdem gehören sie zu den wichtigsten Stellschrauben für Herz und Gefäße, und sie lassen sich gut beeinflussen. Hier lesen Sie, was LDL, HDL und Triglyzeride zeigen, für wen die Werte wichtig sind und was die Messung kostet.',
      en: 'You cannot feel high blood lipids. Yet they are among the most important levers for your heart and blood vessels, and they can be influenced well. Here you can read what LDL, HDL and triglycerides show, who the values matter for and what the test costs.',
    },
  },
  sections: [
    {
      id: 'was',
      heading: { de: 'Was die Blutfette sind', en: 'What blood lipids are' },
      body: { de: ['Zu den Blutfetten gehören vier Werte, die wir zusammen bestimmen:'], en: ['Blood lipids comprise four values that we measure together:'] },
      list: {
        de: [
          'LDL-Cholesterin lagert sich in den Gefäßwänden ab. Es ist der wichtigste Blutfett-Wert für das Risiko von Herzinfarkt und Schlaganfall; die meisten Empfehlungen richten sich nach ihm.',
          'HDL-Cholesterin wird oft als „gutes“ Cholesterin bezeichnet.',
          'Triglyzeride steigen nach dem Essen und nach Alkohol an. Sie reagieren deutlich auf Zucker, Alkohol und Bewegung.',
          'Das Gesamtcholesterin fasst die Werte zusammen. Allein sagt es wenig, weil es gute und ungünstige Anteile mischt.',
        ],
        en: [
          'LDL cholesterol is deposited in the walls of blood vessels. It is the most important lipid value for the risk of heart attack and stroke; most recommendations are based on it.',
          'HDL cholesterol is often called “good” cholesterol.',
          'Triglycerides rise after eating and after alcohol. They respond clearly to sugar, alcohol and exercise.',
          'Total cholesterol sums the values up. On its own it tells you little because it mixes favourable and unfavourable parts.',
        ],
      },
    },
    {
      id: 'fuer-wen',
      heading: { de: 'Für wen die Werte wichtig sein können', en: 'Who the values can be important for' },
      body: {
        de: [
          'Die Blutfette sind ein Baustein, um Ihr Risiko für Herz und Gefäße einzuschätzen. Das lohnt sich besonders ab etwa 40 Jahren. Früher ist es sinnvoll, wenn in Ihrer Familie früh Herzinfarkte oder Schlaganfälle vorkamen oder sehr hohe Cholesterinwerte bekannt sind.',
          'Gesetzlich Versicherte erhalten die Blutfette ab 35 Jahren alle drei Jahre mit der Gesundheitsuntersuchung in der Hausarztpraxis. Bei uns können Sie die Werte jederzeit bestimmen lassen, auch dazwischen und mit ausführlicher Einordnung.',
        ],
        en: [
          'Blood lipids are one building block for assessing your cardiovascular risk. This is particularly worthwhile from about the age of 40. It makes sense earlier if there were early heart attacks or strokes in your family or very high cholesterol values are known.',
          'People with statutory insurance receive blood lipids every three years from the age of 35 as part of the health check at their GP. With us you can have the values measured at any time, also in between and with a detailed explanation.',
        ],
      },
    },
    {
      id: 'ergebnis',
      heading: { de: 'Was das Ergebnis bedeutet und was nicht', en: 'What the result means and what it does not' },
      body: {
        de: [
          'Ein einzelner Blutfett-Wert ist nur ein Baustein. Ihr Risiko ergibt sich erst zusammen mit Alter, Blutdruck, Rauchen, Blutzucker und Ihrer Familie. Daraus berechnen wir Ihr persönliches Risiko für Herz und Gefäße in den nächsten zehn Jahren.',
          'Welcher LDL-Wert für Sie gut ist, hängt von diesem Risiko ab. Deshalb gibt es keinen Grenzwert, der für alle gilt. Die gute Nachricht: Blutfette lassen sich beeinflussen. Was bei Ihnen am meisten bringt, besprechen wir im Befundtermin.',
        ],
        en: [
          'A single lipid value is only one building block. Your risk only emerges together with age, blood pressure, smoking, blood sugar and your family. From this we calculate your personal cardiovascular risk over the next ten years.',
          'Which LDL value is good for you depends on this risk. That is why there is no threshold that applies to everyone. The good news: blood lipids can be influenced. We discuss in the results appointment what will make the biggest difference for you.',
        ],
      },
      callout: {
        variant: 'info',
        title: { de: 'Einmal im Leben dazu: Lipoprotein(a)', en: 'Once in a lifetime as well: lipoprotein(a)' },
        text: {
          de: 'Lp(a) ist ein vererbtes Blutfett, das der übliche Cholesterintest nicht mitmisst. Ein hoher Wert erhöht das Risiko, auch wenn die übrigen Blutfette gut sind.',
          en: 'Lp(a) is an inherited blood lipid that the usual cholesterol test does not include. A high value raises the risk even if the other lipids are good.',
        },
      },
      links: [{ label: { de: 'Lipoprotein(a): Warum ein Test im Leben reicht', en: 'Lipoprotein(a): why one test in a lifetime is enough' }, path: '/ratgeber/lipoprotein-a' }],
    },
    {
      id: 'kosten',
      heading: { de: 'Was der Cholesterintest kostet', en: 'What the cholesterol test costs' },
      body: kosten,
      links: [{ label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' }],
    },
    {
      id: 'naechster-schritt',
      heading: { de: 'Ihr nächster Schritt', en: 'Your next step' },
      body: {
        de: [
          'Am meisten sagen die Blutfette im Gesundheitscheck: Dort messen wir Blutdruck, Blutzucker und Blutfette, untersuchen Sie und rechnen Ihr Risiko aus. Sie bekommen einen schriftlichen Befundbericht mit klaren Prioritäten.',
          'Möchten Sie zuerst nur Ihre Werte kennen, nehmen Sie den Blut-Check-up: Cholesterin, HDL, LDL und Triglyzeride gehören zum festen Paket, das Sie direkt online buchen.',
          individuell.de,
        ],
        en: [
          'Blood lipids tell you most in the health check-up: there we measure blood pressure, blood sugar and blood lipids, examine you and calculate your risk. You receive a written report with clear priorities.',
          'If you would first just like to know your values, take the blood check-up: cholesterol, HDL, LDL and triglycerides are part of the fixed panel that you book directly online.',
          individuell.en,
        ],
      },
      links: [
        { label: { de: 'Gesundheitscheck mit Risikoeinschätzung', en: 'Health check-up with risk assessment' }, path: '/praevention/gesundheitscheck' },
        { label: { de: 'Blut-Check-up: Blutfette sind dabei', en: 'Blood check-up: blood lipids are included' }, path: '/praevention/blut-check-up' },
        { label: { de: 'Laborwerte-Check: einzelne Werte auf Wunsch', en: 'Lab value check: single values on request' }, path: '/praevention/laborwerte-check' },
      ],
    },
  ],
  sourceIds: ['escEasLipide2019', 'escPraevention2021', 'gbaGesundheitsuntersuchung', 'goae'],
  lastReviewed: new Date('2026-12-04'),
  related: [
    { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    { label: { de: 'Lipoprotein(a)', en: 'Lipoprotein(a)' }, path: '/ratgeber/lipoprotein-a' },
    { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
    { label: { de: 'Ernährung, Gewicht und Stoffwechsel', en: 'Nutrition, weight and metabolism' }, path: '/praevention/gewicht-und-stoffwechsel' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
  ],
  faq: [
    {
      q: { de: 'Wo kann man Cholesterin testen lassen?', en: 'Where can you have your cholesterol tested?' },
      a: {
        de: 'Bei uns in Langenfeld ohne Überweisung, auch am Abend und am Samstag. Wir bestimmen LDL, HDL, Triglyzeride und Gesamtcholesterin aus einer Blutabnahme und ordnen die Werte schriftlich ein. Im Blut-Check-up, den Sie direkt online buchen, sind die Blutfette enthalten.',
        en: 'With us in Langenfeld without a referral, also in the evening and on Saturdays. We measure LDL, HDL, triglycerides and total cholesterol from one blood sample and explain the values in writing. Blood lipids are included in the blood check-up, which you book directly online.',
      },
    },
    {
      q: { de: 'Muss ich für den Cholesterintest nüchtern sein?', en: 'Do I need to fast for the cholesterol test?' },
      a: {
        de: 'Meist nicht. Sind die Triglyzeride sehr hoch, wiederholen wir die Messung nüchtern.',
        en: 'Usually not. If triglycerides are very high, we repeat the measurement after fasting.',
      },
    },
    {
      q: { de: 'Welcher Cholesterinwert ist der wichtigste?', en: 'Which cholesterol value is the most important?' },
      a: {
        de: 'Das LDL-Cholesterin. Es lagert sich in den Gefäßwänden ab. Welcher LDL-Wert für Sie gut ist, hängt von Ihrem persönlichen Risiko ab.',
        en: 'LDL cholesterol. It is deposited in the walls of blood vessels. Which LDL value is good for you depends on your personal risk.',
      },
    },
    {
      q: { de: 'Reicht das Gesamtcholesterin?', en: 'Is total cholesterol enough?' },
      a: {
        de: 'Nein. Es mischt günstige und ungünstige Anteile. Aussagekräftig sind LDL, HDL und Triglyzeride zusammen.',
        en: 'No. It mixes favourable and unfavourable parts. LDL, HDL and triglycerides together are informative.',
      },
    },
    {
      q: { de: 'Was kostet der Cholesterintest?', en: 'What does the cholesterol test cost?' },
      a: {
        de: kostenAntwort.de,
        en: kostenAntwort.en,
      },
    },
  ],
};
