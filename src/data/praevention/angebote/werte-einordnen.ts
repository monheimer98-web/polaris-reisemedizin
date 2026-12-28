/**
 * Laborwerte-Check (DE/EN): die Seite für „Blutabnahme“ und „Blutwerte bestimmen
 * lassen“. Ablauf seit 26.12.2026 wie in der Buchung: zuerst ein kurzes Telefonat
 * (Nr. 1, die Praxis ruft an; mit Beratung zur Auswahl Nr. 3, Terminart pv-e2-beratung),
 * danach bucht man über den persönlichen Link die Blutabnahme (Nr. 250) und die
 * eingehende Befundbesprechung mit schriftlichem Befundbericht (Nr. 3 + 75, in der
 * Praxis). Der Betrag gilt für alle Termine zusammen. Wer einfach wissen möchte, wie
 * die Werte stehen, findet oben den Weg zum Blut-Check-up (festes Paket, direkt zur
 * Blutabnahme). Die zwei Schritt-Titel unter „Die Blutabnahme im Einzelnen“ sind noch
 * die alten: Überschriften ändert nur Nicki (Frage vom 26.12.2026 offen).
 * Seit 05.12.2026 nennt die Überschrift, wonach Menschen suchen
 * („Blutabnahme“, „Blutentnahme“, „Blutwerte“); die Seite läuft über die ruhige
 * Seitenvorlage (LeistungLayout, Feld `ruhig`),
 * der Name „Laborwerte-Check“ bleibt als Name des Termins im Text. Texte sagen,
 * was wir tun (Nicki 04.12.2026: nichts kleinreden); die Werte wählt man frei, darum
 * „zzgl. Laborkosten je nach Auswahl, Betrag vorab auf Anfrage“ (Nicki 05.12.2026). Dateiname und Exportname bleiben, damit `../index.ts`
 * unverändert passt.
 */
import type { PreventionOffer } from '../types';
import { CHECKUP_ART } from '../../../config/nav';
import { zweiTermine, zweiTermineWeg, caDe, caEn, zzglLaborDe, zzglLaborEn, euroDe, euroEn, erstgespraechPraevention, sprechstundePreis } from '../preise';
import { biotinHinweis, erstattung, kostenVorab } from './zwei-termine';
import { zuschlagWochenende } from '../preise';
import { laborprofileSichtbar } from '../../labor/schalter';
import { erstgespraechSichtbar, ERSTGESPRAECH_ART, erstgespraechKnopf } from '../erstgespraech';
import { sprechstundeSichtbar, SPRECHSTUNDE_ART, sprechstundeKnopf } from '../sprechstunde';

export const werteEinordnen: PreventionOffer = {
  slug: 'laborwerte-check',
  bookingType: 'pv-e2',
  // Seit 26.12.2026 beginnt der Laborwerte-Check mit einem Telefonat; der Knopf nennt deshalb den Termin, nicht die Blutabnahme.
  bookingLabel: { de: 'Laborwerte-Check buchen', en: 'Book the blood test check' },
  // Mit Schalter: zweiter Weg für alle, die noch nicht wissen, welche Werte passen (Leitsitzung 07.12.2026).
  // Mit der Privatärztlichen Sprechstunde entfällt diese Zweitbuchung: Die Sprechstunde ist dann ein
  // eigenes Angebot mit eigener Zeile und eigenem Preis. Der Laborwerte-Check mit Beratung (Terminart
  // pv-e2-beratung, seit 26.12.2026) steht unter „Was buche ich?“ und in der Preiszeile, nicht im Kopf.
  ...(erstgespraechSichtbar && !sprechstundeSichtbar
    ? {
        secondaryBooking: {
          type: ERSTGESPRAECH_ART,
          label: { de: 'Noch unsicher? Erstgespräch buchen', en: 'Not sure yet? Book the first conversation' },
        },
      }
    : {}),
  group: 'checks',
  stage: 1,
  // Anzeigename seit 12/2026 wie in Menü und Überschrift; der Termin in der Buchung heißt weiter „Laborwerte-Check“.
  shortName: { de: 'Blutabnahme & Blutwerte', en: 'Blood tests' },
  teaser: {
    de: 'Blut abnehmen und Blutwerte bestimmen lassen, ohne Überweisung: Wir besprechen vorher am Telefon, welche Werte Ihre Frage beantworten, und erklären Ihnen jedes Ergebnis schriftlich und im Gespräch.',
    en: 'Have blood taken and blood values measured, no referral needed: we first discuss by phone which values answer your question and then explain every result in writing and in person.',
  },
  facts: {
    forWhom: {
      de: 'Alle, die bestimmte Blutwerte auf Wunsch bestimmen lassen möchten, zum Beispiel Eisenspeicher, Vitamin D oder Blutfette – privat versichert oder als Selbstzahler.',
      en: 'Anyone who would like specific blood values measured on request, for example iron stores, vitamin D or blood lipids – privately insured or self-paying.',
    },
    appointments: {
      de: 'Zuerst ein kurzes Telefonat, wir rufen Sie an. Danach Blutabnahme und Befundbesprechung in der Praxis, beide über Ihren persönlichen Link gebucht.',
      en: 'First a short phone call, we call you. Then the blood sample and the results discussion at the practice, both booked via your personal link.',
    },
    fee: {
      de: `Nach GOÄ. Typisch für alle Termine zusammen: ${caDe(zweiTermineWeg.werte)}, mit Beratung zur Auswahl ${caDe(zweiTermineWeg.werteMitBeratung)}.`,
      en: `Under the GOÄ. Typically for all appointments together: ${caEn(zweiTermineWeg.werte)}, with advice on the selection ${caEn(zweiTermineWeg.werteMitBeratung)}.`,
    },
    lab: {
      de: `${zzglLaborDe()}; die voraussichtlichen Kosten erhalten Sie vor der Blutabnahme schriftlich, die Rechnung dafür kommt von uns oder vom Labor`,
      en: `${zzglLaborEn()}; you receive the expected costs in writing before any blood is taken, and the invoice comes from us or from the laboratory`,
    },
  },
  ruhig: {
    kicker: { de: 'Unkompliziert und ohne Überweisung', en: 'Straightforward, no referral needed' },
    kurz: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' },
    bild: {
      src: '/images/praevention/blutabnahme-1600.webp',
      width: 1600,
      height: 2000,
      alt: { de: 'Hände in Handschuhen mit einem Blutröhrchen', en: 'Gloved hands holding a blood sample tube' },
      position: '50% 38%',
    },
    fakten: [
      {
        label: { de: 'Für wen', en: 'Who it is for' },
        value: {
          de: 'Alle, die ihre Blutwerte wissen möchten: als Selbstzahlerin, Selbstzahler oder privat versichert, ohne Überweisung',
          en: 'Anyone who wants to know their blood values: self-paying or privately insured, no referral needed',
        },
      },
      {
        label: { de: 'Ihre Termine', en: 'Your appointments' },
        value: {
          de: 'Zuerst ein kurzes Telefonat, wir rufen Sie an. Danach Blutabnahme und Befundbesprechung in der Praxis, beide über Ihren persönlichen Link gebucht.',
          en: 'First a short phone call, we call you. Then the blood sample and the results discussion at the practice, both booked via your personal link.',
        },
      },
      {
        label: { de: 'Ergebnisse', en: 'Results' },
        value: {
          de: 'Blutbild meist am selben oder nächsten Werktag, andere Werte nach ein bis zwei Werktagen',
          en: 'Blood count usually the same or next working day, other values after one to two working days',
        },
      },
      {
        label: { de: 'Das nehmen Sie mit', en: 'What you take home' },
        value: {
          de: 'Ihren schriftlichen Befundbericht: jeder Wert erklärt, mit klarer Empfehlung',
          en: 'Your written report: every value explained, with a clear recommendation',
        },
      },
      {
        label: { de: 'Kosten', en: 'Costs' },
        value: {
          de: `${caDe(zweiTermineWeg.werte)} für alle Termine, mit Beratung zur Auswahl ${caDe(zweiTermineWeg.werteMitBeratung)}, jeweils ${zzglLaborDe()}.${sprechstundeSichtbar ? ` Privatärztliche Sprechstunde ohne Blutabnahme, in der Praxis oder am Telefon, ${caDe(sprechstundePreis.gespraech)}.` : erstgespraechSichtbar ? ` Erstgespräch ohne Blutabnahme ${caDe(erstgespraechPraevention)}.` : ''} Abrechnung nach GOÄ.`,
          en: `${caEn(zweiTermineWeg.werte)} for all appointments, with advice on the selection ${caEn(zweiTermineWeg.werteMitBeratung)}, in each case ${zzglLaborEn()}.${sprechstundeSichtbar ? ` Private medical consultation without a blood sample, at the practice or by phone, ${caEn(sprechstundePreis.gespraech)}.` : erstgespraechSichtbar ? ` First conversation without a blood sample ${caEn(erstgespraechPraevention)}.` : ''} Billed under the GOÄ.`,
        },
      },
    ],
    ablaufTitel: { de: 'Die Blutabnahme im Einzelnen', en: 'The blood test in detail' },
    weiter: [
      {
        titel: { de: 'Rund um die Blutabnahme', en: 'About having blood taken' },
        links: [
          { label: { de: 'Blut abnehmen lassen: Wo, Kosten, nüchtern?', en: 'Having blood taken: where, costs, fasting?' }, path: '/ratgeber/blut-abnehmen-lassen' },
          { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
          { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
          { label: { de: 'Blut-Check-up: festes Paket', en: 'Blood check-up: fixed panel' }, path: '/praevention/blut-check-up' },
          { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
        ],
      },
      {
        titel: { de: 'Einzelne Werte', en: 'Individual values' },
        links: [
          { label: { de: 'Vitamin D, B12 und Eisen', en: 'Vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
          { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
          { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
          { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
        ],
      },
    ],
    abschluss: {
      title: { de: 'Ihre Blutwerte, ärztlich erklärt', en: 'Your blood values, explained by a doctor' },
      lead: {
        de: 'Buchen Sie Ihren Laborwerte-Check online: Wir rufen Sie zur gebuchten Zeit an, auch kurzfristig am selben Tag. Haben Sie vorher eine Frage, rufen Sie uns an.',
        en: 'Book your blood test check online: we call you at the booked time, even at short notice on the same day. If you have a question beforehand, give us a call.',
      },
    },
  },
  // Nicki 08.12.2026: oben zeigen, dass wir die Werte gemeinsam besprechen, mit Beispielbericht.
  werteBesprechen: true,
  kurzAblaufTitel: { de: 'In drei Schritten zu Ihren Blutwerten', en: 'Your blood test in three steps' },
  // Eigene Namen seit dem Ablauf mit Telefonat (26.12.2026): Schritt 2 ist erst der Anruf, dann die Blutabnahme.
  kurzAblaufNamen: [
    { de: 'Termin wählen', en: 'Choose an appointment' },
    { de: 'Telefonat, dann Blutabnahme', en: 'Phone call, then blood sample' },
    { de: 'Ergebnis besprechen', en: 'Discuss your results' },
  ],
  kurzAblaufSymbole: ['kalender', 'telefon', 'gespraech'],
  kurzAblauf: [
    {
      de: 'Buchen Sie online Ihren Telefontermin, auch kurzfristig am selben Tag. Eine Überweisung brauchen Sie nicht.',
      en: 'Book your phone appointment online, even at short notice on the same day. You do not need a referral.',
    },
    {
      de: 'Wir rufen Sie an, legen mit Ihnen die Werte fest und nennen Ihnen die Kosten. Danach buchen Sie über Ihren persönlichen Link die Blutabnahme in der Praxis.',
      en: 'We call you, decide on the values with you and tell you the costs. Then you book the blood sample at the practice via your personal link.',
    },
    {
      de: 'Sind alle Werte da, gehen wir sie mit Ihnen durch. Dazu bekommen Sie Ihren schriftlichen Befundbericht.',
      en: 'Once all values are in, we go through them with you. You also receive your written results report.',
    },
  ],
  // „Was buche ich?“ (07.12.2026) ersetzt die früheren Abschnitte „Welche Werte zu Ihrer Frage passen“ und
  // „Einzelne Werte oder gleich der Gesundheitscheck?“; ihre Sätze stehen jetzt in den drei Wegen.
  // Keine Beträge im Text (Nicki 07.12.): die stehen in „Auf einen Blick“, unter „Kosten“ und auf der Kostenseite.
  wasBuchen: {
    titel: { de: 'Was buche ich?', en: 'What should I book?' },
    wege: [
      // Blut-Check-up vorn (27.12.2026): das feste Paket für alle, die keine eigene Auswahl treffen möchten.
      {
        titel: { de: 'Sie möchten einfach wissen, wie Ihre Werte stehen', en: 'You simply want to know how your values are doing' },
        text: {
          de: 'Dann nehmen Sie den Blut-Check-up: ein festes Paket mit großem Blutbild, Blutzucker, Blutfetten, Leber- und Nierenwerten. Sie buchen online und kommen morgens direkt zur Blutabnahme, etwa eine Woche später bekommen Sie Ihren schriftlichen Befundbericht.',
          en: 'Then take the blood check-up: a fixed panel with a full blood count, blood sugar, blood lipids, liver and kidney values. You book online and come straight to the blood sample in the morning; about a week later you receive your written report.',
        },
        // Ruhige Links statt eines zweiten Hauptknopfs: der Hauptknopf dieses Abschnitts bleibt der Laborwerte-Check.
        zweit: { art: CHECKUP_ART, label: { de: 'Blut-Check-up buchen', en: 'Book the blood check-up' } },
        link: { label: { de: 'Was der Blut-Check-up umfasst', en: 'What the blood check-up covers' }, path: '/praevention/blut-check-up' },
      },
      {
        titel: { de: 'Sie wissen, welche Werte Sie möchten', en: 'You know which values you want' },
        text: {
          de: 'Zum Beispiel Vitamin D, den Eisenspeicher oder den Schilddrüsenwert: Dann bestimmen wir genau diese. Im kurzen Telefonat des Laborwerte-Checks bestätigen wir Ihre Auswahl und nennen Ihnen die Kosten. Danach buchen Sie über Ihren persönlichen Link die Blutabnahme und die Befundbesprechung in der Praxis. Haben Sie Befunde aus einem anderen Labor, halten Sie sie beim Telefonat bitte bereit; dann sehen wir gemeinsam, was neu bestimmt werden sollte.',
          en: 'For example vitamin D, iron stores or the thyroid value: then we measure exactly those. In the short phone call of the blood test check we confirm your selection and tell you the costs. Then you book the blood sample and the results discussion at the practice via your personal link. If you have results from another laboratory, please have them to hand during the call; then we look together at what should be measured anew.',
        },
        knopf: { art: 'pv-e2', label: { de: 'Laborwerte-Check buchen', en: 'Book the blood test check' } },
      },
      {
        titel: { de: 'Sie kommen mit einer Frage, nicht mit einer Liste', en: 'You come with a question, not a list' },
        text: {
          de: 'Warum bin ich ständig müde? Arbeitet meine Schilddrüse richtig? Wie steht es um mein Herz? So geht es den meisten. Dann ist der Laborwerte-Check mit Beratung richtig: In einem ausführlichen Telefonat suchen wir mit Ihnen die Werte aus, die Ihre Frage beantworten. So bezahlen Sie nur, was Ihnen etwas sagt, und Sie erfahren vorher schriftlich, was es kostet.',
          en: 'Why am I always tired? Is my thyroid working properly? How is my heart doing? That is how most people come to us. Then the blood test check with advice is right: in a detailed phone call we choose with you the values that answer your question. That way you only pay for what tells you something, and you learn in writing beforehand what it costs.',
        },
        zweit: { art: 'pv-e2-beratung', label: { de: 'Laborwerte-Check mit Beratung buchen', en: 'Book the blood test check with advice' } },
      },
      {
        titel: { de: 'Sie möchten wissen, wo Sie insgesamt stehen', en: 'You want to know where you stand overall' },
        text: {
          de: 'Dann passt der Gesundheitscheck: mit Untersuchung von Kopf bis Fuß, Einschätzung des Herz-Kreislauf-Risikos und schriftlichem Befundbericht. Im Telefonat können Sie sich noch entscheiden.',
          en: 'Then the health check-up fits: with a head-to-toe examination, an assessment of your cardiovascular risk and a written report. You can still decide during the phone call.',
        },
        link: { label: { de: 'Zum Gesundheitscheck', en: 'About the health check-up' }, path: '/praevention/gesundheitscheck' },
      },
      // Nicki 07.12.2026: Die vollen Leistungen stehen vorn, das Gespräch ist der letzte Weg und nur
      // ein Textlink. Mit PUBLIC_SPRECHSTUNDE die Privatärztliche Sprechstunde, sonst das Erstgespräch.
      ...(sprechstundeSichtbar
        ? [
            {
              titel: { de: 'Sie möchten zuerst nur sprechen', en: 'You would rather just talk first' },
              text: {
                de: 'Dann beginnen Sie mit der Privatärztlichen Sprechstunde: ohne Blutabnahme, 15 Minuten nur für Ihre Fragen. Danach entscheiden Sie in Ruhe, ob und welche Werte Sie bestimmen lassen.',
                en: 'Then start with the private medical consultation: without a blood sample, 15 minutes just for your questions. Afterwards you decide at your own pace whether and which values you would like measured.',
              },
              zweit: { art: SPRECHSTUNDE_ART, label: sprechstundeKnopf },
            },
          ]
        : erstgespraechSichtbar
        ? [
            {
              titel: { de: 'Sie möchten zuerst nur sprechen', en: 'You would rather just talk first' },
              text: {
                de: 'Ohne Blutabnahme, 15 Minuten nur für Ihre Fragen. Danach entscheiden Sie in Ruhe, ob und welche Werte Sie bestimmen lassen.',
                en: 'Without a blood sample, 15 minutes just for your questions. Afterwards you decide at your own pace whether and which values you would like measured.',
              },
              zweit: { art: ERSTGESPRAECH_ART, label: erstgespraechKnopf },
            },
          ]
        : []),
    ],
  },
  steps: [
    {
      title: { de: 'Telefonat: Ihre Frage, Ihre Werte', en: 'Phone call: your question, your values' },
      text: {
        de: 'Ihr erster Termin ist ein Telefonat: Wir rufen Sie zur gebuchten Zeit unter Ihrer Telefonnummer an. Sie sagen uns, was Sie wissen möchten. Wir legen mit Ihnen fest, welche Werte dazu etwas aussagen, und nennen Ihnen die Kosten.',
        en: 'Your first appointment is a phone call: we call you at the booked time on your phone number. You tell us what you would like to know. We decide with you which values are informative and tell you the costs.',
      },
    },
    {
      title: { de: 'Blutabnahme über Ihren Link', en: 'Blood sample via your link' },
      text: {
        de: 'Nach dem Telefonat erhalten Sie per E-Mail Ihren persönlichen Link. Darüber wählen Sie Ihren Termin für die Blutabnahme in der Praxis und gleich dazu den Termin für die Befundbesprechung. Wir bereiten Ihre Probe auf und lagern sie gekühlt, bis das Labor sie abholt.',
        en: 'After the phone call you receive your personal link by e-mail. With it you choose your appointment for the blood sample at the practice and, in the same step, the appointment for the results discussion. We prepare your sample and keep it refrigerated until the laboratory collects it.',
      },
    },
    {
      title: { de: 'Besprechung der Werte und Ihr Befundbericht', en: 'Discussing your values, with your written report' },
      text: {
        de: 'Sobald alle Werte vorliegen, besprechen wir sie in der Praxis, in etwa 15 Minuten. Zu jedem Wert halten wir fest, was er bedeutet und ob etwas zu tun ist. Den Befundbericht erhalten Sie schriftlich.',
        en: 'Once all values are available, we discuss them at the practice in about 15 minutes. For each value we note what it means and whether anything needs to be done. You receive the report in writing.',
      },
    },
  ],
  // Nicki 10.12.2026: eine ruhige Zeile mit den Beträgen, dann die gemeinsamen Sätze.
  costs: {
    de: [
      `Das ärztliche Honorar für alle Termine zusammen (Telefonat, Blutabnahme und Befundbesprechung) liegt bei ${caDe(zweiTermineWeg.werte)}, ${zzglLaborDe()}. Als Laborwerte-Check mit Beratung, mit einem ausführlichen Telefonat zur Auswahl der Werte, sind es ${caDe(zweiTermineWeg.werteMitBeratung)}.`,
      kostenVorab.de,
      zuschlagWochenende.de,
      erstattung.de,
    ],
    en: [
      `The medical fee for all appointments together (phone call, blood sample and results discussion) is ${caEn(zweiTermineWeg.werte)}, ${zzglLaborEn()}. As a blood test check with advice, with a detailed phone call to choose the values, it is ${caEn(zweiTermineWeg.werteMitBeratung)}.`,
      kostenVorab.en,
      zuschlagWochenende.en,
      erstattung.en,
    ],
  },
  page: {
    meta: {
      title: {
        de: 'Blutabnahme und Blutwerte in Langenfeld',
        en: 'Blood tests in Langenfeld',
      },
      description: {
        de: 'Blut abnehmen lassen in Langenfeld, ohne Überweisung, auch abends und samstags: Blutbild, Eisen, Vitamin D, Schilddrüse, mit ärztlicher Befundbesprechung.',
        en: 'Have blood taken in Langenfeld near Düsseldorf, no referral, also evenings and Saturdays: blood count, iron, vitamin D, thyroid, with a doctor explaining the results.',
      },
      eyebrow: { de: 'Prävention', en: 'Prevention' },
      // Kopf der Anzeigen-Zielseite (07.12.2026, Lektorat 10.12.2026): „ohne Überweisung“ steht in der Zeile darüber, hier, was passiert.
      lead: {
        de: 'Eisen, Vitamin D, Schilddrüse oder Blutfette? In einem kurzen Telefonat suchen wir mit Ihnen die Werte aus, die Ihre Frage beantworten. Die Blutabnahme buchen Sie danach über Ihren persönlichen Link. Sobald die Ergebnisse da sind, erklären wir Ihnen jeden Wert im Gespräch und schriftlich. Den Telefontermin buchen Sie online, auch kurzfristig am selben Tag.',
        en: 'Iron, vitamin D, thyroid or blood lipids? In a short phone call we choose with you the values that answer your question. You then book the blood sample via your personal link. Once the results are in, we explain every value to you in person and in writing. You book the phone appointment online, even at short notice on the same day.',
      },
    },
    sections: [
      {
        id: 'ohne-ueberweisung',
        heading: { de: 'Blutentnahme ohne Überweisung', en: 'Having blood taken, no referral needed' },
        body: {
          de: [
            'Für eine Blutentnahme brauchen Sie bei uns weder eine Überweisung noch einen besonderen Anlass. Den Termin buchen Sie online oder telefonisch. Sie kommen privat versichert oder als Selbstzahlerin oder Selbstzahler, und gesetzlich Versicherte sind genauso willkommen.',
            'Vor der Blutabnahme sagen Sie uns im ärztlichen Gespräch am Telefon, was Sie wissen möchten. Wir schlagen die Werte vor, die das beantworten, und nennen Ihnen vorher die Kosten. Mit den Ergebnissen bleiben Sie nicht allein. Wir erklären jeden Wert und sagen Ihnen, ob etwas zu tun ist.',
            'Sie möchten ohne Gespräch vorab direkt zur Blutabnahme? Dafür gibt es den Blut-Check-up: ein festes Paket wichtiger Blutwerte, online gebucht.',
          ],
          en: [
            'You need neither a referral nor a particular reason to have blood taken with us. You book online or by phone. You come as a privately insured or self-paying patient, and people with statutory insurance are just as welcome.',
            'Before the blood sample you tell the doctor by phone what you would like to know. We suggest the values that answer it and tell you the costs beforehand. You are not left alone with the results. We explain every value and tell you whether anything needs to be done.',
            'Would you rather go straight to the blood sample without a conversation beforehand? That is what the blood check-up is for: a fixed panel of important blood values, booked online.',
          ],
        },
        links: [
          { label: { de: 'Zum Blut-Check-up', en: 'About the blood check-up' }, path: '/praevention/blut-check-up' },
          { label: { de: 'Blut abnehmen lassen: Wo, Kosten, nüchtern?', en: 'Having blood taken: where, costs, fasting?' }, path: '/ratgeber/blut-abnehmen-lassen' },
        ],
      },
      {
        id: 'welche-werte',
        heading: { de: 'Welche Blutwerte Sie bestimmen lassen können', en: 'Which blood values you can have measured' },
        body: {
          de: ['Wir bestimmen einzelne Werte ebenso wie eine Auswahl zu einer bestimmten Frage. Am häufigsten gefragt sind:'],
          en: ['We measure single values as well as a selection for a specific question. The most frequently requested are:'],
        },
        punkte: [
          {
            titel: { de: 'Kleines und großes Blutbild', en: 'Basic and full blood count' },
            text: {
              de: 'Das kleine Blutbild zählt rote und weiße Blutkörperchen und Blutplättchen. Das große Blutbild schlüsselt die weißen Blutkörperchen zusätzlich auf.',
              en: 'The basic blood count counts red and white blood cells and platelets. The full blood count additionally breaks down the white blood cells.',
            },
            link: { label: { de: 'Großes Blutbild', en: 'Full blood count' }, path: '/ratgeber/grosses-blutbild-kosten' },
          },
          {
            titel: { de: 'Eisenspeicher (Ferritin)', en: 'Iron stores (ferritin)' },
            text: {
              de: 'Ferritin zeigt, wie voll Ihr Eisenspeicher ist. Der Wert ist oft die Antwort bei Müdigkeit, Haarausfall, starker Regelblutung oder fleischarmer Ernährung.',
              en: 'Ferritin shows how full your iron stores are. It often provides the answer for tiredness, hair loss, heavy periods or a diet low in meat.',
            },
            link: { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
          },
          {
            titel: { de: 'Vitamin D und Vitamin B12', en: 'Vitamin D and vitamin B12' },
            text: {
              de: 'Der Vitamin-D-Wert schwankt mit der Jahreszeit und ist im Winter meist niedriger. Vitamin B12 braucht der Körper für die Blutbildung und die Nerven. Im Gespräch klären wir, was Ihr Ergebnis für Sie bedeutet.',
              en: 'The vitamin D level varies with the season and is usually lower in winter. The body needs vitamin B12 for blood formation and the nerves. In the conversation we clarify what your result means for you.',
            },
            link: { label: { de: 'Vitamin D, B12 und Eisen', en: 'Vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
          },
          {
            titel: { de: 'Schilddrüse (TSH)', en: 'Thyroid (TSH)' },
            text: {
              de: 'TSH ist der Steuerwert der Schilddrüse und der erste Schritt, wenn Sie wissen möchten, ob Ihre Schilddrüse richtig arbeitet.',
              en: 'TSH is the control value of the thyroid and the first step if you want to know whether your thyroid is working properly.',
            },
            link: { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
          },
          {
            titel: { de: 'Blutzucker und Blutfette', en: 'Blood sugar and blood lipids' },
            text: {
              de: 'Der Langzeitzucker HbA1c zeigt den Blutzucker der letzten Wochen. Cholesterin, LDL, HDL und Triglyzeride gehören zur Einschätzung des Herz-Kreislauf-Risikos, dazu einmal im Leben das Lipoprotein(a).',
              en: 'Long-term blood sugar HbA1c shows your blood sugar over recent weeks. Cholesterol, LDL, HDL and triglycerides are part of assessing cardiovascular risk, plus lipoprotein(a) once in a lifetime.',
            },
            link: { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
          },
          {
            titel: { de: 'Leber und Niere', en: 'Liver and kidneys' },
            text: {
              de: 'Die Leberwerte und der Nierenwert Kreatinin zeigen, wie beide Organe arbeiten.',
              en: 'The liver values and the kidney value creatinine show how both organs are working.',
            },
          },
        ],
        links: [
          ...(laborprofileSichtbar ? [{ label: { de: 'Bluttest nach Thema', en: 'Blood tests by topic' }, path: '/bluttest' }] : []),
          { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
          { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
          { label: { de: 'Lipoprotein(a)', en: 'Lipoprotein(a)' }, path: '/ratgeber/lipoprotein-a' },
        ],
      },
      {
        id: 'befund',
        heading: { de: 'Ihr Befundbericht mit Empfehlung zu jedem Wert', en: 'Your report, with a recommendation for every value' },
        body: {
          de: [
            'Sobald alle Werte da sind, besprechen wir sie mit Ihnen in der Praxis, in etwa 15 Minuten. Zu jedem Wert erhalten Sie eine kurze Einordnung in verständlichen Worten und eine klare Empfehlung: alles in Ordnung, in einiger Zeit kontrollieren oder weiter abklären.',
            'Braucht ein Befund eine Behandlung, besprechen wir sie mit Ihnen und begleiten Sie gern weiter, zum Beispiel in unserer privatärztlichen Sprechstunde.',
          ],
          en: [
            'Once all values are in, we discuss them with you at the practice in about 15 minutes. For each value you receive a short assessment in plain language and a clear recommendation: all fine, recheck after some time, or investigate further.',
            'If a finding needs treatment, we discuss it with you and are happy to keep supporting you, for example in our private consultation.',
          ],
        },
      },
      {
        id: 'nuechtern',
        heading: { de: 'Nüchtern? Für die meisten Werte nicht', en: 'Fasting? Not for most values' },
        body: {
          de: [
            'Für die meisten Werte müssen Sie nicht nüchtern sein, zum Beispiel für Blutbild, Eisenspeicher, Vitamin D, Schilddrüsenwert und Langzeitzucker. Deshalb können Sie die Blutabnahme über Ihren Link auch auf den Abend oder den Samstag legen. Der Nüchternzucker braucht mindestens acht Stunden ohne Essen, Wasser ist erlaubt; dafür wählen Sie einen Termin am Morgen. Ob einer Ihrer Werte das braucht, sagen wir Ihnen im Telefonat.',
            biotinHinweis.de,
          ],
          en: [
            'For most values you do not need to fast, for example for blood count, iron stores, vitamin D, thyroid value and long-term blood sugar. That is why you can also book the blood sample via your link for an evening or a Saturday. Fasting blood sugar needs at least eight hours without food, water is allowed; for that you choose a morning appointment. We tell you during the phone call whether one of your values needs it.',
            biotinHinweis.en,
          ],
        },
        links: [{ label: { de: 'Nüchtern zur Blutabnahme? Alle Antworten', en: 'Fasting before a blood test? All answers' }, path: '/ratgeber/blutabnahme-nuechtern' }],
      },
    ],
    sourceIds: ['igelVitaminD', 'igelVitaminB12', 'easLpa2022', 'awmfMuedigkeit', 'goae'],
    lastReviewed: new Date('2026-11-20'),
    related: [
      { label: { de: 'Blut-Check-up', en: 'Blood check-up' }, path: '/praevention/blut-check-up' },
      { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
      { label: { de: 'Blut abnehmen lassen: Ablauf und Kosten', en: 'Having blood taken: how it works and costs' }, path: '/ratgeber/blut-abnehmen-lassen' },
      { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
      { label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
      { label: { de: 'Kosten & Abrechnung', en: 'Fees & billing' }, path: '/kosten' },
    ],
    faq: [
      {
        q: { de: 'Brauche ich eine Überweisung für die Blutentnahme?', en: 'Do I need a referral to have blood taken?' },
        a: {
          de: 'Nein. Sie buchen direkt, online oder am Telefon: den Laborwerte-Check, bei dem wir Sie zuerst anrufen, oder den Blut-Check-up, bei dem Sie gleich zur Blutabnahme kommen.',
          en: 'No. You book directly, online or by phone: the blood test check, where we call you first, or the blood check-up, where you come straight to the blood sample.',
        },
      },
      {
        q: { de: 'Kann ich auch als gesetzlich Versicherte oder Versicherter kommen?', en: 'Can I come with statutory health insurance?' },
        a: {
          de: 'Ja. Sie kommen dann als Selbstzahlerin oder Selbstzahler und erhalten eine Rechnung nach der Gebührenordnung für Ärzte (GOÄ).',
          en: 'Yes. You then come as a self-paying patient and receive an invoice under the German fee schedule for doctors (GOÄ).',
        },
      },
      {
        q: { de: 'Was kostet die Blutabnahme mit Blutwerten?', en: 'What does a blood test cost?' },
        a: {
          de: 'Das hängt davon ab, welche Werte Sie bestimmen lassen. Die voraussichtlichen Kosten nennen wir Ihnen vor der Blutabnahme schriftlich; die Beträge finden Sie im Abschnitt „Kosten“.',
          en: 'That depends on which values you have measured. We tell you the expected costs in writing before any blood is taken; the amounts are in the “Costs” section.',
        },
      },
      {
        q: { de: 'Kann ich die Werte selbst auswählen?', en: 'Can I choose the tests myself?' },
        a: {
          de: 'Ja. Sie sagen uns, welche Werte Sie möchten oder welche Frage Sie haben, und wir beraten Sie dazu, bevor Blut abgenommen wird.',
          en: 'Yes. You tell us which values you want or what your question is, and we advise you before any blood is taken.',
        },
      },
      {
        q: { de: 'Muss ich nüchtern kommen?', en: 'Do I need to fast?' },
        a: {
          de: 'Für die meisten Werte nicht. Der Nüchternzucker braucht mindestens acht Stunden ohne Essen, Wasser ist erlaubt. Ob einer Ihrer Werte das braucht, sagen wir Ihnen im Telefonat; dann wählen Sie für die Blutabnahme einen Termin am Morgen.',
          en: 'Not for most values. Fasting blood sugar needs at least eight hours without food, water is allowed. We tell you during the phone call whether one of your values needs it; you then choose a morning appointment for the blood sample.',
        },
      },
      {
        q: { de: 'Kann ich abends oder am Samstag Blut abnehmen lassen?', en: 'Can I have blood taken in the evening or on Saturday?' },
        a: {
          de: 'Ja. Den Termin für die Blutabnahme wählen Sie über Ihren persönlichen Link selbst, je nach Woche auch am Abend oder am Samstag. Die Probe lagern wir gekühlt, bis das Labor sie abholt.',
          en: 'Yes. You choose the appointment for the blood sample yourself via your personal link, depending on the week also in the evening or on Saturday. We keep the sample refrigerated until the laboratory collects it.',
        },
      },
      {
        q: { de: 'Kann ich auch aus Düsseldorf, Monheim oder Hilden zur Blutentnahme kommen?', en: 'Can I come for a blood test from Düsseldorf, Monheim or Hilden?' },
        a: {
          de: 'Ja. Unsere Praxis liegt in Langenfeld-Richrath zwischen Düsseldorf und Köln, nah an der A59 und der A3, und ist mit der S6 gut erreichbar.',
          en: 'Yes. Our practice is in Langenfeld-Richrath between Düsseldorf and Cologne, close to the A59 and A3 motorways, and easy to reach with the S6.',
        },
      },
      {
        q: { de: 'Wie schnell sind die Ergebnisse da?', en: 'How quickly are the results available?' },
        a: {
          de: 'Das Blutbild liegt meist am selben oder am nächsten Werktag vor, einzelne andere Werte nach ein bis zwei Werktagen.',
          en: 'The blood count is usually available the same or the next working day, some other values after one to two working days.',
        },
      },
    ],
  },
};
