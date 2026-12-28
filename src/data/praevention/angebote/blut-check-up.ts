/**
 * Blut-Check-up (DE/EN), Nicki 26./27.12.2026: „eine der besten Sachen“, soll weit vorn stehen und
 * über Google und KI-Suche gut zu finden sein.
 *
 * Was die Seite sagt, steht so in der Online-Buchung (Praxissoftware `src/lib/checkup.ts`, Buchungsseite
 * /buchung/check-up, abgerufen am 27.12.2026): festes Paket (großes Blutbild, Blutzucker und
 * Langzeitzucker, Blutfette, Kreatinin, Harnsäure, Leberwerte, Kalium und Calcium), online gebucht,
 * Blutabnahme am Morgen, etwa eine Woche später der schriftliche Befundbericht als geschützte E-Mail;
 * auf Wunsch Befundbesprechung in der Praxis oder am Telefon. Zusätze (Ferritin, Vitamin B12 mit
 * Folsäure, Vitamin D, TSH) berechnet das Labor mit eigener Rechnung.
 *
 * Regeln: Der Name steht immer mit seiner Unterzeile (Nicki 26.12.2026), deshalb beginnen Kachel-Satz
 * und Einleitung damit. Beträge nur aus `../preise` und gerundet wie die Buchungskarte (`rundDe`).
 * Kein Satz, der zum Nüchternkommen auffordert (der Hinweis steht in der Buchung und in der
 * Bestätigung), keine Namen anderer Praxen, keine Heilversprechen („erklärt“, „was wir raten“,
 * nie „Diagnose“ oder „früh erkennen“). Die Buchung läuft nicht über eine Terminart, sondern über die
 * eigene Buchungsseite: `CHECKUP_ART` in `config/nav.ts`.
 */
import type { PreventionOffer } from '../types';
import type { Localized } from '../../types';
import { CHECKUP_ART } from '../../../config/nav';
import { blutCheckup, rundDe, rundEn } from '../preise';
import { erstattung } from './zwei-termine';
import { sprechstundeSichtbar } from '../sprechstunde';

const p = blutCheckup;
const z = blutCheckup.zusatz;

/** Name und feste Unterzeile, wörtlich wie in der Buchung. */
export const blutCheckupName: Localized = { de: 'Blut-Check-up', en: 'Blood check-up' };
export const blutCheckupUnterzeile: Localized = {
  de: 'Ihr Gesundheits-Check-up über das Labor: Wir testen Blutzucker, Blutfette, Leber, Niere und Blutbild. Für alle, die einfach wissen möchten, wo sie stehen.',
  en: 'Your health check-up through the laboratory: we test blood sugar, blood lipids, liver, kidneys and blood count. For anyone who simply wants to know where they stand.',
};
export const blutCheckupKnopf: Localized = { de: 'Blut-Check-up buchen', en: 'Book the blood check-up' };
export const BLUT_CHECKUP_PFAD = '/praevention/blut-check-up';

/** Beträge als Text, an einer Stelle, damit Seite, Kachel, Fragen und llms.txt dasselbe sagen. */
export const blutCheckupBetrag = {
  bericht: { de: rundDe(p.bericht), en: rundEn(p.bericht) } as Localized,
  mitBesprechung: { de: rundDe(p.mitBesprechung), en: rundEn(p.mitBesprechung) } as Localized,
  /** Zeile der Buchungskarte: „ca. 75 € inklusive Laborwerte · mit Befundbesprechung ca. 95 €“ */
  zeile: {
    de: `${rundDe(p.bericht)} inklusive Laborwerte · mit Befundbesprechung ${rundDe(p.mitBesprechung)}`,
    en: `${rundEn(p.bericht)} including lab values · with results discussion ${rundEn(p.mitBesprechung)}`,
  } as Localized,
  zusaetze: {
    de: `Eisenspeicher (Ferritin) ca. ${z.ferritin} €, Vitamin B12 mit Folsäure ca. ${z.b12Folsaeure} €, Vitamin D ca. ${z.vitaminD} €, Schilddrüse (TSH) ca. ${z.tsh} €`,
    en: `iron stores (ferritin) approx. €${z.ferritin}, vitamin B12 with folic acid approx. €${z.b12Folsaeure}, vitamin D approx. €${z.vitaminD}, thyroid (TSH) approx. €${z.tsh}`,
  } as Localized,
};
const b = blutCheckupBetrag;

/** Was immer dabei ist, in einem Satz (Auf einen Blick, Fragen, llms.txt). */
export const blutCheckupWerte: Localized = {
  de: 'Großes Blutbild, Blutzucker und Langzeitzucker (HbA1c), Blutfette, Nierenwert Kreatinin, Harnsäure, Leberwerte, Kalium und Calcium',
  en: 'Full blood count, blood sugar and long-term blood sugar (HbA1c), blood lipids, the kidney value creatinine, uric acid, liver values, potassium and calcium',
};

/** Dieselbe Aufzählung mitten im Satz, nach einem Doppelpunkt oder in Klammern (kleiner Anfang). */
export const blutCheckupWerteImSatz: Localized = {
  de: blutCheckupWerte.de.replace(/^Großes/, 'großes'),
  en: blutCheckupWerte.en.replace(/^Full/, 'full'),
};

/**
 * Hinweis auf der Startseite und oben in der Prävention (Komponente q/BlutCheckupHinweis): ruhig,
 * einladend, mit dem Betrag als kleine Zeile, weil der Knopf direkt in die Buchung führt.
 */
export const blutCheckupHinweis = {
  kicker: { de: 'Ohne Überweisung, online gebucht', en: 'No referral, booked online' } as Localized,
  titel: { de: 'Blut-Check-up: Ihre wichtigen Blutwerte als festes Paket', en: 'Blood check-up: your important blood values as a fixed panel' } as Localized,
  text: {
    de: 'Sie buchen online, kommen morgens kurz zur Blutabnahme und bekommen etwa eine Woche später Ihren schriftlichen Befundbericht, jeder Wert verständlich erklärt. Auf Wunsch besprechen wir Ihre Werte mit Ihnen, in der Praxis oder am Telefon.',
    en: 'You book online, come for a short blood sample in the morning and receive your written report about a week later, every value explained in plain language. If you wish, we discuss your values with you, at the practice or by phone.',
  } as Localized,
  dabeiTitel: { de: 'Immer dabei', en: 'Always included' } as Localized,
  dazuTitel: { de: 'Dazu wählbar', en: 'Optional add-ons' } as Localized,
  dazu: {
    de: 'Eisenspeicher (Ferritin), Vitamin B12 mit Folsäure, Vitamin D, Schilddrüse (TSH)',
    en: 'Iron stores (ferritin), vitamin B12 with folic acid, vitamin D, thyroid (TSH)',
  } as Localized,
  mehr: { de: 'Mehr zum Blut-Check-up', en: 'More about the blood check-up' } as Localized,
};

export const blutCheckupSeite: PreventionOffer = {
  slug: 'blut-check-up',
  bookingType: CHECKUP_ART,
  bookingLabel: blutCheckupKnopf,
  group: 'checks',
  stage: 1,
  shortName: blutCheckupName,
  teaser: {
    de: `${blutCheckupUnterzeile.de} Sie buchen online, kommen morgens zur Blutabnahme und bekommen etwa eine Woche später Ihren schriftlichen Befundbericht.`,
    en: `${blutCheckupUnterzeile.en} You book online, come for the blood sample in the morning and receive your written report about a week later.`,
  },
  facts: {
    forWhom: {
      de: 'Alle, die lange kein Blut haben untersuchen lassen und wissen möchten, wo sie stehen. Ohne Überweisung, privat versichert oder als Selbstzahler.',
      en: 'Anyone who has not had a blood test for a long time and wants to know where they stand. No referral needed, privately insured or self-paying.',
    },
    appointments: {
      de: 'Eine kurze Blutabnahme am Morgen, direkt online gebucht. Etwa eine Woche später kommt Ihr schriftlicher Befundbericht, auf Wunsch mit Befundbesprechung in der Praxis oder am Telefon.',
      en: 'A short blood sample in the morning, booked directly online. About a week later you receive your written report, with a results discussion at the practice or by phone if you wish.',
    },
    fee: {
      de: `Nach GOÄ: ${b.bericht.de} inklusive der Laborwerte des Pakets und des schriftlichen Befundberichts, mit Befundbesprechung ${b.mitBesprechung.de}.`,
      en: `Under the GOÄ: ${b.bericht.en} including the lab values of the panel and the written report, with a results discussion ${b.mitBesprechung.en}.`,
    },
    lab: {
      de: 'nur für Zusätze, die Sie dazuwählen (Eisenspeicher, Vitamin B12 mit Folsäure, Vitamin D, Schilddrüse); dafür bekommen Sie eine eigene Rechnung vom Labor',
      en: 'only for add-ons you choose (iron stores, vitamin B12 with folic acid, vitamin D, thyroid); for these you receive a separate invoice from the laboratory',
    },
  },
  ruhig: {
    kicker: { de: 'Ohne Überweisung, online gebucht', en: 'No referral needed, booked online' },
    kurz: blutCheckupName,
    // Dasselbe Foto wie auf der Seite Blutabnahme und Blutwerte, anderer Ausschnitt am Handy; Nachweis in public/images/CREDITS.md.
    bild: {
      src: '/images/praevention/blutabnahme-1600.webp',
      width: 1600,
      height: 2000,
      alt: { de: 'Hände in Handschuhen mit einem Blutröhrchen', en: 'Gloved hands holding a blood sample tube' },
      position: '50% 52%',
    },
    terminHinweis: { de: 'Blutabnahme am Morgen, online gebucht.', en: 'Blood sample in the morning, booked online.' },
    fakten: [
      {
        label: { de: 'Für wen', en: 'Who it is for' },
        value: {
          de: 'Alle, die wissen möchten, wie ihre Blutwerte stehen: als Selbstzahlerin, Selbstzahler oder privat versichert, ohne Überweisung',
          en: 'Anyone who wants to know how their blood values are doing: self-paying or privately insured, no referral needed',
        },
      },
      {
        label: { de: 'Ihr Termin', en: 'Your appointment' },
        value: {
          de: 'Eine kurze Blutabnahme am Morgen. Den Termin wählen Sie online.',
          en: 'A short blood sample in the morning. You choose the time online.',
        },
      },
      {
        label: { de: 'Immer dabei', en: 'Always included' },
        value: blutCheckupWerte,
      },
      {
        label: { de: 'Dazu wählbar', en: 'Optional add-ons' },
        value: {
          de: 'Eisenspeicher (Ferritin), Vitamin B12 mit Folsäure, Vitamin D, Schilddrüse (TSH)',
          en: 'Iron stores (ferritin), vitamin B12 with folic acid, vitamin D, thyroid (TSH)',
        },
      },
      {
        label: { de: 'Das bekommen Sie', en: 'What you receive' },
        value: {
          de: 'Ihren schriftlichen Befundbericht, jeder Wert verständlich erklärt. Auf Wunsch mit Befundbesprechung, in der Praxis oder am Telefon.',
          en: 'Your written report, every value explained in plain language. With a results discussion at the practice or by phone if you wish.',
        },
      },
      {
        label: { de: 'Kosten', en: 'Costs' },
        value: {
          de: `${b.bericht.de} inklusive der Laborwerte des Pakets, mit Befundbesprechung ${b.mitBesprechung.de}. Zusätze berechnet das Labor gesondert. Abrechnung nach GOÄ.`,
          en: `${b.bericht.en} including the lab values of the panel, with a results discussion ${b.mitBesprechung.en}. The laboratory bills add-ons separately. Billed under the GOÄ.`,
        },
      },
    ],
    ablaufTitel: { de: 'Der Blut-Check-up Schritt für Schritt', en: 'The blood check-up step by step' },
    weiter: [
      {
        titel: { de: 'Ihre Werte verstehen', en: 'Understanding your values' },
        links: [
          { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
          { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
          { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
          { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
        ],
      },
      {
        titel: { de: 'Weitere Wege zu Ihren Werten', en: 'Other ways to your values' },
        links: [
          { label: { de: 'Blutabnahme und Blutwerte nach Ihrer Auswahl', en: 'Blood tests of your choice' }, path: '/praevention/laborwerte-check' },
          { label: { de: 'Gesundheitscheck mit Untersuchung', en: 'Health check-up with examination' }, path: '/praevention/gesundheitscheck' },
          ...(sprechstundeSichtbar ? [{ label: { de: 'Privatärztliche Sprechstunde', en: 'Private medical consultation' }, path: '/praevention/sprechstunde' }] : []),
          { label: { de: 'Vitamin D, B12 und Eisen', en: 'Vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
        ],
      },
    ],
    abschluss: {
      title: { de: 'Wissen, wie Ihre Werte stehen', en: 'Know how your values are doing' },
      lead: {
        de: 'Buchen Sie Ihren Blut-Check-up online: Paket ansehen, Zusätze wählen, Morgentermin aussuchen. Haben Sie vorher eine Frage, rufen Sie uns an.',
        en: 'Book your blood check-up online: look at the panel, choose add-ons, pick a morning slot. If you have a question beforehand, give us a call.',
      },
    },
  },
  kurzAblaufTitel: { de: 'In drei Schritten zu Ihrem Blut-Check-up', en: 'Your blood check-up in three steps' },
  // Eigene Namen: Am Ende steht der schriftliche Bericht, das Gespräch gibt es auf Wunsch dazu.
  kurzAblaufNamen: [
    { de: 'Online buchen', en: 'Book online' },
    { de: 'Morgens zur Blutabnahme', en: 'Blood sample in the morning' },
    { de: 'Befundbericht bekommen', en: 'Receive your report' },
  ],
  kurzAblaufSymbole: ['kalender', 'tropfen', 'bericht'],
  kurzAblauf: [
    {
      de: 'Paket ansehen, auf Wunsch Zusätze wählen und online einen Morgentermin aussuchen. Eine Überweisung brauchen Sie nicht.',
      en: 'Look at the panel, choose add-ons if you like and pick a morning slot online. You do not need a referral.',
    },
    {
      de: 'Sie kommen morgens kurz zur Blutabnahme. Mehr ist an diesem Tag nicht nötig.',
      en: 'You come in briefly in the morning for the blood sample. Nothing else is needed that day.',
    },
    {
      de: 'Etwa eine Woche später kommt Ihr schriftlicher Befundbericht. Auf Wunsch besprechen wir Ihre Werte mit Ihnen, in der Praxis oder am Telefon.',
      en: 'About a week later you receive your written report. If you wish, we discuss your values with you, at the practice or by phone.',
    },
  ],
  // Klare Buchungskachel mit Betrag (Auftrag 27.12.2026): steht nach den Abschnitten zu Bericht und Besprechung,
  // weil die beiden Möglichkeiten dort gerade erklärt wurden. Wortlaut wie Schritt 1 der Buchung.
  buchungsKachel: {
    nachAbschnitt: 'befundbesprechung',
    titel: { de: 'Blut-Check-up online buchen', en: 'Book your blood check-up online' },
    lead: {
      de: 'Das Paket steht fest. Sie entscheiden, ob Sie Zusätze möchten und wie Sie Ihr Ergebnis bekommen.',
      en: 'The panel is fixed. You decide whether you want add-ons and how you receive your results.',
    },
    wege: [
      {
        name: { de: 'Befundbericht mit Befundbesprechung', en: 'Report with results discussion' },
        preis: b.mitBesprechung,
        text: {
          de: 'Ihr schriftlicher Bericht und dazu etwa 15 Minuten, in denen wir Ihre Werte mit Ihnen durchgehen und Ihre Fragen beantworten. In der Praxis oder am Telefon.',
          en: 'Your written report plus about 15 minutes in which we go through your values with you and answer your questions. At the practice or by phone.',
        },
      },
      {
        name: { de: 'Befundbericht', en: 'Report' },
        preis: b.bericht,
        text: {
          de: 'Ihr schriftlicher Bericht etwa eine Woche nach der Blutabnahme als geschützte E-Mail, jeder Wert verständlich erklärt. Die Besprechung können Sie später dazubuchen.',
          en: 'Your written report about a week after the blood sample as a protected e-mail, every value explained in plain language. You can add the discussion later.',
        },
      },
    ],
    hinweis: {
      de: 'Im Preis sind die Blutabnahme, alle Werte des Pakets und Ihr schriftlicher Befundbericht enthalten. Zusätze berechnet das Labor mit eigener Rechnung.',
      en: 'The price includes the blood sample, all values of the panel and your written report. The laboratory bills add-ons with its own invoice.',
    },
    knopf: blutCheckupKnopf,
  },
  steps: [
    {
      title: { de: 'Online buchen: Paket, Zusätze, Morgentermin', en: 'Book online: panel, add-ons, morning slot' },
      text: {
        de: 'In der Buchung sehen Sie das Paket, wählen auf Wunsch Zusätze und entscheiden, ob Sie den Befundbericht allein oder mit Befundbesprechung möchten. Dann suchen Sie sich einen Morgentermin für die Blutabnahme aus. Die Bestätigung kommt per E-Mail, mit Kalenderdatei und einem Link, über den Sie Ihre Termine ändern oder kostenlos absagen können.',
        en: 'In the booking you see the panel, choose add-ons if you like and decide whether you want the report on its own or with a results discussion. Then you pick a morning slot for the blood sample. The confirmation arrives by e-mail, with a calendar file and a link to change your appointments or cancel them free of charge.',
      },
    },
    {
      title: { de: 'Blutabnahme am Morgen', en: 'Blood sample in the morning' },
      text: {
        de: 'Sie kommen morgens kurz zum Leipziger Weg 5 in Langenfeld. Die Blutabnahme dauert nur wenige Minuten. Wo genau Sie sich melden und was Sie vorher beachten sollten, steht in Ihrer Bestätigung.',
        en: 'You come in briefly in the morning to Leipziger Weg 5 in Langenfeld. The blood sample only takes a few minutes. Your confirmation tells you exactly where to report and what to bear in mind beforehand.',
      },
    },
    {
      title: { de: 'Ihr schriftlicher Befundbericht', en: 'Your written report' },
      text: {
        de: 'Etwa eine Woche später bekommen Sie Ihren Befundbericht als geschützte E-Mail. Jeder Wert steht darin mit dem Normbereich des Labors und einer Erklärung in klaren Worten.',
        en: 'About a week later you receive your report as a protected e-mail. It shows every value with the laboratory reference range and an explanation in plain words.',
      },
    },
    {
      title: { de: 'Auf Wunsch: Befundbesprechung', en: 'If you wish: results discussion' },
      text: {
        de: 'Haben Sie die Befundbesprechung gewählt, gehen wir Ihre Werte in etwa 15 Minuten mit Ihnen durch, in der Praxis oder am Telefon. Am Telefon rufen wir Sie zur gebuchten Zeit unter Ihrer Telefonnummer an.',
        en: 'If you have chosen the results discussion, we go through your values with you in about 15 minutes, at the practice or by phone. For a phone appointment we call you at the booked time on your phone number.',
      },
    },
  ],
  costs: {
    de: [
      `Der Blut-Check-up kostet ${b.bericht.de}. Darin sind die Blutabnahme, alle Laborwerte des Pakets und Ihr schriftlicher Befundbericht enthalten. Mit Befundbesprechung sind es ${b.mitBesprechung.de}.`,
      `Zusätze bestimmt und berechnet unser Labor; dafür bekommen Sie eine eigene Rechnung direkt vom Labor: ${b.zusaetze.de}.`,
      'Wir rechnen privat nach der Gebührenordnung für Ärzte (GOÄ) ab. Liegt Ihre Befundbesprechung an einem Samstag, kommt nach GOÄ ein Zuschlag von ca. 6 € hinzu, an Sonn- und Feiertagen von ca. 13 €.',
      erstattung.de,
    ],
    en: [
      `The blood check-up costs ${b.bericht.en}. This includes the blood sample, all lab values of the panel and your written report. With a results discussion it is ${b.mitBesprechung.en}.`,
      `Add-ons are measured and billed by our laboratory; for these you receive a separate invoice directly from the laboratory: ${b.zusaetze.en}.`,
      'We bill privately under the German fee schedule for doctors (GOÄ). If your results discussion is on a Saturday, the GOÄ adds a surcharge of approx. €6, on Sundays and public holidays approx. €13.',
      erstattung.en,
    ],
  },
  page: {
    meta: {
      // Überschrift der Seite; der Titel für Suchmaschinen steht in data/seoTitles.ts. Kein Betrag in Titel oder Kopf.
      title: { de: 'Blut-Check-up in Langenfeld', en: 'Blood check-up in Langenfeld' },
      description: {
        de: 'Blutwerte checken lassen in Langenfeld, ohne Überweisung: großes Blutbild, Zucker, Blutfette, Leber und Niere als festes Paket, online gebucht, mit Befundbericht.',
        en: 'Have your blood values checked in Langenfeld near Düsseldorf, no referral: blood count, sugar, lipids, liver and kidneys as a fixed panel, booked online, with a report.',
      },
      eyebrow: { de: 'Prävention', en: 'Prevention' },
      // Die Unterzeile steht wörtlich direkt unter dem Namen (Nicki 26.12.2026), danach der Ablauf in einem Satz.
      lead: {
        de: `${blutCheckupUnterzeile.de} Sie buchen online, kommen morgens kurz zur Blutabnahme und bekommen etwa eine Woche später Ihren schriftlichen Befundbericht.`,
        en: `${blutCheckupUnterzeile.en} You book online, come in briefly for the blood sample in the morning and receive your written report about a week later.`,
      },
    },
    sections: [
      {
        id: 'werte',
        heading: { de: 'Diese Blutwerte sind immer dabei', en: 'These blood values are always included' },
        body: {
          de: ['Das Paket steht fest. Es enthält die Werte, die über Blutbildung, Zucker- und Fettstoffwechsel, Leber und Niere Auskunft geben:'],
          en: ['The panel is fixed. It contains the values that tell us about blood formation, sugar and fat metabolism, liver and kidneys:'],
        },
        punkte: [
          {
            titel: { de: 'Großes Blutbild', en: 'Full blood count' },
            text: {
              de: 'Es zählt rote und weiße Blutkörperchen und Blutplättchen und schlüsselt die weißen Blutkörperchen auf.',
              en: 'It counts red and white blood cells and platelets and breaks down the white blood cells.',
            },
            link: { label: { de: 'Großes Blutbild', en: 'Full blood count' }, path: '/ratgeber/grosses-blutbild-kosten' },
          },
          {
            titel: { de: 'Blutzucker und Langzeitzucker (HbA1c)', en: 'Blood sugar and long-term blood sugar (HbA1c)' },
            text: {
              de: 'Der Blutzucker zeigt, wie Ihr Zucker am Morgen der Blutabnahme ist, der Langzeitzucker, wie er in den letzten Wochen war.',
              en: 'Blood sugar shows your sugar level on the morning of the blood sample, long-term blood sugar how it has been over recent weeks.',
            },
            link: { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
          },
          {
            titel: { de: 'Blutfette', en: 'Blood lipids' },
            text: {
              de: 'Cholesterin, HDL, LDL und Triglyzeride. Sie sind wichtig für Herz und Gefäße.',
              en: 'Cholesterol, HDL, LDL and triglycerides. They matter for your heart and blood vessels.',
            },
            link: { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
          },
          {
            titel: { de: 'Niere und Harnsäure', en: 'Kidneys and uric acid' },
            text: {
              de: 'Der Nierenwert Kreatinin zeigt, wie gut die Nieren filtern. Die Harnsäure gehört zum Stoffwechsel.',
              en: 'The kidney value creatinine shows how well the kidneys filter. Uric acid is part of your metabolism.',
            },
          },
          {
            titel: { de: 'Leber', en: 'Liver' },
            text: {
              de: 'GPT, GOT, GGT und alkalische Phosphatase zeigen, wie Leber und Gallenwege arbeiten.',
              en: 'GPT, GOT, GGT and alkaline phosphatase show how the liver and bile ducts are working.',
            },
          },
          {
            titel: { de: 'Kalium und Calcium', en: 'Potassium and calcium' },
            text: {
              de: 'Zwei Mineralstoffe, die Muskeln, Herz und Knochen brauchen.',
              en: 'Two minerals that muscles, heart and bones need.',
            },
          },
        ],
        nachsatz: {
          de: 'Im Preis sind die Blutabnahme, alle Werte des Pakets und Ihr schriftlicher Befundbericht enthalten.',
          en: 'The price includes the blood sample, all values of the panel and your written report.',
        },
        links: [{ label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' }],
      },
      {
        id: 'zusaetze',
        heading: { de: 'Auf Wunsch dazu: Eisen, Vitamin B12, Vitamin D und Schilddrüse', en: 'Optional add-ons: iron, vitamin B12, vitamin D and thyroid' },
        body: {
          de: ['Zum Paket können Sie in der Buchung einzelne Werte dazuwählen:'],
          en: ['In the booking you can add individual values to the panel:'],
        },
        punkte: [
          {
            titel: { de: 'Eisenspeicher (Ferritin)', en: 'Iron stores (ferritin)' },
            text: {
              de: 'Ferritin zeigt, wie voll Ihr Eisenspeicher ist. Viele wählen den Wert bei Müdigkeit, starker Regelblutung oder fleischarmer Ernährung.',
              en: 'Ferritin shows how full your iron stores are. Many people choose it for tiredness, heavy periods or a diet low in meat.',
            },
            link: { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
          },
          {
            titel: { de: 'Vitamin B12 mit Folsäure', en: 'Vitamin B12 with folic acid' },
            text: {
              de: 'Beide braucht der Körper für die Blutbildung, Vitamin B12 auch für die Nerven.',
              en: 'The body needs both for blood formation, and vitamin B12 for the nerves as well.',
            },
          },
          {
            titel: { de: 'Vitamin D', en: 'Vitamin D' },
            text: {
              de: 'Der Wert schwankt mit der Jahreszeit und ist im Winter meist niedriger.',
              en: 'The level varies with the season and is usually lower in winter.',
            },
            link: { label: { de: 'Vitamin D testen lassen', en: 'Having vitamin D tested' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
          },
          {
            titel: { de: 'Schilddrüse (TSH)', en: 'Thyroid (TSH)' },
            text: {
              de: 'TSH ist der Steuerwert der Schilddrüse und der erste Schritt, wenn Sie wissen möchten, ob sie richtig arbeitet.',
              en: 'TSH is the control value of the thyroid and the first step if you want to know whether it is working properly.',
            },
            link: { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
          },
        ],
        nachsatz: {
          de: 'Gut zu wissen: Die Zusätze bestimmt und berechnet unser Labor. Dafür bekommen Sie eine eigene Rechnung direkt vom Labor, alles andere steht auf unserer Rechnung. Die Beträge sehen Sie in der Buchung, bevor Sie sich entscheiden.',
          en: 'Good to know: the add-ons are measured and billed by our laboratory. For these you receive a separate invoice directly from the laboratory; everything else is on our invoice. You see the amounts in the booking before you decide.',
        },
      },
      {
        id: 'befundbericht',
        heading: { de: 'Ihr Befundbericht: jeder Wert verständlich erklärt', en: 'Your report: every value explained in plain language' },
        body: {
          de: [
            'Etwa eine Woche nach der Blutabnahme bekommen Sie Ihren schriftlichen Befundbericht als geschützte E-Mail. Darin steht jeder Wert mit dem Normbereich des Labors und in klaren Worten, was er für Sie bedeutet. Liegt ein Wert außerhalb des günstigen Bereichs, steht dabei, was wir Ihnen raten.',
            'Das Kennwort zum Öffnen erhalten Sie von uns getrennt vom Bericht: persönlich, am Telefon oder in einer eigenen E-Mail.',
            'Fällt ein Wert deutlich aus dem Rahmen, rufen wir Sie an und bieten Ihnen einen Termin an, um in Ruhe darüber zu sprechen.',
          ],
          en: [
            'About a week after the blood sample you receive your written report as a protected e-mail. It shows every value with the laboratory reference range and, in plain words, what it means for you. Where a value lies outside the favourable range, the report says what we advise.',
            'You receive the password for opening it from us separately from the report: in person, by phone or in a separate e-mail.',
            'If a value is clearly out of range, we call you and offer you an appointment to talk about it at leisure.',
          ],
        },
      },
      {
        id: 'befundbesprechung',
        heading: { de: 'Befundbesprechung in der Praxis oder am Telefon', en: 'Results discussion at the practice or by phone' },
        body: {
          de: [
            'Möchten Sie Ihre Werte lieber gemeinsam mit uns durchgehen? Dann wählen Sie bei der Buchung die Befundbesprechung dazu: etwa 15 Minuten, in denen wir Ihre Ergebnisse mit Ihnen besprechen und Ihre Fragen beantworten. Sie findet in der Praxis statt oder am Telefon, ganz wie es Ihnen passt. Am Telefon rufen wir Sie zur gebuchten Zeit unter Ihrer Telefonnummer an.',
            'Den Termin wählen Sie gleich bei der Buchung, üblich ist etwa eine Woche nach der Blutabnahme. Sie können sich auch später entscheiden und die Besprechung mit einem Klick dazubuchen.',
          ],
          en: [
            'Would you rather go through your values together with us? Then add the results discussion when booking: about 15 minutes in which we discuss your results with you and answer your questions. It takes place at the practice or by phone, whichever suits you. For a phone appointment we call you at the booked time on your phone number.',
            'You choose the time when booking, usually about a week after the blood sample. You can also decide later and add the discussion with one click.',
          ],
        },
      },
      {
        id: 'welcher-check',
        heading: { de: 'Blut-Check-up, Laborwerte-Check oder Gesundheitscheck?', en: 'Blood check-up, lab value check or health check-up?' },
        body: {
          de: ['Bei allen drei Angeboten untersuchen wir Ihr Blut. Sie passen zu verschiedenen Fragen:'],
          en: ['All three include a blood test. They suit different questions:'],
        },
        punkte: [
          {
            titel: { de: 'Blut-Check-up', en: 'Blood check-up' },
            text: {
              de: 'Sie möchten einfach wissen, wie Ihre Blutwerte stehen. Das Paket steht fest, Sie buchen online und kommen direkt zur Blutabnahme.',
              en: 'You simply want to know how your blood values are doing. The panel is fixed, you book online and come straight to the blood sample.',
            },
          },
          {
            titel: { de: 'Laborwerte-Check', en: 'Lab value check' },
            text: {
              de: 'Sie wissen schon, welche Werte Sie möchten, oder Sie haben eine bestimmte Frage und möchten bei der Auswahl beraten werden. Wir rufen Sie zuerst an und legen die Werte mit Ihnen fest.',
              en: 'You already know which values you want, or you have a specific question and would like advice on the selection. We call you first and decide on the values with you.',
            },
            link: { label: { de: 'Zum Laborwerte-Check', en: 'About the lab value check' }, path: '/praevention/laborwerte-check' },
          },
          {
            titel: { de: 'Gesundheitscheck', en: 'Health check-up' },
            text: {
              de: 'Sie möchten zusätzlich gründlich untersucht werden, von Kopf bis Fuß und mit Einschätzung Ihres Herz-Kreislauf-Risikos. Die Besprechung aller Werte gehört dazu.',
              en: 'You would also like a thorough examination, from head to toe and with an assessment of your cardiovascular risk. The discussion of all values is part of it.',
            },
            link: { label: { de: 'Zum Gesundheitscheck', en: 'About the health check-up' }, path: '/praevention/gesundheitscheck' },
          },
        ],
      },
      {
        id: 'wann-sinnvoll',
        heading: { de: 'Blutwerte checken lassen: wann es sich lohnt', en: 'Having your blood values checked: when it is worthwhile' },
        body: {
          de: [
            'Blutwerte wie der Langzeitzucker oder das Cholesterin verändern sich langsam, oft über Jahre. Wer seine Werte kennt, kann bei Ernährung, Bewegung und Schlaf gezielt ansetzen. Und wer gute Werte hat, weiß es schwarz auf weiß.',
            'Der Blut-Check-up passt, wenn Ihre letzte Blutuntersuchung länger zurückliegt, wenn Sie einen Ausgangswert für die nächsten Jahre möchten oder wenn Sie nach einer Umstellung bei Ernährung oder Sport sehen möchten, wo Sie stehen.',
          ],
          en: [
            'Blood values such as long-term blood sugar or cholesterol change slowly, often over years. If you know your values, you can make targeted changes to diet, exercise and sleep. And if your values are good, you have it in black and white.',
            'The blood check-up fits if your last blood test was some time ago, if you would like a baseline for the coming years, or if you want to see where you stand after changing your diet or exercise.',
          ],
        },
      },
    ],
    sourceIds: ['escPraevention2021', 'escEasLipide2019', 'gbaGesundheitsuntersuchung', 'igelVitaminD', 'igelVitaminB12', 'goae'],
    lastReviewed: new Date('2026-12-27'),
    related: [
      { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
      { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
      { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
      { label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' },
    ],
    faq: [
      {
        q: { de: 'Was ist der Blut-Check-up?', en: 'What is the blood check-up?' },
        a: {
          de: `Der Blut-Check-up ist ein festes Paket wichtiger Blutwerte: ${blutCheckupWerteImSatz.de}. Sie buchen online, kommen morgens zur Blutabnahme und bekommen etwa eine Woche später Ihren schriftlichen Befundbericht.`,
          en: `The blood check-up is a fixed panel of important blood values: ${blutCheckupWerteImSatz.en}. You book online, come for the blood sample in the morning and receive your written report about a week later.`,
        },
      },
      {
        q: { de: 'Brauche ich eine Überweisung, um meine Blutwerte checken zu lassen?', en: 'Do I need a referral to have my blood values checked?' },
        a: {
          de: 'Nein. Sie buchen den Blut-Check-up direkt online, ohne Überweisung und ohne Gespräch vorab.',
          en: 'No. You book the blood check-up directly online, without a referral and without a conversation beforehand.',
        },
      },
      {
        q: { de: 'Kann ich als gesetzlich Versicherte oder Versicherter kommen?', en: 'Can I come with statutory health insurance?' },
        a: {
          de: 'Ja. Sie kommen als Selbstzahlerin oder Selbstzahler und erhalten eine Rechnung nach der Gebührenordnung für Ärzte (GOÄ).',
          en: 'Yes. You come as a self-paying patient and receive an invoice under the German fee schedule for doctors (GOÄ).',
        },
      },
      {
        q: { de: 'Was kostet der Blut-Check-up?', en: 'What does the blood check-up cost?' },
        a: {
          de: `Der Blut-Check-up kostet ${b.bericht.de}. Darin sind die Blutabnahme, alle Laborwerte des Pakets mit großem Blutbild und Ihr schriftlicher Befundbericht enthalten. Mit Befundbesprechung sind es ${b.mitBesprechung.de}. Zusätze berechnet das Labor gesondert.`,
          en: `The blood check-up costs ${b.bericht.en}. This includes the blood sample, all lab values of the panel with the full blood count and your written report. With a results discussion it is ${b.mitBesprechung.en}. The laboratory bills add-ons separately.`,
        },
      },
      {
        q: { de: 'Kann ich Vitamin D, Eisen oder die Schilddrüse mit testen lassen?', en: 'Can I have vitamin D, iron or my thyroid tested as well?' },
        a: {
          de: `Ja. In der Buchung wählen Sie die Zusätze aus, die Sie möchten: ${b.zusaetze.de}.`,
          en: `Yes. In the booking you choose the add-ons you would like: ${b.zusaetze.en}.`,
        },
      },
      {
        q: { de: 'Warum bekomme ich für die Zusätze eine zweite Rechnung?', en: 'Why do I receive a second invoice for the add-ons?' },
        a: {
          de: 'Ferritin, Vitamin B12 mit Folsäure, Vitamin D und TSH bestimmt unser Labor. Nach der Gebührenordnung stellt das Labor diese Werte selbst in Rechnung. Alles andere steht auf unserer Rechnung.',
          en: 'Ferritin, vitamin B12 with folic acid, vitamin D and TSH are measured by our laboratory. Under the fee schedule the laboratory invoices these values itself. Everything else is on our invoice.',
        },
      },
      {
        q: { de: 'Wann bekomme ich mein Ergebnis?', en: 'When do I get my results?' },
        a: {
          de: 'Etwa eine Woche nach der Blutabnahme schicken wir Ihnen Ihren schriftlichen Befundbericht als geschützte E-Mail.',
          en: 'About a week after the blood sample we send you your written report as a protected e-mail.',
        },
      },
      {
        q: { de: 'Wo wird mir Blut abgenommen?', en: 'Where is the blood sample taken?' },
        a: {
          de: 'Am Leipziger Weg 5 in Langenfeld-Richrath, je nach Termin in unserer Praxis oder im selben Haus. Wo genau Sie sich melden, steht in Ihrer Bestätigung.',
          en: 'At Leipziger Weg 5 in Langenfeld-Richrath, depending on the appointment at our practice or in the same building. Your confirmation tells you exactly where to report.',
        },
      },
      {
        q: { de: 'Kann ich meine Werte auch mit einem Arzt besprechen?', en: 'Can I also discuss my values with a doctor?' },
        a: {
          de: 'Ja. Wählen Sie bei der Buchung die Befundbesprechung dazu, in der Praxis oder am Telefon. Sie können sie auch später noch dazubuchen.',
          en: 'Yes. Add the results discussion when booking, at the practice or by phone. You can also add it later.',
        },
      },
      {
        q: { de: 'Was passiert, wenn ein Wert auffällt?', en: 'What happens if a value stands out?' },
        a: {
          de: 'Fällt ein Wert deutlich aus dem Rahmen, rufen wir Sie an und bieten Ihnen einen Termin an, um in Ruhe darüber zu sprechen.',
          en: 'If a value is clearly out of range, we call you and offer you an appointment to talk about it at leisure.',
        },
      },
      {
        q: { de: 'Ich habe eine bestimmte Frage, zum Beispiel zu Müdigkeit. Was buche ich?', en: 'I have a specific question, for example about tiredness. What should I book?' },
        a: {
          de: 'Dann passt der Laborwerte-Check mit Beratung: Wir rufen Sie an und suchen mit Ihnen die Werte aus, die Ihre Frage beantworten.',
          en: 'Then the lab value check with advice fits: we call you and choose with you the values that answer your question.',
        },
      },
      {
        q: { de: 'Kann ich auch aus Düsseldorf, Köln oder Leverkusen zum Blut-Check-up kommen?', en: 'Can I come for the blood check-up from Düsseldorf, Cologne or Leverkusen?' },
        a: {
          de: 'Ja. Unsere Praxis liegt in Langenfeld-Richrath zwischen Düsseldorf und Köln, nah an der A59 und der A3; mit der S6 und dem Bus kommen Sie ebenfalls zu uns. Auch aus Monheim, Hilden und Solingen ist der Weg kurz.',
          en: 'Yes. Our practice is in Langenfeld-Richrath between Düsseldorf and Cologne, close to the A59 and A3 motorways; you can also reach us with the S6 suburban train and a bus. It is also a short trip from Monheim, Hilden and Solingen.',
        },
      },
    ],
  },
};
