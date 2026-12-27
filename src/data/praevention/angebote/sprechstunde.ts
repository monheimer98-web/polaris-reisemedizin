/**
 * Privatärztliche Sprechstunde (DE/EN), Nicki 07.12.2026, 16:45 Uhr: „Ja, bau die allgemeine
 * Sprechstunde so“ (Vorlage Website-2026-12/Privataerztliche-Sprechstunde-Vorlage.pdf).
 * Ein Termin, 15 Minuten, für Ihre Fragen zur Gesundheit: Gespräch Nr. 3 (ca. 20 €); ist eine
 * körperliche Untersuchung nötig und passt sie in den Termin, kommt Nr. 7 dazu und wird vorher
 * angesagt (ca. 41 €). Ruhe-EKG und Dermatoskop kosten extra (Nr. 3 nicht neben 651/750), Betrag
 * vorher. Kein Notfallsatz (Präventionspraxis, Nicki 07.12.2026). Buchung: Terminart `pv-erst`.
 * Größere Fragen führen in Gesundheitscheck oder Laborwerte-Check; Blutwerte über den
 * Laborwerte-Check, weil Nr. 3 neben einer Blutabnahme am selben Tag nicht geht.
 * Name nie „Hausarzt“ oder „Allgemeinmedizin“; nur nennen, was die Praxis hat (Gespräch,
 * Untersuchung, Blutdruck, Waage und Maßband, Blutabnahme mit Labor, Ruhe-EKG, Dermatoskop).
 * Sichtbar nur mit `PUBLIC_SPRECHSTUNDE=an` (stage 1), sonst Stufe 2 ohne Seite.
 */
import type { PreventionOffer } from '../types';
import { caDe, caEn, euroDe, euroEn, sprechstundePreis, zuschlagWochenende } from '../preise';
import { sprechstundeSichtbar, SPRECHSTUNDE_ART, sprechstundeKnopf, sprechstundeName, geraeteSatz } from '../sprechstunde';
import { erstattung } from './zwei-termine';

const p = sprechstundePreis;

export const sprechstunde: PreventionOffer = {
  slug: 'sprechstunde',
  bookingType: SPRECHSTUNDE_ART,
  bookingLabel: sprechstundeKnopf,
  group: 'einordnen',
  stage: sprechstundeSichtbar ? 1 : 2,
  shortName: sprechstundeName,
  teaser: {
    de: 'Eine Frage zu Ihrer Gesundheit, zu einem Befund oder zu Ihren Blutwerten? Im Termin nehmen wir uns 15 Minuten nur für Sie, in der Praxis oder am Telefon, ohne Überweisung, auch abends und samstags.',
    en: 'A question about your health, a finding or your blood values? We take 15 minutes just for you, at the practice or by phone, no referral needed, also in the evening and on Saturday.',
  },
  facts: {
    forWhom: {
      de: 'Alle mit einer Frage zu ihrer Gesundheit, privat versichert oder als Selbstzahler, ohne Überweisung.',
      en: 'Anyone with a question about their health, privately insured or self-paying, no referral needed.',
    },
    appointments: { de: 'Ein Termin, etwa 15 Minuten, in der Praxis oder am Telefon, auch abends und samstags.', en: 'One appointment, about 15 minutes, at the practice or by phone, also in the evening and on Saturday.' },
    fee: {
      de: `Nach GOÄ: Gespräch in der Praxis oder am Telefon ${caDe(p.gespraech)}, mit Untersuchung in der Praxis ${caDe(p.mitUntersuchung)}.`,
      en: `Under the GOÄ: conversation at the practice or by phone ${caEn(p.gespraech)}, with examination at the practice ${caEn(p.mitUntersuchung)}.`,
    },
    lab: {
      de: 'Keine; sind Blutwerte sinnvoll, bestimmen wir sie im Laborwerte-Check',
      en: 'None; if blood values make sense, we measure them in the blood test check',
    },
  },
  ruhig: {
    kicker: { de: 'Ohne Überweisung, auch abends und samstags', en: 'No referral needed, also evenings and Saturdays' },
    kurz: { de: 'Sprechstunde', en: 'Consultation' },
    bild: {
      src: '/images/praevention/vorsorge-stethoskop-1600.webp',
      width: 1600,
      height: 1066,
      alt: { de: 'Stethoskop auf einem hellen Tisch, dahinter eine kleine Pflanze', en: 'Stethoscope on a pale table with a small plant behind it' },
      position: '58% 70%',
    },
    fakten: [
      {
        label: { de: 'Für wen', en: 'Who it is for' },
        value: {
          de: 'Alle mit einer Frage zu ihrer Gesundheit, als Selbstzahlerin, Selbstzahler oder privat versichert, ohne Überweisung',
          en: 'Anyone with a question about their health, self-paying or privately insured, no referral needed',
        },
      },
      {
        label: { de: 'Ihr Termin', en: 'Your appointment' },
        value: { de: 'Etwa 15 Minuten nur für Ihre Fragen, in der Praxis oder am Telefon, auch abends und samstags', en: 'About 15 minutes just for your questions, at the practice or by phone, also in the evening and on Saturday' },
      },
      {
        label: { de: 'Das ist möglich', en: 'What we can do' },
        value: {
          de: 'Gespräch, körperliche Untersuchung, Blutdruck, Gewicht und Bauchumfang; Ruhe-EKG und Dermatoskop nach Absprache, den Betrag nennen wir vorher. Am Telefon: Gespräch und Beratung',
          en: 'Conversation, physical examination, blood pressure, weight and waist; resting ECG and dermatoscope by arrangement, we tell you the amount beforehand. By phone: conversation and advice',
        },
      },
      {
        label: { de: 'Kosten', en: 'Costs' },
        value: {
          de: `Gespräch in der Praxis oder am Telefon ${caDe(p.gespraech)}, mit körperlicher Untersuchung in der Praxis ${caDe(p.mitUntersuchung)}. Eine Untersuchung sagen wir vorher an. Abrechnung nach GOÄ.`,
          en: `Conversation at the practice or by phone ${caEn(p.gespraech)}, with physical examination at the practice ${caEn(p.mitUntersuchung)}. We tell you before examining you. Billed under the GOÄ.`,
        },
      },
    ],
    ablaufTitel: { de: 'Die Sprechstunde im Einzelnen', en: 'The consultation in detail' },
    weiter: [
      {
        titel: { de: 'Wenn Sie mehr wissen möchten', en: 'If you would like to know more' },
        links: [
          { label: { de: 'Blut-Check-up', en: 'Blood check-up' }, path: '/praevention/blut-check-up' },
          { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
          { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
          { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
          { label: { de: 'Kosten im Einzelnen', en: 'Costs in detail' }, path: '/praevention/kosten' },
        ],
      },
    ],
    abschluss: {
      title: { de: 'Zeit für Ihre Gesundheitsfragen', en: 'Time for your health questions' },
      lead: {
        de: 'Buchen Sie online den Tag und die Uhrzeit, die Ihnen passen, auch abends oder samstags. Wenn Sie vorher eine Frage haben, rufen Sie uns an.',
        en: 'Book online on the day and at the time that suit you, also in the evening or on Saturday. If you have a question beforehand, give us a call.',
      },
    },
  },
  preisImKopf: true,
  kurzAblaufTitel: { de: 'So läuft die Sprechstunde ab', en: 'How the consultation works' },
  kurzAblauf: [
    {
      de: 'Online buchen, auch abends oder samstags, und wählen: in der Praxis oder am Telefon. Telefontermine buchen Sie auch kurzfristig am selben Tag, bis 3 Stunden vor Beginn. Eine Überweisung brauchen Sie nicht. Befunde oder Blutwerte von woanders bringen Sie gern mit.',
      en: 'Book online, also in the evening or on Saturday, and choose: at the practice or by phone. You can book phone appointments at short notice on the same day, up to 3 hours before they start. You do not need a referral. Feel free to bring findings or blood values from elsewhere.',
    },
    {
      de: 'Etwa 15 Minuten: Sie erzählen, was Sie beschäftigt, wir hören zu und fragen nach. Ist eine Untersuchung sinnvoll, sagen wir es vorher und untersuchen Sie gleich mit. Am Telefon rufen wir Sie zur gebuchten Zeit an; ist eine Untersuchung sinnvoll, sagen wir es Ihnen und Sie kommen in die Praxis.',
      en: 'About 15 minutes: you tell us what is on your mind, we listen and ask questions. If an examination makes sense, we tell you first and examine you straight away. By phone we call you at the booked time; if an examination makes sense, we tell you and you come to the practice.',
    },
    {
      de: 'Sie gehen mit einer klaren Einschätzung und wissen, wie es weitergeht. Wenn nötig, bekommen Sie beim Termin in der Praxis ein Privatrezept.',
      en: 'You leave with a clear assessment and know what comes next. If needed, you receive a private prescription at your appointment at the practice.',
    },
  ],
  wasBuchen: {
    titel: { de: 'Was buche ich?', en: 'What should I book?' },
    wege: [
      {
        titel: { de: 'Sie haben eine Frage und möchten in Ruhe sprechen', en: 'You have a question and want to talk it through' },
        text: {
          de: 'Ständig müde, ein Befund aus einer anderen Praxis, Blutwerte, die Sie verstehen möchten, ein Blutdruck, der Sie beschäftigt, oder einfach einmal in Ruhe draufschauen lassen: Dafür ist die Sprechstunde da.',
          en: 'Always tired, a finding from another practice, blood values you would like to understand, a blood pressure that worries you, or simply having someone take a calm look: that is what the consultation is for.',
        },
        knopf: { art: SPRECHSTUNDE_ART, label: sprechstundeKnopf },
      },
      {
        titel: { de: 'Sie möchten Blutwerte bestimmen lassen', en: 'You want blood values measured' },
        text: {
          de: 'Dann buchen Sie gleich den Laborwerte-Check: Wir rufen Sie an und wählen mit Ihnen die Werte aus. Danach buchen Sie über Ihren persönlichen Link die Blutabnahme und die Befundbesprechung, in der wir Ihnen jedes Ergebnis erklären. Oder Sie nehmen den Blut-Check-up, ein festes Paket Ihrer wichtigen Blutwerte, und kommen direkt zur Blutabnahme.',
          en: 'Then book the blood test check straight away: we call you and choose the values with you. You then book the blood sample and the results discussion, in which we explain every result, via your personal link. Or you take the blood check-up, a fixed panel of your important blood values, and come straight to the blood sample.',
        },
        link: { label: { de: 'Zum Laborwerte-Check', en: 'About the blood test check' }, path: '/praevention/laborwerte-check' },
      },
      {
        titel: { de: 'Sie möchten wissen, wo Sie insgesamt stehen', en: 'You want to know where you stand overall' },
        text: {
          de: 'Dann passt der Gesundheitscheck: Untersuchung von Kopf bis Fuß, Blutwerte, Einschätzung des Herz-Kreislauf-Risikos und schriftlicher Befundbericht.',
          en: 'Then the health check-up fits: a head-to-toe examination, blood values, an assessment of your cardiovascular risk and a written report.',
        },
        link: { label: { de: 'Zum Gesundheitscheck', en: 'About the health check-up' }, path: '/praevention/gesundheitscheck' },
      },
    ],
  },
  steps: [
    {
      title: { de: 'Gespräch: Was beschäftigt Sie?', en: 'Conversation: what is on your mind?' },
      text: {
        de: 'Sie schildern Ihr Anliegen, wir fragen nach und sehen uns mitgebrachte Befunde an. Etwa 15 Minuten nur für Sie, in der Praxis oder am Telefon. Am Telefon rufen wir Sie zur gebuchten Zeit unter Ihrer Telefonnummer an.',
        en: 'You describe your concern, we ask questions and look at any findings you bring. About 15 minutes just for you, at the practice or by phone. By phone we call you at the booked time on your phone number.',
      },
    },
    {
      title: { de: 'Untersuchung, wenn sie weiterhilft', en: 'Examination, if it helps' },
      text: {
        de: `Ist eine körperliche Untersuchung sinnvoll, sagen wir Ihnen das vorher und untersuchen Sie im selben Termin, bei Bedarf mit Blutdruck. ${geraeteSatz.de}`,
        en: `If a physical examination makes sense, we tell you first and examine you in the same appointment, including your blood pressure if needed. ${geraeteSatz.en}`,
      },
    },
    {
      title: { de: 'Klare Einschätzung und nächster Schritt', en: 'A clear assessment and the next step' },
      text: {
        de: 'Sie erfahren, was wir sehen und was wir raten. Ist eine weitere Untersuchung nötig, sagen wir Ihnen, wo Sie sie bekommen. Wenn nötig, stellen wir beim Termin in der Praxis ein Privatrezept aus; einen Arztbrief schreiben wir auf Wunsch, er wird nach der GOÄ gesondert berechnet.',
        en: 'You learn what we see and what we advise. If a further examination is needed, we tell you where to get it. If needed, we issue a private prescription at your appointment at the practice; we write a doctor’s letter on request, billed separately under the GOÄ.',
      },
    },
  ],
  costs: {
    de: [
      `Wir sind eine Privatpraxis und rechnen nach der Gebührenordnung für Ärzte (GOÄ) zum Regelsatz ab. Das Gespräch kostet ${euroDe(p.gespraech)}, in der Praxis wie am Telefon, mit körperlicher Untersuchung in der Praxis ${euroDe(p.mitUntersuchung)}. Eine Untersuchung sagen wir vorher an. ${geraeteSatz.de}`,
      zuschlagWochenende.de,
      'Sind Blutwerte sinnvoll, bestimmen wir sie im Laborwerte-Check; die Kosten dafür nennen wir Ihnen vorher.',
      erstattung.de,
    ],
    en: [
      `We are a private practice and bill under the German fee schedule for doctors (GOÄ) at the standard rate. The conversation costs ${euroEn(p.gespraech)}, at the practice as well as by phone, with a physical examination at the practice ${euroEn(p.mitUntersuchung)}. We tell you before examining you. ${geraeteSatz.en}`,
      zuschlagWochenende.en,
      'If blood values make sense, we measure them in the blood test check; we tell you the costs beforehand.',
      erstattung.en,
    ],
  },
  page: {
    meta: {
      title: { de: 'Privatärztliche Sprechstunde in Langenfeld', en: 'Private medical consultation in Langenfeld' },
      description: {
        de: 'Privatärztliche Sprechstunde in Langenfeld: in Ruhe ärztlich sprechen, in der Praxis oder am Telefon, ohne Überweisung, auch abends und samstags.',
        en: 'Private medical consultation in Langenfeld near Düsseldorf: time to talk, at the practice or by phone, no referral needed, also evenings and Saturdays.',
      },
      eyebrow: { de: 'Sprechstunde in Langenfeld', en: 'Consultation in Langenfeld' },
      lead: {
        de: 'Eine Frage zu Ihrer Gesundheit, zu einem Befund oder zu Ihren Blutwerten? Wir nehmen uns 15 Minuten nur für Sie, in der Praxis oder am Telefon, ohne Überweisung, auch abends und samstags.',
        en: 'A question about your health, a finding or your blood values? We take 15 minutes just for you, at the practice or by phone, no referral needed, also in the evening and on Saturday.',
      },
    },
    sections: [
      {
        id: 'fragen',
        heading: { de: 'Für Ihre Fragen zur Gesundheit', en: 'For your questions about your health' },
        body: {
          de: [
            'Nicht jedes Anliegen passt in ein Paket. In der Sprechstunde nehmen wir uns Zeit für das, was Sie gerade beschäftigt, und schauen mit Ihnen gemeinsam darauf.',
          ],
          en: ['Not every concern fits a package. In the consultation we take time for what is on your mind right now and look at it together with you.'],
        },
        list: {
          de: [
            'Sie sind seit Wochen müde und möchten wissen, woran es liegen kann.',
            'Sie haben Befunde oder Blutwerte aus einer anderen Praxis und möchten sie verstehen.',
            'Ihr Blutdruck oder eine Hautstelle beschäftigt Sie.',
            'Sie möchten einfach einmal in Ruhe draufschauen lassen.',
          ],
          en: [
            'You have been tired for weeks and want to know what might be behind it.',
            'You have findings or blood values from another practice and want to understand them.',
            'Your blood pressure or a skin spot worries you.',
            'You simply want someone to take a calm look.',
          ],
        },
      },
      {
        id: 'im-termin',
        heading: { de: 'Was wir im Termin tun können', en: 'What we can do in the appointment' },
        body: {
          de: [
            `Wir sprechen mit Ihnen, untersuchen Sie und messen Blutdruck, Gewicht und Bauchumfang. ${geraeteSatz.de} Sind Blutwerte sinnvoll, nehmen wir das Blut im Laborwerte-Check ab und erklären Ihnen die Ergebnisse.`,
            'Ist eine weitere Untersuchung nötig, sagen wir Ihnen, wo Sie sie bekommen. Wenn nötig, stellen wir beim Termin in der Praxis ein Privatrezept aus; einen Arztbrief schreiben wir auf Wunsch, er wird nach der GOÄ gesondert berechnet.',
            'Am Telefon sprechen wir mit Ihnen und beraten Sie. Ist eine Untersuchung sinnvoll, sagen wir es Ihnen und Sie kommen in die Praxis.',
          ],
          en: [
            `We talk with you, examine you and measure blood pressure, weight and waist. ${geraeteSatz.en} If blood values make sense, we take the blood sample in the blood test check and explain the results to you.`,
            'If a further examination is needed, we tell you where to get it. If needed, we issue a private prescription at your appointment at the practice; we write a doctor’s letter on request, billed separately under the GOÄ.',
            'By phone we talk with you and advise you. If an examination makes sense, we tell you and you come to the practice.',
          ],
        },
      },
    ],
    sourceIds: ['goae'],
    lastReviewed: new Date('2026-12-07'),
    related: [
      { label: { de: 'Blut-Check-up', en: 'Blood check-up' }, path: '/praevention/blut-check-up' },
      { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
      { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    ],
    faq: [
      {
        q: { de: 'Brauche ich eine Überweisung?', en: 'Do I need a referral?' },
        a: {
          de: 'Nein. Sie buchen den Termin online oder am Telefon und kommen als Selbstzahlerin, Selbstzahler oder privat versichert. Bei der Buchung wählen Sie, ob das Gespräch in der Praxis oder am Telefon stattfindet.',
          en: 'No. You book online or by phone and come as a self-paying or privately insured patient. When booking you choose whether the conversation takes place at the practice or by phone.',
        },
      },
      {
        q: { de: 'Was kostet die Sprechstunde?', en: 'What does the consultation cost?' },
        a: {
          de: `Das Gespräch kostet ${caDe(p.gespraech)}, in der Praxis wie am Telefon, mit körperlicher Untersuchung in der Praxis ${caDe(p.mitUntersuchung)}, abgerechnet nach der GOÄ zum Regelsatz. Eine Untersuchung sagen wir vorher an. ${geraeteSatz.de}`,
          en: `The conversation costs ${caEn(p.gespraech)}, at the practice as well as by phone, with a physical examination at the practice ${caEn(p.mitUntersuchung)}, billed under the GOÄ at the standard rate. We tell you before examining you. ${geraeteSatz.en}`,
        },
      },
      {
        q: { de: 'Bekomme ich ein Rezept oder einen Arztbrief?', en: 'Do I get a prescription or a doctor’s letter?' },
        a: {
          de: 'Ein Privatrezept stellen wir beim Termin in der Praxis aus, wenn es nötig ist. Einen Arztbrief, zum Beispiel für eine weitere Untersuchung, schreiben wir auf Wunsch; er wird nach der GOÄ gesondert berechnet.',
          en: 'We issue a private prescription at your appointment at the practice if it is needed. We write a doctor’s letter on request, for example for a further examination; it is billed separately under the GOÄ.',
        },
      },
    ],
  },
};
