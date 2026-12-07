/**
 * Privatärztliche Sprechstunde (DE/EN), Nicki 07.12.2026, 16:45 Uhr: „Ja, bau die allgemeine
 * Sprechstunde so“ (Vorlage Website-2026-12/Privataerztliche-Sprechstunde-Vorlage.pdf).
 * Ein Termin, 15 Minuten, für jede Gesundheitsfrage: Gespräch Nr. 3 (ca. 20 €); ist eine
 * Untersuchung nötig und passt sie in den Termin, kommt Nr. 7 dazu und wird vorher angesagt
 * (ca. 41 €). Größere Fragen führen in Gesundheitscheck oder Laborwerte-Check; Blutwerte über den
 * Laborwerte-Check, weil Nr. 3 neben einer Blutabnahme am selben Tag nicht geht.
 * Name nie „Hausarzt“ oder „Allgemeinmedizin“; nur nennen, was die Praxis hat (Gespräch,
 * Untersuchung, Blutdruck, Waage und Maßband, Blutabnahme mit Labor, Ruhe-EKG, Dermatoskop).
 * Sichtbar nur mit `PUBLIC_SPRECHSTUNDE=an` (stage 1), sonst Stufe 2 ohne Seite.
 */
import type { PreventionOffer } from '../types';
import { caDe, caEn, euroDe, euroEn, sprechstundePreis } from '../preise';
import { sprechstundeSichtbar, SPRECHSTUNDE_ART, sprechstundeKnopf, notfallSatz } from '../sprechstunde';
import { erstattung } from './zwei-termine';

const p = sprechstundePreis;

export const sprechstunde: PreventionOffer = {
  slug: 'sprechstunde',
  bookingType: SPRECHSTUNDE_ART,
  bookingLabel: sprechstundeKnopf,
  group: 'einordnen',
  stage: sprechstundeSichtbar ? 1 : 2,
  shortName: { de: 'Privatärztliche Sprechstunde', en: 'Private consultation' },
  teaser: {
    de: 'Eine Frage zu Ihrer Gesundheit, zu einem Befund oder zu Ihren Blutwerten? Im Termin nehmen wir uns 15 Minuten nur für Sie, ohne Überweisung, auch abends und samstags.',
    en: 'A question about your health, a finding or your blood values? We take 15 minutes just for you, no referral needed, also in the evening and on Saturday.',
  },
  facts: {
    forWhom: {
      de: 'Alle mit einer Frage zu ihrer Gesundheit, privat versichert oder als Selbstzahler, ohne Überweisung.',
      en: 'Anyone with a question about their health, privately insured or self-paying, no referral needed.',
    },
    appointments: { de: 'Ein Termin, etwa 15 Minuten, auch abends und samstags.', en: 'One appointment, about 15 minutes, also in the evening and on Saturday.' },
    fee: {
      de: `Nach GOÄ: Gespräch ${caDe(p.gespraech)}, mit Untersuchung ${caDe(p.mitUntersuchung)}.`,
      en: `Under the GOÄ: conversation ${caEn(p.gespraech)}, with examination ${caEn(p.mitUntersuchung)}.`,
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
        value: { de: 'Etwa 15 Minuten nur für Ihre Fragen, auch abends und samstags', en: 'About 15 minutes just for your questions, also in the evening and on Saturday' },
      },
      {
        label: { de: 'Das ist möglich', en: 'What we can do' },
        value: {
          de: 'Gespräch, Untersuchung, Blutdruck, Gewicht und Bauchumfang, Ruhe-EKG, Hautuntersuchung mit dem Dermatoskop',
          en: 'Conversation, examination, blood pressure, weight and waist, resting ECG, skin examination with a dermatoscope',
        },
      },
      {
        label: { de: 'Kosten', en: 'Costs' },
        value: {
          de: `Gespräch ${caDe(p.gespraech)}, mit Untersuchung ${caDe(p.mitUntersuchung)}. Eine Untersuchung sagen wir vorher an. Abrechnung nach GOÄ.`,
          en: `Conversation ${caEn(p.gespraech)}, with examination ${caEn(p.mitUntersuchung)}. We tell you before examining you. Billed under the GOÄ.`,
        },
      },
    ],
    ablaufTitel: { de: 'Die Sprechstunde im Einzelnen', en: 'The consultation in detail' },
    weiter: [
      {
        titel: { de: 'Wenn Sie mehr wissen möchten', en: 'If you would like to know more' },
        links: [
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
      de: 'Online buchen, auch abends oder samstags. Eine Überweisung brauchen Sie nicht. Befunde oder Blutwerte von woanders bringen Sie gern mit.',
      en: 'Book online, also in the evening or on Saturday. You do not need a referral. Feel free to bring findings or blood values from elsewhere.',
    },
    {
      de: 'Etwa 15 Minuten: Sie erzählen, was Sie beschäftigt, wir hören zu und fragen nach. Ist eine Untersuchung sinnvoll, sagen wir es vorher und untersuchen Sie gleich mit.',
      en: 'About 15 minutes: you tell us what is on your mind, we listen and ask questions. If an examination makes sense, we tell you first and examine you straight away.',
    },
    {
      de: 'Sie gehen mit einer klaren Einschätzung und wissen, wie es weitergeht. Auf Wunsch bekommen Sie einen kurzen Arztbrief oder ein Privatrezept.',
      en: 'You leave with a clear assessment and know what comes next. On request you receive a short doctor’s letter or a private prescription.',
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
          de: 'Dann buchen Sie gleich den Laborwerte-Check: Im Ersttermin wählen wir mit Ihnen die Werte aus und nehmen Blut ab, im zweiten Termin erklären wir Ihnen jedes Ergebnis.',
          en: 'Then book the blood test check straight away: at the first appointment we choose the values with you and take a blood sample; at the second we explain every result.',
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
        de: 'Sie schildern Ihr Anliegen, wir fragen nach und sehen uns mitgebrachte Befunde an. Etwa 15 Minuten nur für Sie.',
        en: 'You describe your concern, we ask questions and look at any findings you bring. About 15 minutes just for you.',
      },
    },
    {
      title: { de: 'Untersuchung, wenn sie weiterhilft', en: 'Examination, if it helps' },
      text: {
        de: 'Ist eine körperliche Untersuchung sinnvoll, sagen wir Ihnen das vorher und untersuchen Sie im selben Termin. Bei Bedarf messen wir den Blutdruck, schreiben ein Ruhe-EKG oder sehen uns eine Hautstelle mit dem Dermatoskop an.',
        en: 'If a physical examination makes sense, we tell you first and examine you in the same appointment. If needed we measure your blood pressure, record a resting ECG or look at a skin spot with the dermatoscope.',
      },
    },
    {
      title: { de: 'Klare Einschätzung und nächster Schritt', en: 'A clear assessment and the next step' },
      text: {
        de: 'Sie erfahren, was wir sehen und was wir raten. Ist eine weitere Untersuchung nötig, sagen wir Ihnen, wo Sie sie bekommen, und geben Ihnen einen kurzen Arztbrief mit. Rezepte stellen wir als Privatrezept aus.',
        en: 'You learn what we see and what we advise. If a further examination is needed, we tell you where to get it and give you a short doctor’s letter. We issue prescriptions as private prescriptions.',
      },
    },
  ],
  costs: {
    de: [
      `Wir sind eine Privatpraxis und rechnen nach der Gebührenordnung für Ärzte (GOÄ) zum Regelsatz ab. Das Gespräch kostet ${euroDe(p.gespraech)}, mit körperlicher Untersuchung ${euroDe(p.mitUntersuchung)}. Eine Untersuchung sagen wir vorher an.`,
      'Sind Blutwerte sinnvoll, bestimmen wir sie im Laborwerte-Check; die Kosten dafür nennen wir Ihnen vorher.',
      erstattung.de,
    ],
    en: [
      `We are a private practice and bill under the German fee schedule for doctors (GOÄ) at the standard rate. The conversation costs ${euroEn(p.gespraech)}, with a physical examination ${euroEn(p.mitUntersuchung)}. We tell you before examining you.`,
      'If blood values make sense, we measure them in the blood test check; we tell you the costs beforehand.',
      erstattung.en,
    ],
  },
  page: {
    meta: {
      title: { de: 'Privatärztliche Sprechstunde in Langenfeld', en: 'Private medical consultation in Langenfeld' },
      description: {
        de: 'Privatärztliche Sprechstunde in Langenfeld für Ihre Gesundheitsfragen: in Ruhe ärztlich sprechen, ohne Überweisung, auch abends und samstags. Für Privatversicherte und Selbstzahler.',
        en: 'Private medical consultation in Langenfeld near Düsseldorf for your health questions: time to talk, no referral needed, also evenings and Saturdays. For privately insured and self-paying patients.',
      },
      eyebrow: { de: 'Privatpraxis Polaris', en: 'Polaris private practice' },
      lead: {
        de: 'Sie haben eine Frage zu Ihrer Gesundheit, zu einem Befund oder zu Ihren Blutwerten und möchten in Ruhe ärztlich darüber sprechen? Im Termin nehmen wir uns 15 Minuten nur für Sie. Ist eine Untersuchung sinnvoll, untersuchen wir Sie gleich mit. Auch abends und samstags, ohne Überweisung.',
        en: 'You have a question about your health, a finding or your blood values and would like to talk it through calmly with a doctor? We take 15 minutes just for you. If an examination makes sense, we examine you straight away. Also in the evening and on Saturday, no referral needed.',
      },
    },
    sections: [
      {
        id: 'fragen',
        heading: { de: 'Für jede Frage zu Ihrer Gesundheit', en: 'For any question about your health' },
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
            'Wir sprechen mit Ihnen, untersuchen Sie, messen den Blutdruck, Gewicht und Bauchumfang, schreiben bei Bedarf ein Ruhe-EKG und sehen uns Hautstellen mit dem Dermatoskop an. Sind Blutwerte sinnvoll, nehmen wir das Blut im Laborwerte-Check ab und erklären Ihnen die Ergebnisse.',
            'Ist eine weitere Untersuchung nötig, sagen wir Ihnen, wo Sie sie bekommen, und geben Ihnen einen kurzen Arztbrief mit. Rezepte stellen wir als Privatrezept aus.',
          ],
          en: [
            'We talk with you, examine you, measure blood pressure, weight and waist, record a resting ECG if needed and look at skin spots with the dermatoscope. If blood values make sense, we take the blood sample in the blood test check and explain the results to you.',
            'If a further examination is needed, we tell you where to get it and give you a short doctor’s letter. We issue prescriptions as private prescriptions.',
          ],
        },
      },
      {
        id: 'notfall',
        heading: { de: 'Bei akuten Beschwerden', en: 'With acute symptoms' },
        body: { de: [notfallSatz.de], en: [notfallSatz.en] },
      },
    ],
    sourceIds: ['goae'],
    lastReviewed: new Date('2026-12-07'),
    related: [
      { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
      { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    ],
    faq: [
      {
        q: { de: 'Brauche ich eine Überweisung?', en: 'Do I need a referral?' },
        a: {
          de: 'Nein. Sie buchen den Termin online oder am Telefon und kommen als Selbstzahlerin, Selbstzahler oder privat versichert.',
          en: 'No. You book online or by phone and come as a self-paying or privately insured patient.',
        },
      },
      {
        q: { de: 'Was kostet die Sprechstunde?', en: 'What does the consultation cost?' },
        a: {
          de: `Das Gespräch kostet ${caDe(p.gespraech)}, mit körperlicher Untersuchung ${caDe(p.mitUntersuchung)}, abgerechnet nach der GOÄ zum Regelsatz. Eine Untersuchung sagen wir vorher an.`,
          en: `The conversation costs ${caEn(p.gespraech)}, with a physical examination ${caEn(p.mitUntersuchung)}, billed under the GOÄ at the standard rate. We tell you before examining you.`,
        },
      },
      {
        q: { de: 'Bekomme ich ein Rezept oder einen Arztbrief?', en: 'Do I get a prescription or a doctor’s letter?' },
        a: {
          de: 'Ja, wenn es nötig ist: Rezepte stellen wir als Privatrezept aus, einen kurzen Arztbrief geben wir Ihnen mit, zum Beispiel für eine weitere Untersuchung.',
          en: 'Yes, if needed: we issue prescriptions as private prescriptions and give you a short doctor’s letter, for example for a further examination.',
        },
      },
      {
        q: { de: 'Was tue ich bei akuten Beschwerden?', en: 'What should I do with acute symptoms?' },
        a: notfallSatz,
      },
    ],
  },
};
