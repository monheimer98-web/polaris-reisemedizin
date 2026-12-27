/**
 * Ratgeber „Großes Blutbild: Kosten" (DE/EN), Bereich „Prävention & Lebensstil".
 * Antwort auf die häufigste Suchfrage zu Blutwerten („kosten großes blutbild",
 * „blutbild machen lassen privat"; Messung 12.11.2026). Sachlich: Das große
 * Blutbild ist kein „großes Labor", ein breiter Überblick läuft über den Check mit Ruhe-EKG (großes Labor), Werte
 * nur nach Gespräch. Beträge aus `praevention/preise.ts` (Regelsatz GOÄ,
 * Labor 1,15); Regeln wie auf den Beispielkosten: kein „ab", kein „nur",
 * Honorar und Labor getrennt. Entwurf, vor Veröffentlichung Laborbeträge mit
 * dem Labor abgleichen.
 */
import type { ClinicalPage, Localized } from '../types';
import { zweiTermineWeg, caDe, caEn } from '../praevention/preise';
import { blutCheckupBetrag } from '../praevention/angebote/blut-check-up';


/** Kurzbeschreibung für die Ratgeber-Übersicht. */
export const grossesBlutbildSummary: Localized = {
  de: 'Was ein großes Blutbild wirklich enthält, was die Krankenkasse zahlt und was es bei uns als Selbstzahler kostet.',
  en: 'What a full blood count really includes, what statutory insurance covers and what it costs with us as a self-paying patient.',
};

export const grossesBlutbildGuide: ClinicalPage = {
  meta: {
    title: {
      de: 'Großes Blutbild: Was es kostet und was es zeigt',
      en: 'Full blood count: what it costs and what it shows',
    },
    description: {
      de: 'Großes Blutbild als Selbstzahler in Langenfeld: Was dazugehört, was die Krankenkasse zahlt und Beispielkosten nach GOÄ, Honorar und Labor getrennt.',
      en: 'Full blood count as a self-paying patient in Langenfeld: what it includes, what statutory insurance covers and example fees under the GOÄ.',
    },
    eyebrow: { de: 'Ratgeber Prävention', en: 'Prevention guide' },
    lead: {
      de: 'Viele meinen mit „großem Blutbild“ mehr als das Blutbild selbst: Blutfette, Zucker, Leber und Niere. Hier lesen Sie, was wirklich dazugehört, was die Krankenkasse übernimmt und was es bei uns kostet. Alles zusammen bekommen Sie bei uns als Blut-Check-up, ein festes Paket, das Sie direkt online buchen.',
      en: 'Many people mean more by “full blood count” than the blood count itself: blood lipids, sugar, liver and kidney values. Here you can read what it really includes, what statutory insurance covers and what it costs with us. With us you get all of it together as the blood check-up, a fixed panel that you book directly online.',
    },
  },
  sections: [
    {
      id: 'was-ist-das',
      heading: { de: 'Was ein großes Blutbild ist', en: 'What a full blood count is' },
      body: {
        de: [
          'Das kleine Blutbild zählt die roten und weißen Blutkörperchen und die Blutplättchen und misst den roten Blutfarbstoff. Das große Blutbild unterscheidet zusätzlich die Arten der weißen Blutkörperchen.',
          'Trotz des Namens ist es kein „großes Labor“. Diese Werte gehören nicht dazu und werden einzeln bestimmt:',
        ],
        en: [
          'The basic blood count counts red and white blood cells and platelets and measures haemoglobin. The full blood count additionally distinguishes the types of white blood cells.',
          'Despite the German name (“large blood count”), it is not a “large lab panel”. These values are not part of it and are measured separately:',
        ],
      },
      list: {
        de: [
          'Blutfette wie Cholesterin und Triglyzeride,',
          'Blutzucker und Langzeitzucker (HbA1c),',
          'Leber- und Nierenwerte,',
          'Schilddrüsenwert (TSH),',
          'Vitamine und Eisenspeicher.',
        ],
        en: [
          'blood lipids such as cholesterol and triglycerides,',
          'blood sugar and long-term blood sugar (HbA1c),',
          'liver and kidney values,',
          'thyroid value (TSH),',
          'vitamins and iron stores.',
        ],
      },
    },
    {
      id: 'krankenkasse',
      heading: { de: 'Was die Krankenkasse zahlt', en: 'What statutory insurance covers' },
      body: {
        de: [
          'Gesetzlich Versicherte haben ab 35 Jahren alle drei Jahre Anspruch auf die Gesundheitsuntersuchung in der Hausarztpraxis. Dazu gehören Blutzucker und Blutfette sowie eine Urinuntersuchung. Zwischen 18 und 34 Jahren gibt es die Untersuchung einmal, Blutwerte dabei nur bei erhöhtem Risiko. Ein Blutbild gehört nicht dazu.',
          'Bei Beschwerden zahlt die Krankenkasse die Blutwerte, die zur Abklärung nötig sind. Das läuft über Ihre Hausarztpraxis. Als Selbstzahler zahlen Sie, wenn Sie Werte ohne Beschwerden, außerhalb dieser Abstände oder zusätzlich wünschen.',
        ],
        en: [
          'People with statutory insurance are entitled to the health check at their GP every three years from the age of 35. It includes blood sugar and blood lipids as well as a urine test. Between 18 and 34 the check is offered once, with blood tests only if your risk is raised. A blood count is not part of it.',
          'If you have symptoms, statutory insurance pays for the blood tests needed to investigate them. That goes through your GP. You pay yourself if you want tests without symptoms, outside these intervals or in addition.',
        ],
      },
    },
    {
      id: 'kosten',
      heading: { de: 'Was es bei uns kostet', en: 'What it costs with us' },
      body: {
        de: [
          'Wir rechnen nach der Gebührenordnung für Ärzte (GOÄ) ab, je Termin und nur für das, was stattfindet. Das Blutbild und andere einfache Werte rechnen wir über unsere Laborgemeinschaft auf unserer Rechnung ab, die übrigen berechnet das Labor selbst. Das ärztliche Honorar nennen wir mit Betrag, die Laborkosten kommen je nach Wert dazu; beim Blut-Check-up sind die Laborwerte des Pakets im Betrag enthalten. Beispiele zum Regelsatz:',
        ],
        en: [
          'We bill under the German fee schedule for doctors (GOÄ), per appointment and only for what takes place. The blood count and other simple values appear on our invoice via our laboratory association; the laboratory bills the others itself. We state the medical fee as an amount; lab costs are added depending on the values; with the blood check-up the lab values of the panel are included in the amount. Examples at the standard rate:',
        ],
      },
      list: {
        de: [
          `Blut-Check-up: großes Blutbild mit Blutzucker, Langzeitzucker, Blutfetten, Nieren- und Leberwerten als festes Paket, ${blutCheckupBetrag.bericht.de} inklusive Laborwerte und schriftlichem Befundbericht, mit Befundbesprechung ${blutCheckupBetrag.mitBesprechung.de}.`,
          `Nur das große Blutbild oder eine eigene Auswahl im Laborwerte-Check: ärztliches Honorar ${caDe(zweiTermineWeg.werte)} für alle Termine, zzgl. Laborkosten je nach Wert.`,
          `Gesundheitscheck mit Untersuchung, Risikoeinschätzung und Befundbericht: ärztliches Honorar ${caDe(zweiTermineWeg.check)} für zwei Termine, mit Ruhe-EKG ${caDe(zweiTermineWeg.checkMitEkg)}, zzgl. Laborkosten.`,
        ],
        en: [
          `Blood check-up: full blood count with blood sugar, long-term blood sugar, blood lipids, kidney and liver values as a fixed panel, ${blutCheckupBetrag.bericht.en} including lab values and a written report, with a results discussion ${blutCheckupBetrag.mitBesprechung.en}.`,
          `Full blood count only or your own selection in the lab value check: medical fee ${caEn(zweiTermineWeg.werte)} for all appointments, plus lab costs depending on the values.`,
          `Health check-up with examination, risk assessment and written report: medical fee ${caEn(zweiTermineWeg.check)} for two appointments, with a resting ECG ${caEn(zweiTermineWeg.checkMitEkg)}, plus lab costs.`,
        ],
      },
      links: [
        { label: { de: 'Blut-Check-up: was dabei ist', en: 'Blood check-up: what is included' }, path: '/praevention/blut-check-up' },
        { label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' },
        { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
      ],
      callout: {
        variant: 'info',
        title: { de: 'Kosten vorab schriftlich', en: 'Costs in writing beforehand' },
        text: {
          de: 'Die voraussichtlichen Kosten erhalten Sie vor der Blutabnahme schriftlich. Weniger Werte kosten weniger. Werte, die Sie ohne medizinischen Anlass wünschen, kennzeichnen wir auf der Rechnung; Versicherungen erstatten sie meist nicht.',
          en: 'You receive the expected costs in writing before any blood is taken. Fewer tests cost less. We mark tests you request without a medical reason on the invoice; insurers usually do not reimburse them.',
        },
      },
    },
    {
      id: 'welche-werte',
      heading: { de: 'Welche Werte für Sie sinnvoll sind', en: 'Which tests make sense for you' },
      body: {
        de: [
          'Der Blut-Check-up enthält die Werte, die über Blutbildung, Zucker- und Fettstoffwechsel, Leber und Niere Auskunft geben. Welche weiteren Werte etwas aussagen, hängt von Alter, Vorgeschichte, Medikamenten und Beschwerden ab. Das klären wir im Gespräch, bevor wir Blut abnehmen.',
          'Mit jedem zusätzlichen Wert steigt die Wahrscheinlichkeit, dass einer zufällig außerhalb des Normbereichs liegt, auch bei Gesunden. Deshalb wählen wir mit Ihnen die Werte aus, aus denen sich für Sie etwas ableiten lässt. Wer einen breiten Überblick möchte, bekommt ihn im Gesundheitscheck mit Ruhe-EKG und großem Labor.',
          'Wenn Sie ein Blutbild oder einen einzelnen Wert trotzdem wissen möchten, ist das möglich. Wir erklären vorher, was der Wert kann und was nicht.',
        ],
        en: [
          'The blood check-up contains the values that tell us about blood formation, sugar and fat metabolism, liver and kidneys. Which further tests are informative depends on your age, history, medication and symptoms. We clarify that in a conversation before taking blood.',
          'With each additional test, the chance rises that one result falls outside the normal range by coincidence, even in healthy people. That is why we choose with you the values that lead to a decision for you. If you would like a broad overview, the health check-up with resting ECG includes an extended lab panel.',
          'If you would still like a blood count or a single value, that is possible. We explain beforehand what the test can and cannot tell you.',
        ],
      },
    },
    {
      id: 'ablauf',
      heading: { de: 'So läuft es ab', en: 'How it works' },
      body: {
        de: [
          'Mit dem Blut-Check-up buchen Sie online und kommen morgens direkt zur Blutabnahme; etwa eine Woche später bekommen Sie Ihren schriftlichen Befundbericht. Möchten Sie eine eigene Auswahl, buchen Sie den Laborwerte-Check: Wir rufen Sie an, besprechen, was sinnvoll ist, und nennen die Kosten. Die Blutabnahme in der Praxis buchen Sie danach über Ihren persönlichen Link. Wir bereiten Ihre Probe in der Praxis auf und lagern sie gekühlt, bis das Labor sie abholt.',
          'Die Ergebnisse besprechen wir einige Tage später. Wenn sich im Gespräch zeigt, dass der Gesundheitscheck besser zu Ihrer Frage passt, erklären wir den Unterschied, und Sie entscheiden.',
        ],
        en: [
          'With the blood check-up you book online and come straight to the blood sample in the morning; about a week later you receive your written report. If you would like your own selection, book the lab value check: we call you, discuss what makes sense and tell you the costs. You then book the blood sample at the practice via your personal link. We prepare your sample at the practice and keep it refrigerated until the laboratory collects it.',
          'We discuss the results a few days later. If the conversation shows that the health check-up fits your question better, we explain the difference and you decide.',
        ],
      },
    },
  ],
  sourceIds: ['gbaGesundheitsuntersuchung', 'goae', 'awmfMuedigkeit'],
  lastReviewed: new Date('2026-11-12'),
  related: [
    { label: { de: 'Blut-Check-up', en: 'Blood check-up' }, path: '/praevention/blut-check-up' },
    { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
    { label: { de: 'Blut abnehmen lassen: Ablauf und Kosten', en: 'Having blood taken: how it works and costs' }, path: '/ratgeber/blut-abnehmen-lassen' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
    { label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
    { label: { de: 'Beispielkosten', en: 'Example fees' }, path: '/praevention/kosten' },
  ],
  faq: [
    {
      q: { de: 'Was kostet ein großes Blutbild?', en: 'What does a full blood count cost?' },
      a: {
        de: `Im Blut-Check-up ist das große Blutbild enthalten, zusammen mit Blutzucker, Blutfetten, Leber- und Nierenwerten: ${blutCheckupBetrag.bericht.de} inklusive Laborwerte. Als eigene Auswahl im Laborwerte-Check beträgt das ärztliche Honorar nach GOÄ für alle Termine bei uns ${caDe(zweiTermineWeg.werte)}, zzgl. Laborkosten. Weitere Werte wie Blutfette oder Leberwerte kommen nur dazu, wenn Sie sie bestimmen lassen. Die voraussichtlichen Kosten erhalten Sie vorher schriftlich.`,
        en: `The full blood count is included in the blood check-up, together with blood sugar, blood lipids, liver and kidney values: ${blutCheckupBetrag.bericht.en} including lab values. As your own selection in the lab value check, the medical fee under the GOÄ for all appointments is ${caEn(zweiTermineWeg.werte)} with us, plus lab costs. Further values such as blood lipids or liver values are only added if you have them measured. You receive the expected costs in writing beforehand.`,
      },
    },
    {
      q: { de: 'Zahlt die Krankenkasse ein großes Blutbild?', en: 'Does statutory insurance pay for a full blood count?' },
      a: {
        de: 'Bei Beschwerden ja, wenn es zur Abklärung nötig ist. Ohne Beschwerden gehört das Blutbild nicht zur Gesundheitsuntersuchung der Krankenkasse; dann zahlen Sie es selbst.',
        en: 'With symptoms, yes, if it is needed to investigate them. Without symptoms the blood count is not part of the statutory health check; you then pay for it yourself.',
      },
    },
    {
      q: { de: 'Welche Werte gehören zum großen Blutbild?', en: 'Which values are part of a full blood count?' },
      a: {
        de: 'Rote und weiße Blutkörperchen, Blutplättchen, roter Blutfarbstoff und die Aufteilung der weißen Blutkörperchen. Cholesterin, Zucker, Leber-, Nieren- und Schilddrüsenwerte sowie Vitamine gehören nicht dazu.',
        en: 'Red and white blood cells, platelets, haemoglobin and the breakdown of white blood cells. Cholesterol, sugar, liver, kidney and thyroid values and vitamins are not part of it.',
      },
    },
    {
      q: { de: 'Muss ich nüchtern kommen?', en: 'Do I need to fast?' },
      a: {
        de: 'Für das Blutbild nicht. Auch die meisten anderen Werte bestimmen wir, ohne dass Sie nüchtern sein müssen. Braucht ein Wert doch Nüchternheit, nehmen wir dieses Blut in einem eigenen kurzen Termin ab.',
        en: 'Not for the blood count. We also measure most other values without you having to fast. If a value does require fasting, we take that sample at a separate short appointment.',
      },
    },
    {
      q: { de: 'Kann ich einmal alles testen lassen?', en: 'Can I have everything tested at once?' },
      a: {
        de: 'Einen breiten Überblick bekommen Sie im Gesundheitscheck mit Ruhe-EKG und großem Labor. Darüber hinaus wählen wir mit Ihnen die Werte aus, die für Ihre Frage etwas aussagen: Viele Werte ohne Anlass führen häufig zu Zufallsbefunden, die verunsichern und weitere Untersuchungen nach sich ziehen.',
        en: 'You get a broad overview in the health check-up with resting ECG and an extended lab panel. Beyond that, we choose with you the tests that are informative for your question: many tests without a reason often produce chance findings that cause worry and lead to further tests.',
      },
    },
    {
      q: { de: 'Wie schnell ist das Ergebnis da?', en: 'How quickly are the results available?' },
      a: {
        de: 'Das Blutbild liegt meist am selben oder am nächsten Werktag vor, einzelne andere Werte nach ein bis zwei Werktagen.',
        en: 'The blood count is usually available the same or the next working day, some other values after one to two working days.',
      },
    },
  ],
};
