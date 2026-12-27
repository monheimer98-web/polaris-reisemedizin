/**
 * Themenwelt „Prävention": Angebotsliste (Reihenfolge = Navigation)
 * und Inhalte der Bereichsseite /praevention. Eine Praxis, eine Website: der
 * Bereich hat eigene Farbe und Navigation, gehört aber zur Praxis Polaris.
 */
import type { Localized } from '../types';
import type { PreventionGroup, PreventionOffer } from './types';
import { praeventionsCheck } from './angebote/praeventions-check';
import { blutCheckupSeite } from './angebote/blut-check-up';
import { kompassMaenner } from './angebote/kompass-maenner';
import { kompass60Plus } from './angebote/kompass-60-plus';
import { muskelKompass } from './angebote/muskel-kompass';
import { gewichtUndStoffwechsel } from './angebote/gewicht-und-stoffwechsel';
import { wechseljahre } from './angebote/wechseljahre';
import { schlafUndJetlag } from './angebote/schlaf-und-jetlag';
import { werteEinordnen } from './angebote/werte-einordnen';
import { haare } from './angebote/haare';
import { sprechstunde } from './angebote/sprechstunde';
import { sprechstundeSichtbar } from './sprechstunde';

export const PREVENTION_PATH = '/praevention';
/** Eigene Terminseite des Bereichs; Reise-Terminarten erscheinen hier nicht. */
export const PREVENTION_BOOKING_PATH = '/praevention/termin';
/** Beispielkosten statt Festbeträgen auf Karten und Terminseite. */
export { BEISPIELKOSTEN_PATH as PREVENTION_COSTS_PATH } from './ablauf';
/**
 * Präventions-Knöpfe führen direkt in die Buchung (`/buchung?bereich=praevention`).
 * Ob dort wirklich gebucht werden kann, entscheidet die Praxissoftware: Schalter
 * PRAEVENTION in ihrer .env und die freigegebenen Sprechzeiten. Ohne
 * PRAEVENTION=online zeigt die Buchungsseite einen Telefon-Hinweis. So reicht
 * ein gemeinsames Einspielen von Website und Praxissoftware (Praxissoftware
 * zuerst). `false` = Knöpfe führen auf /praevention/termin mit Telefon und E-Mail.
 */
export const preventionOnlineBooking = true;

/** Alle vorbereiteten Angebote (auch Stufe 2). */
export const allPreventionOffers: PreventionOffer[] = [
  // Blut-Check-up vorn (Nicki 27.12.2026: „eine der besten Sachen“, möglichst mit am Anfang).
  blutCheckupSeite,
  praeventionsCheck,
  werteEinordnen,
  gewichtUndStoffwechsel,
  haare,
  sprechstunde,
  wechseljahre,
  kompassMaenner,
  schlafUndJetlag,
  muskelKompass,
  kompass60Plus,
];

/** Jetzt buchbare Angebote: nur sie erhalten Seite, Navigationseintrag und Kachel. */
export const preventionOffers = allPreventionOffers.filter((o) => o.stage === 1);

export function preventionPath(slug: string): string {
  return `${PREVENTION_PATH}/${slug}`;
}

/**
 * Wer die Sprechstunde betreut (Satz auf jeder Präventionsseite). Neutral, ohne
 * Namen: wen wir nach außen nennen, entscheidet Nicki (Entscheidungs-PDF).
 */
export const preventionDoctor: Localized = {
  de: 'Die Sprechstunde betreut unser ärztliches Team.',
  en: 'Consultations are provided by our medical team.',
};

/** Satz unter Karten und Terminliste statt fester Beträge (kosten-goae.md 4.3). */
export const preventionCostNote: Localized = {
  de: 'Kosten: je nach Leistung, abgerechnet nach der Gebührenordnung für Ärzte (GOÄ). Welche Werte für Sie sinnvoll sind, besprechen wir vorab mit Ihnen, im Ersttermin oder am Telefon. Vor der Blutabnahme erhalten Sie die voraussichtlichen Kosten schriftlich.',
  en: 'Costs: depending on the service, billed under the German fee schedule for doctors (GOÄ). We discuss with you beforehand which tests make sense for you, in the first appointment or by phone. You receive the expected costs in writing before any blood is taken.',
};

export const preventionGroups: { id: PreventionGroup; title: Localized; lead: Localized }[] = [
  {
    id: 'checks',
    title: { de: 'Checks mit Plan', en: 'Check-ups with a plan' },
    lead: {
      de: 'Einmal gründlich hinsehen: Ihre Werte kennen und wissen, was als Nächstes wichtig ist.',
      en: 'One thorough look: know your values and what matters next.',
    },
  },
  {
    id: 'begleitung',
    title: { de: 'Begleitung über Monate', en: 'Support over several months' },
    lead: {
      de: 'Feste Termine, dieselbe ärztliche Ansprechperson und ein Verlauf, der zeigt, was sich verändert.',
      en: 'Fixed appointments, the same doctor each time and a record that shows what is changing.',
    },
  },
  {
    id: 'einordnen',
    title: { de: 'Einordnen und nachfragen', en: 'Making sense of things' },
    lead: {
      de: 'Für Werte, Daten und Fragen, die Sie schon haben.',
      en: 'For results, data and questions you already have.',
    },
  },
];

/** „Wo fange ich an?" – Einstieg nach Lebenslage. */
export const preventionEntryPoints: { label: Localized; slug: string }[] = [
  { label: { de: 'Ich möchte einfach wissen, wie meine Blutwerte stehen', en: 'I simply want to know how my blood values are doing' }, slug: 'blut-check-up' },
  { label: { de: 'Ich möchte wissen, wo ich gesundheitlich stehe', en: 'I want to know where I stand with my health' }, slug: 'gesundheitscheck' },
  { label: { de: 'Ich möchte bestimmte Blutwerte prüfen lassen', en: 'I want specific blood values checked' }, slug: 'laborwerte-check' },
  { label: { de: 'Ich möchte Ernährung und Gewicht ärztlich angehen', en: 'I want medical support with nutrition and weight' }, slug: 'gewicht-und-stoffwechsel' },
  // Privatärztliche Sprechstunde (Schalter PUBLIC_SPRECHSTUNDE): jede Gesundheitsfrage, ohne Paket.
  ...(sprechstundeSichtbar
    ? [{ label: { de: 'Ich habe eine Frage zu meiner Gesundheit', en: 'I have a question about my health' }, slug: 'sprechstunde' }]
    : []),
];

export const preventionHub = {
  meta: {
    title: { de: 'Prävention in Langenfeld: Gesundheitscheck und Blutwerte', en: 'Prevention in Langenfeld: health check-up and blood values' },
    description: {
      de: 'Gesundheitscheck, Blut-Check-up, Blutwerte, Gewicht und Haarausfall: ärztliche Prävention mit schriftlichem Befundbericht. In Langenfeld bei Düsseldorf.',
      en: 'Health check-up, blood check-up, blood tests, weight and hair loss: medical prevention with a written report. In Langenfeld near Düsseldorf.',
    },
    eyebrow: { de: 'Prävention bei Polaris', en: 'Prevention at Polaris' },
    lead: {
      de: 'Wissen, wo Sie stehen: Im ersten Termin besprechen wir, was sinnvoll ist, und nehmen Blut ab. Im zweiten Termin bekommen Sie Ihre Ergebnisse erklärt und schriftlich zum Mitnehmen. Oder Sie buchen direkt online den Blut-Check-up, ein festes Paket Ihrer wichtigen Blutwerte.',
      en: 'Know where you stand: in the first appointment we discuss what makes sense and take a blood sample. In the second appointment we explain your results and give them to you in writing. Or you book the blood check-up directly online, a fixed panel of your important blood values.',
    },
  },
  principlesTitle: { de: 'So arbeiten wir', en: 'How we work' },
  principles: [
    {
      title: { de: 'Orientierung statt Werteflut', en: 'Guidance, not a flood of numbers' },
      text: {
        de: 'Wir bestimmen nur Werte, aus denen sich etwas ableiten lässt – und erklären jeden in verständlichen Worten.',
        en: 'We only measure what leads to a decision – and explain every result in plain language.',
      },
    },
    {
      title: { de: 'Zwei Termine, ein klares Ergebnis', en: 'Two appointments, one clear result' },
      text: {
        de: 'Im Ersttermin legen wir gemeinsam fest, welche Werte sinnvoll sind, und nehmen Blut ab. Wenn alle Werte vorliegen, besprechen wir sie im Befundtermin. Beim Gesundheitscheck untersuchen wir Sie schon im Ersttermin. Der Laborwerte-Check beginnt mit einem kurzen Telefonat, der Blut-Check-up gleich mit der Blutabnahme.',
        en: 'In the first appointment we decide together which values make sense and take a blood sample. Once all results are ready we go through them in the results appointment. For the health check-up, the examination already takes place in the first appointment. The blood test check starts with a short phone call, the blood check-up straight away with the blood sample.',
      },
    },
    {
      title: { de: 'Ihr Befundbericht zum Mitnehmen', en: 'Your written report to take home' },
      text: {
        de: 'Sie bekommen Ihre Werte übersichtlich mit Grafik und Einordnung, dazu Prioritäten und nächste Schritte. Beim nächsten Check sehen Sie den Verlauf. Auf Wunsch geht ein Bericht an Ihre Hausarztpraxis.',
        en: 'You receive your values clearly laid out with charts and interpretation, plus priorities and next steps. At your next check-up you see how they have changed. On request we send a report to your GP.',
      },
    },
    {
      title: { de: 'Kosten je nach Bedarf, vorher schriftlich', en: 'Costs as needed, in writing beforehand' },
      text: {
        de: 'Jeder Termin wird einzeln nach der Gebührenordnung für Ärzte (GOÄ) abgerechnet, ohne Abo. Die voraussichtlichen Kosten erhalten Sie vor dem Termin schriftlich. Beim Blut-Check-up, einem festen Paket, sehen Sie den Betrag schon bei der Buchung.',
        en: 'Each appointment is billed individually under the German fee schedule for doctors (GOÄ), with no subscription. You receive the expected costs in writing before the appointment. With the blood check-up, a fixed panel, you see the amount when you book.',
      },
    },
  ],
  entryTitle: { de: 'Wo fange ich an?', en: 'Where do I start?' },
  /**
   * Abschnitt „Gesund älter werden“ (Leitsitzung 20.11.2026, Frage C): Antwort auf die
   * Suche „longevity“ (Trends NRW rund 44-mal „gelbfieberimpfung“). Das englische
   * Suchwort steht genau einmal, in Anführungszeichen und erklärt. Sachlich, ohne
   * Versprechen eines längeren Lebens (§ 3 HWG); passt zu „Was wir bewusst nicht
   * anbieten“ (keine Profile zur Langlebigkeit, kein „biologisches Alter“).
   */
  gesundAelter: {
    title: { de: 'Gesund älter werden', en: 'Healthy ageing' },
    body: {
      de: [
        'Viele suchen dazu heute nach „Longevity“, dem englischen Wort für Langlebigkeit. Einen Test, der Ihr „biologisches Alter“ misst, oder ein Mittel, das das Leben verlängert, gibt es nicht.',
        'Gut belegt ist etwas anderes: Wer Blutdruck, Blutfette und Blutzucker kennt und im Blick behält, sich regelmäßig bewegt, seine Muskeln erhält, gut schläft und nicht raucht, senkt sein Risiko für Herzinfarkt, Schlaganfall und Diabetes. Dabei begleiten wir Sie:',
      ],
      en: [
        'Many people search for this as “longevity” today. There is no test that measures your “biological age” and no remedy that extends life.',
        'What is well established is something else: knowing and keeping an eye on your blood pressure, blood lipids and blood sugar, staying active, maintaining your muscles, sleeping well and not smoking lowers your risk of heart attack, stroke and diabetes. We support you with this:',
      ],
    },
    links: [
      {
        label: { de: 'Gesundheitscheck', en: 'Health check-up' },
        text: {
          de: 'Ihr Risiko für Herz und Kreislauf mit Blutwerten, Untersuchung und Befundbericht, beim nächsten Check mit Verlauf.',
          en: 'Your cardiovascular risk with blood tests, examination and a written report, with the trend at your next check-up.',
        },
        path: '/praevention/gesundheitscheck',
      },
      {
        label: { de: 'Ernährung, Gewicht und Stoffwechsel', en: 'Nutrition, weight and metabolism' },
        text: {
          de: 'Ärztliche Beratung zu Ernährung, Bewegung und Schlaf, mit persönlichem Plan.',
          en: 'Medical advice on diet, activity and sleep, with a personal plan.',
        },
        path: '/praevention/gewicht-und-stoffwechsel',
      },
      {
        label: { de: 'Impfungen für Erwachsene', en: 'Vaccinations for adults' },
        text: {
          de: 'Schutz, der mit dem Alter wichtiger wird, zum Beispiel gegen Gürtelrose.',
          en: 'Protection that becomes more important with age, for example against shingles.',
        },
        path: '/leistungen/guertelrose-impfung',
      },
    ],
  },
  // 05.12.2026 (Nicki: Nutzen zuerst, nichts kleinreden): Die Feldnamen bleiben, der Abschnitt
  // sagt jetzt, worauf man sich verlassen kann, statt aufzuzählen, was es nicht gibt.
  notOfferedTitle: { de: 'Darauf können Sie sich verlassen', en: 'What you can rely on' },
  notOffered: {
    de: [
      'Jede Behandlung beginnt mit einem persönlichen ärztlichen Termin.',
      'Wir wählen mit Ihnen die Untersuchungen aus, die Ihre Frage beantworten, und sagen Ihnen vorher, was sie kosten.',
      'Jedes Ergebnis erklären wir Ihnen verständlich, und Sie erhalten es schriftlich.',
      'Wir empfehlen nur, was zu Ihrem Befund passt.',
      'Abgerechnet wird nach der Gebührenordnung für Ärzte, je Termin und nur für das, was stattfindet.',
    ],
    en: [
      'Every treatment starts with a personal appointment with a doctor.',
      'Together with you we choose the tests that answer your question, and tell you beforehand what they cost.',
      'We explain every result to you in plain language, and you receive it in writing.',
      'We only recommend what fits your findings.',
      'We bill under the German fee schedule for doctors, per appointment and only for what takes place.',
    ],
  },
  ctaTitle: { de: 'Ihr Ersttermin in der Prävention', en: 'Your first prevention appointment' },
  ctaLead: {
    de: 'Wählen Sie bei der Buchung das passende Angebot. Unsicher? Rufen Sie uns an, wir helfen Ihnen beim Einstieg.',
    en: 'Choose the right service when booking. Not sure? Call us and we will help you get started.',
  },
  ctaNote: {
    de: 'Polaris ist eine Privatpraxis. Kosten je nach Leistung nach GOÄ. Laborkosten kommen je nach Angebot hinzu; einfache Werte stehen auf unserer Rechnung, die übrigen rechnet das Labor ab.',
    en: 'Polaris is a private practice. Costs depend on the service, under the GOÄ. Depending on the service, lab costs are added; simple tests are on our invoice, the laboratory bills the others.',
  },
  faqTitle: { de: 'Häufige Fragen', en: 'Frequently asked questions' },
  faq: [
    {
      q: { de: 'Ich bin gesetzlich versichert. Kann ich trotzdem kommen?', en: 'I have statutory health insurance. Can I still come?' },
      a: {
        de: 'Ja, als Selbstzahlerin oder Selbstzahler. Leistungen Ihrer Krankenkasse, etwa die Gesundheitsuntersuchung oder empfohlene Impfungen, erhalten Sie weiter in Ihrer Hausarztpraxis.',
        en: 'Yes, as a self-paying patient. Services covered by your health insurer, such as the statutory health check or recommended vaccinations, remain available from your GP.',
      },
    },
    {
      q: { de: 'Brauche ich eine Überweisung?', en: 'Do I need a referral?' },
      a: { de: 'Nein.', en: 'No.' },
    },
    {
      q: { de: 'Was buche ich zuerst?', en: 'What do I book first?' },
      a: {
        de: 'Sie vereinbaren den Ersttermin des passenden Angebots. Den Befundtermin legen wir im Ersttermin mit Ihnen fest, etwa eine Woche später, wenn alle Werte vorliegen. Wer schon Blutwerte hat, bringt sie zum Ersttermin mit. Den Blut-Check-up buchen Sie komplett online; beim Laborwerte-Check rufen wir Sie zuerst an, die weiteren Termine wählen Sie danach über Ihren persönlichen Link.',
        en: 'Book the first appointment for the right service. We arrange the results appointment with you during the first appointment, about a week later when all results are in. If you already have blood results, bring them along. You book the blood check-up entirely online; for the blood test check we call you first, and you then choose the further appointments via your personal link.',
      },
    },
    {
      q: { de: 'Was kostet ein Termin?', en: 'What does an appointment cost?' },
      a: {
        de: 'Das hängt davon ab, was Sie brauchen. Wir rechnen je Termin nach der GOÄ ab und nennen Ihnen die voraussichtlichen Kosten vorher schriftlich. Typische Beispiele finden Sie auf unserer Seite mit Beispielkosten.',
        en: 'That depends on what you need. We bill per appointment under the GOÄ and tell you the expected costs in writing beforehand. You can find typical examples on our page with example fees.',
      },
    },
    {
      q: { de: 'Ersetzt Polaris meine Hausarztpraxis?', en: 'Does Polaris replace my GP?' },
      a: {
        de: 'Nein, wir ergänzen sie. Auf Wunsch schicken wir Ihrer Hausarztpraxis einen Bericht.',
        en: 'No, we complement your GP. On request we send your GP a report.',
      },
    },
  ],
};
