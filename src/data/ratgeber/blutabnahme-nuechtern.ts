/**
 * Ratgeber „Nüchtern zur Blutabnahme?“ (DE/EN), Bereich Prävention.
 * Antwort auf Suchen wie „blutabnahme nüchtern“, „nüchtern blut abnehmen wie
 * lange“, „blutabnahme vorher trinken“. Stufe 2 des Website-Umbaus (05.12.2026,
 * Nicki: mehr Infomaterial). Alle Aussagen stehen bereits auf anderen Seiten
 * (Blutwerte erklärt, Blut abnehmen lassen, Cholesterin, HbA1c, Gesundheitscheck,
 * Haarsprechstunde) und sind hier nur zusammengeführt; neu ist allein der Satz,
 * dass Getränke mit Zucker oder Milch wie Essen zählen. Vor Veröffentlichung
 * ärztlich gegenlesen. Keine Marken- oder Wirkstoffnamen, keine Laborbeträge.
 */
import type { ClinicalPage, Localized } from '../types';

/** Kurzbeschreibung für die Ratgeber-Übersicht. */
export const nuechternSummary: Localized = {
  de: 'Für die meisten Blutwerte müssen Sie nicht nüchtern sein. Welche Werte Nüchternheit brauchen, was Sie trinken dürfen und was für Medikamente gilt.',
  en: 'For most blood values you do not need to fast. Which values require fasting, what you may drink and what applies to medication.',
};

export const nuechternGuide: ClinicalPage = {
  meta: {
    title: {
      de: 'Nüchtern zur Blutabnahme? Was vor dem Termin gilt',
      en: 'Fasting before a blood test? What applies before your appointment',
    },
    description: {
      de: 'Muss man zur Blutabnahme nüchtern sein? Für die meisten Blutwerte nicht. Welche Werte Nüchternheit brauchen, was Sie trinken dürfen, was für Medikamente gilt.',
      en: 'Do you need to fast before a blood test? Not for most values. Which values require fasting, what you may drink and what applies to medication.',
    },
    eyebrow: { de: 'Ratgeber Prävention', en: 'Prevention guide' },
    lead: {
      de: 'Die kurze Antwort: Für die meisten Blutwerte müssen Sie nicht nüchtern sein. Deshalb ist eine Blutabnahme bei uns auch am Abend oder am Samstag möglich. Hier lesen Sie, für welche Werte das gilt, wann Nüchternheit nötig ist und wie Sie sich vorbereiten.',
      en: 'The short answer: for most blood values you do not need to fast. That is why a blood test with us is also possible in the evening or on Saturday. Here you can read which values this applies to, when fasting is needed and how to prepare.',
    },
  },
  sections: [
    {
      id: 'ohne-nuechternheit',
      heading: { de: 'Diese Werte bestimmen wir ohne Nüchternheit', en: 'Values we measure without fasting' },
      body: {
        de: ['Für diese Werte können Sie vorher normal essen und trinken:'],
        en: ['For these values you can eat and drink normally beforehand:'],
      },
      list: {
        de: [
          'kleines und großes Blutbild,',
          'Eisenspeicher (Ferritin),',
          'Vitamin D und Vitamin B12,',
          'Schilddrüsenwert TSH,',
          'Langzeitzucker HbA1c,',
          'Lipoprotein(a),',
          'Leberwerte und Nierenwert,',
          'Blutfette: meist ebenfalls. Sind die Triglyzeride sehr hoch, wiederholen wir die Messung nüchtern.',
        ],
        en: [
          'basic and full blood count,',
          'iron stores (ferritin),',
          'vitamin D and vitamin B12,',
          'thyroid value TSH,',
          'long-term blood sugar HbA1c,',
          'lipoprotein(a),',
          'liver values and kidney value,',
          'blood lipids: usually too. If the triglycerides are very high, we repeat the test with fasting.',
        ],
      },
      links: [
        { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
        { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
      ],
    },
    {
      id: 'wann-nuechtern',
      heading: { de: 'Wann Sie nüchtern kommen', en: 'When you need to fast' },
      body: {
        de: [
          'Nüchternheit braucht vor allem der Nüchternzucker. Dafür essen Sie mindestens acht Stunden nichts. Wasser dürfen Sie trinken; Getränke mit Zucker oder Milch zählen wie Essen.',
          'Wenn wir einen Wert nüchtern bestimmen, vereinbaren wir dafür einen eigenen kurzen Termin zur Blutabnahme. Das sagen wir Ihnen im Telefonat des Laborwerte-Checks, bevor Sie die Blutabnahme buchen.',
          'Der Blut-Check-up findet am Morgen statt, weil Blutzucker und Blutfette dazugehören. Was Sie dafür beachten, steht in Ihrer Buchung und in der Bestätigung.',
        ],
        en: [
          'Fasting is mainly required for fasting blood sugar. For this you eat nothing for at least eight hours. You may drink water; drinks with sugar or milk count as food.',
          'If we measure a value with fasting, we arrange a separate short appointment for the blood sample. We tell you this during the phone call of the blood test check, before you book the blood sample.',
          'The blood check-up takes place in the morning because blood sugar and blood lipids are part of it. What to bear in mind is in your booking and in the confirmation.',
        ],
      },
    },
    {
      id: 'langzeitzucker',
      heading: { de: 'Langzeitzucker statt Nüchternzucker', en: 'Long-term blood sugar instead of fasting sugar' },
      body: {
        de: [
          'Der Nüchternzucker ist eine Momentaufnahme nach mindestens acht Stunden ohne Essen. Der Langzeitzucker HbA1c zeigt den durchschnittlichen Blutzucker der letzten etwa acht bis zwölf Wochen und braucht keine Nüchternheit. Beide Werte ergänzen sich; welcher für Ihre Frage passt, besprechen wir mit Ihnen.',
        ],
        en: [
          'Fasting blood sugar is a snapshot after at least eight hours without food. Long-term blood sugar HbA1c shows the average blood sugar of roughly the last eight to twelve weeks and does not require fasting. The two values complement each other; we discuss with you which one fits your question.',
        ],
      },
      links: [{ label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' }],
    },
    {
      id: 'medikamente',
      heading: { de: 'Medikamente und Nahrungsergänzung', en: 'Medication and supplements' },
      body: {
        de: [
          'Nehmen Sie Ihre Medikamente wie gewohnt ein, und bringen Sie eine Liste Ihrer Medikamente mit.',
          'Bitte nennen Sie uns auch Ihre Nahrungsergänzung. Präparate mit Biotin, wie sie in vielen Mitteln für Haare und Nägel stecken, können einige Messungen stören, zum Beispiel Schilddrüsenwerte. Lassen Sie Biotin drei Tage vor der Blutabnahme weg.',
        ],
        en: [
          'Take your medication as usual, and bring a list of your medication with you.',
          'Please also tell us about your supplements. Products containing biotin, found in many hair and nail products, can interfere with some tests, for example thyroid values. Leave out biotin for three days before the blood sample.',
        ],
      },
    },
    {
      id: 'ablauf',
      heading: { de: 'So läuft die Blutabnahme bei uns ab', en: 'How a blood test works with us' },
      body: {
        de: [
          'Sie buchen online oder am Telefon, ohne Überweisung. Mit dem Blut-Check-up, einem festen Paket Ihrer wichtigen Blutwerte, kommen Sie morgens direkt zur Blutabnahme. Beim Laborwerte-Check rufen wir Sie zuerst an und besprechen, welche Werte Ihre Frage beantworten und was sie kosten; die Blutabnahme buchen Sie danach über Ihren persönlichen Link. Sobald alle Werte vorliegen, erklären wir Ihnen jedes Ergebnis, und Sie erhalten einen schriftlichen Befundbericht.',
        ],
        en: [
          'You book online or by phone, without a referral. With the blood check-up, a fixed panel of your important blood values, you come straight to the blood sample in the morning. For the blood test check we call you first and discuss which values answer your question and what they cost; you then book the blood sample via your personal link. Once all values are available, we explain every result to you, and you receive a written report.',
        ],
      },
      links: [
        { label: { de: 'Blut-Check-up in Langenfeld', en: 'Blood check-up in Langenfeld' }, path: '/praevention/blut-check-up' },
        { label: { de: 'Blutabnahme und Blutwerte in Langenfeld', en: 'Blood tests in Langenfeld' }, path: '/praevention/laborwerte-check' },
        { label: { de: 'Blut abnehmen lassen: Wo, Kosten?', en: 'Having blood taken: where, costs?' }, path: '/ratgeber/blut-abnehmen-lassen' },
      ],
    },
  ],
  sourceIds: ['escEasLipide2019', 'akdaeBiotin', 'gbaGesundheitsuntersuchung'],
  lastReviewed: new Date('2026-12-05'),
  related: [
    { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
    { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
    { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
  ],
  faq: [
    {
      q: { de: 'Darf ich vor der Blutabnahme Wasser trinken?', en: 'May I drink water before a blood test?' },
      a: {
        de: 'Ja. Wasser dürfen Sie immer trinken, auch wenn ein Wert nüchtern bestimmt wird.',
        en: 'Yes. You may always drink water, even if a value is measured with fasting.',
      },
    },
    {
      q: { de: 'Muss ich für das große Blutbild nüchtern sein?', en: 'Do I need to fast for a full blood count?' },
      a: {
        de: 'Nein. Für das Blutbild müssen Sie nicht nüchtern sein.',
        en: 'No. You do not need to fast for a blood count.',
      },
    },
    {
      q: { de: 'Muss ich für die Blutfette nüchtern sein?', en: 'Do I need to fast for blood lipids?' },
      a: {
        de: 'Meist nicht. Sind die Triglyzeride sehr hoch, wiederholen wir die Messung nüchtern.',
        en: 'Usually not. If the triglycerides are very high, we repeat the test with fasting.',
      },
    },
    {
      q: { de: 'Wie lange muss ich für den Nüchternzucker nüchtern sein?', en: 'How long do I need to fast for fasting blood sugar?' },
      a: {
        de: 'Mindestens acht Stunden ohne Essen. Wasser ist erlaubt.',
        en: 'At least eight hours without food. Water is allowed.',
      },
    },
    {
      q: { de: 'Kann ich abends oder am Samstag Blut abnehmen lassen?', en: 'Can I have blood taken in the evening or on Saturday?' },
      a: {
        de: 'Ja. Beim Laborwerte-Check wählen Sie den Termin für die Blutabnahme über Ihren persönlichen Link, je nach Woche auch am Abend oder am Samstag. Die Blutabnahme des Blut-Check-ups liegt am Morgen. Die Probe lagern wir gekühlt, bis das Labor sie abholt.',
        en: 'Yes. For the blood test check you choose the appointment for the blood sample via your personal link, depending on the week also in the evening or on Saturday. The blood sample for the blood check-up is in the morning. We keep the sample refrigerated until the laboratory collects it.',
      },
    },
  ],
};
