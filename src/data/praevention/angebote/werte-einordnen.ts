/**
 * Laborwerte-Check (DE/EN): die Seite für „Blutabnahme“ und „Blutwerte bestimmen
 * lassen“. Zwei Termine – Ersttermin (Nr. 1 + 250: welche Werte, Blutabnahme),
 * eingehende Befundbesprechung mit schriftlichem Befundbericht (Nr. 3 + 75, im
 * Befundtermin in der Praxis). Seit 05.12.2026 nennt die Überschrift, wonach Menschen suchen
 * („Blutabnahme“, „Blutentnahme“, „Blutwerte“); die Seite läuft über die ruhige
 * Seitenvorlage (LeistungLayout, Feld `ruhig`),
 * der Name „Laborwerte-Check“ bleibt als Name des Termins im Text. Texte sagen,
 * was wir tun (Nicki 04.12.2026: nichts kleinreden); die Werte wählt man frei, darum
 * „zzgl. Laborkosten je nach Auswahl, Betrag vorab auf Anfrage“ (Nicki 05.12.2026). Dateiname und Exportname bleiben, damit `../index.ts`
 * unverändert passt.
 */
import type { PreventionOffer } from '../types';
import { zweiTermine, zweiTermineWeg, caDe, caEn, zzglLaborDe, zzglLaborEn, euroDe, euroEn, erstgespraechPraevention, laborCaAus, laborwert } from '../preise';
import { biotinHinweis, erstattung, kostenVorab } from './zwei-termine';
import { laborprofileSichtbar } from '../../labor/schalter';
import { erstgespraechSichtbar, ERSTGESPRAECH_ART, erstgespraechKnopf } from '../erstgespraech';

export const werteEinordnen: PreventionOffer = {
  slug: 'laborwerte-check',
  bookingType: 'pv-e2',
  bookingLabel: { de: 'Termin zur Blutabnahme buchen', en: 'Book a blood test appointment' },
  // Mit Schalter: zweiter Weg für alle, die noch nicht wissen, welche Werte passen (Leitsitzung 07.12.2026).
  ...(erstgespraechSichtbar
    ? {
        secondaryBooking: {
          type: ERSTGESPRAECH_ART,
          label: { de: `Noch unsicher? Erstgespräch für ${caDe(erstgespraechPraevention)}`, en: `Not sure yet? First conversation for ${caEn(erstgespraechPraevention)}` },
        },
      }
    : {}),
  group: 'checks',
  stage: 1,
  // Anzeigename seit 12/2026 wie in Menü und Überschrift; der Termin in der Buchung heißt weiter „Laborwerte-Check“.
  shortName: { de: 'Blutabnahme & Blutwerte', en: 'Blood tests' },
  teaser: {
    de: 'Blut abnehmen und Blutwerte bestimmen lassen, ohne Überweisung: Wir besprechen vorher, welche Werte Ihre Frage beantworten, und erklären Ihnen jedes Ergebnis schriftlich und im Gespräch.',
    en: 'Have blood taken and blood values measured, no referral needed: we first discuss which values answer your question and then explain every result in writing and in person.',
  },
  facts: {
    forWhom: {
      de: 'Alle, die bestimmte Blutwerte auf Wunsch bestimmen lassen möchten, zum Beispiel Eisenspeicher, Vitamin D oder Blutfette – privat versichert oder als Selbstzahler.',
      en: 'Anyone who would like specific blood values measured on request, for example iron stores, vitamin D or blood lipids – privately insured or self-paying.',
    },
    appointments: {
      de: 'Ersttermin ca. 15 Min. in der Praxis mit Blutabnahme; Befundbesprechung ca. 15 Min., wenn alle Werte vorliegen.',
      en: 'First appointment approx. 15 min at the practice with blood sample; results discussion approx. 15 min once all values are available.',
    },
    fee: {
      de: `Nach GOÄ. Typisch für beide Termine zusammen: ${caDe(zweiTermineWeg.werte)}.`,
      en: `Under the GOÄ. Typically for both appointments together: ${caEn(zweiTermineWeg.werte)}.`,
    },
    lab: {
      de: `${zzglLaborDe()}; die voraussichtlichen Kosten erhalten Sie vor der Blutabnahme schriftlich, die Rechnung dafür kommt von uns oder vom Labor`,
      en: `${zzglLaborEn()}; you receive the expected costs in writing before any blood is taken, and the invoice comes from us or from the laboratory`,
    },
  },
  ruhig: {
    kicker: { de: 'Laborwerte-Check, ohne Überweisung', en: 'Blood test check, no referral needed' },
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
          de: 'Ersttermin mit Blutabnahme, etwa 15 Minuten. Befundbesprechung, etwa 15 Minuten, wenn alle Werte vorliegen.',
          en: 'First appointment with blood sample, about 15 minutes. Results discussion, about 15 minutes, once all values are in.',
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
          de: `${caDe(zweiTermineWeg.werte)} für beide Termine, ${zzglLaborDe()}. Abrechnung nach GOÄ.`,
          en: `${caEn(zweiTermineWeg.werte)} for both appointments, ${zzglLaborEn()}. Billed under the GOÄ.`,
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
      title: { de: 'Blutwerte, die Ihnen jemand erklärt', en: 'Blood values that someone explains to you' },
      lead: {
        de: 'Buchen Sie online den Ersttermin mit Blutabnahme, auch für den Abend oder den Samstag. Wenn Sie vorher eine Frage haben, rufen Sie uns an.',
        en: 'Book the first appointment with blood sample online, also for the evening or Saturday. If you have a question beforehand, give us a call.',
      },
    },
  },
  kurzAblauf: [
    {
      de: 'Online den Ersttermin buchen, auch abends oder samstags. Eine Überweisung brauchen Sie nicht.',
      en: 'Book the first appointment online, also in the evening or on Saturday. You do not need a referral.',
    },
    {
      de: 'Etwa 15 Minuten: Wir wählen mit Ihnen die Werte aus, nennen die Kosten und nehmen gleich Blut ab.',
      en: 'About 15 minutes: we choose the values with you, tell you the costs and take the blood sample straight away.',
    },
    {
      de: 'Sobald alle Werte da sind, erklären wir sie Ihnen. Den Befundbericht bekommen Sie schriftlich.',
      en: 'Once all values are in, we explain them to you. You receive the written report.',
    },
  ],
  wasBuchen: {
    titel: { de: 'Was buche ich?', en: 'What should I book?' },
    wege: [
      {
        titel: { de: 'Sie wissen, welchen Wert Sie möchten', en: 'You know which value you want' },
        text: {
          de: `Zum Beispiel Vitamin D, den Eisenspeicher oder den Schilddrüsenwert: Buchen Sie den Laborwerte-Check. Im Ersttermin bestätigen wir kurz Ihre Auswahl, nennen Ihnen die Kosten und nehmen gleich Blut ab. Beispiel Vitamin D: ärztliches Honorar ${caDe(zweiTermineWeg.werte)} für beide Termine, ${zzglLaborDe(laborCaAus(laborwert.vitaminD))}.`,
          en: `For example vitamin D, iron stores or the thyroid value: book the blood test check. At the first appointment we briefly confirm your selection, tell you the costs and take the blood sample straight away. Example vitamin D: medical fee ${caEn(zweiTermineWeg.werte)} for both appointments, ${zzglLaborEn(laborCaAus(laborwert.vitaminD))}.`,
        },
        knopf: { art: 'pv-e2', label: { de: 'Laborwerte-Check buchen', en: 'Book the blood test check' } },
      },
      erstgespraechSichtbar
        ? {
            titel: { de: 'Sie wissen noch nicht, welche Werte sinnvoll sind', en: 'You do not know yet which values make sense' },
            text: {
              de: `Dann beginnen Sie mit dem Erstgespräch: 15 Minuten, nur Gespräch, ${caDe(erstgespraechPraevention)}. Wir hören zu, besprechen, welche Blutwerte oder welche Untersuchung zu Ihnen passen, und sagen Ihnen vorher, was es kostet. Danach entscheiden Sie in Ruhe.`,
              en: `Then start with the first conversation: 15 minutes, conversation only, ${caEn(erstgespraechPraevention)}. We listen, discuss which blood values or which examination suit you and tell you the cost beforehand. Then you decide at your own pace.`,
            },
            knopf: { art: ERSTGESPRAECH_ART, label: erstgespraechKnopf },
          }
        : {
            titel: { de: 'Sie wissen noch nicht, welche Werte sinnvoll sind', en: 'You do not know yet which values make sense' },
            text: {
              de: 'Das geht den meisten so. Buchen Sie ebenfalls den Laborwerte-Check: Im Ersttermin hören wir zu, wählen mit Ihnen die Werte aus, die Ihre Frage beantworten, und sagen Ihnen vorher, was sie kosten. Entscheiden Sie sich gegen eine Blutabnahme, zahlen Sie nur die Beratung.',
              en: 'Most people feel the same. Book the blood test check as well: at the first appointment we listen, choose with you the values that answer your question and tell you beforehand what they cost. If you decide against a blood sample, you only pay for the advice.',
            },
            knopf: { art: 'pv-e2', label: { de: 'Ersttermin buchen', en: 'Book the first appointment' } },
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
    themenKosten: true,
  },
  steps: [
    {
      title: { de: 'Ersttermin: Ihre Frage, Ihre Werte', en: 'First appointment: your question, your values' },
      text: {
        de: 'Etwa 15 Minuten in der Praxis. Sie sagen uns, was Sie wissen möchten. Wir besprechen, welche Werte dazu etwas aussagen und was sie kosten.',
        en: 'About 15 minutes at the practice. You tell us what you would like to know. We discuss which values are informative and what they cost.',
      },
    },
    {
      title: { de: 'Blutabnahme im selben Termin', en: 'Blood sample in the same appointment' },
      text: {
        de: 'Direkt im Anschluss nehmen wir Blut ab, auch bei Terminen am Abend oder am Samstag. Wir bereiten Ihre Probe in der Praxis auf und lagern sie gekühlt, bis das Labor sie abholt.',
        en: 'We take the blood sample straight afterwards, also for appointments in the evening or on Saturday. We prepare your sample at the practice and keep it refrigerated until the laboratory collects it.',
      },
    },
    {
      title: { de: 'Befundbesprechung mit schriftlichem Befundbericht', en: 'Results discussion with written report' },
      text: {
        de: 'Sobald alle Werte vorliegen, besprechen wir sie in etwa 15 Minuten. Zu jedem Wert halten wir fest, was er bedeutet und ob etwas zu tun ist. Den Befundbericht erhalten Sie schriftlich.',
        en: 'Once all values are available, we discuss them in about 15 minutes. For each value we note what it means and whether anything needs to be done. You receive the report in writing.',
      },
    },
  ],
  costs: {
    de: [
      `Wir sind eine Privatpraxis und rechnen nach der Gebührenordnung für Ärzte (GOÄ) zum Regelsatz ab. Der Ersttermin mit Beratung und Blutabnahme kostet ${euroDe(zweiTermine.werteErst)}, die eingehende Befundbesprechung mit schriftlichem Befundbericht ${euroDe(zweiTermine.befund)}, zusammen ${caDe(zweiTermineWeg.werte)}.`,
      'Dazu kommen die Laborkosten, je nachdem, welche Werte Sie bestimmen lassen, zum Beispiel großes Blutbild, Eisenspeicher (Ferritin), Vitamin D, Vitamin B12, Leberwerte oder Blutfette, Langzeitzucker und Nierenwert.',
      'Sie zahlen nur, was stattfindet: Entscheiden Sie sich im Ersttermin gegen eine Blutabnahme, berechnen wir nur die Beratung.',
      kostenVorab.de,
      erstattung.de,
    ],
    en: [
      `We are a private practice and bill under the German fee schedule for doctors (GOÄ) at the standard rate. The first appointment with advice and blood sample costs ${euroEn(zweiTermine.werteErst)}, the detailed results discussion with written report ${euroEn(zweiTermine.befund)}, together ${caEn(zweiTermineWeg.werte)}.`,
      'Lab costs come on top, depending on which values you have measured, for example full blood count, iron stores (ferritin), vitamin D, vitamin B12, liver values or blood lipids, long-term blood sugar and kidney value.',
      'You only pay for what takes place: if you decide against a blood sample at the first appointment, we only charge for the advice.',
      kostenVorab.en,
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
      lead: {
        de: 'Sie möchten Blut abnehmen und Werte bestimmen lassen, etwa Blutbild, Eisenspeicher, Vitamin D oder Schilddrüse? Bei uns geht das ohne Überweisung. Wir besprechen vorher, welche Werte Ihre Frage beantworten, nehmen im selben Termin Blut ab und erklären Ihnen jedes Ergebnis, im Gespräch und schriftlich.',
        en: 'Would you like to have blood taken and values measured, such as blood count, iron stores, vitamin D or thyroid? With us you do not need a referral. We first discuss which values answer your question, take the blood sample in the same appointment and explain every result to you, in person and in writing.',
      },
    },
    sections: [
      {
        id: 'ohne-ueberweisung',
        heading: { de: 'Blutentnahme ohne Überweisung', en: 'Having blood taken, no referral needed' },
        body: {
          de: [
            'Für eine Blutentnahme mit Blutuntersuchung brauchen Sie bei uns keine Überweisung und keinen besonderen Anlass. Sie buchen den Termin online oder am Telefon, auch für den Abend oder den Samstag, und kommen als Selbstzahlerin, Selbstzahler oder privat versichert. Gesetzlich Versicherte sind genauso willkommen.',
            'Vor der Blutabnahme sprechen wir ärztlich mit Ihnen: Was möchten Sie wissen, welche Werte beantworten das, und was kostet es? Und nach der Untersuchung bleiben Sie mit den Zahlen nicht allein. Wir erklären jeden Wert und sagen Ihnen, ob etwas zu tun ist.',
          ],
          en: [
            'For blood tests with us you need neither a referral nor a particular reason. You book the appointment online or by phone, also for the evening or Saturday, and come as a self-paying or privately insured patient. People with statutory insurance are just as welcome.',
            'Before the blood sample a doctor talks with you: what would you like to know, which values answer that, and what does it cost? And after the test you are not left alone with the numbers. We explain every value and tell you whether anything needs to be done.',
          ],
        },
        links: [{ label: { de: 'Blut abnehmen lassen: Wo, Kosten, nüchtern?', en: 'Having blood taken: where, costs, fasting?' }, path: '/ratgeber/blut-abnehmen-lassen' }],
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
        id: 'beratung',
        heading: { de: 'Welche Werte zu Ihrer Frage passen', en: 'Which values fit your question' },
        body: {
          de: [
            'Die meisten Menschen kommen mit einer Frage, nicht mit einer Liste: Warum bin ich ständig müde? Arbeitet meine Schilddrüse richtig? Wie steht es um mein Herz? Im Ersttermin wählen wir mit Ihnen die Werte aus, die diese Frage beantworten. So bezahlen Sie nur, was Ihnen etwas sagt, und Sie erfahren vorher schriftlich, was es kostet.',
            'Wenn Sie schon wissen, welche Werte Sie möchten, bestimmen wir genau diese. Haben Sie Befunde aus einem anderen Labor, bringen Sie sie bitte zum Termin mit, ausgedruckt oder auf dem Handy. Dann sehen wir gemeinsam, was neu bestimmt werden sollte.',
          ],
          en: [
            'Most people come with a question, not a list: why am I always tired? Is my thyroid working properly? How is my heart doing? At the first appointment we choose with you the values that answer this question. That way you only pay for what tells you something, and you learn in writing beforehand what it costs.',
            'If you already know which values you want, we measure exactly those. If you have results from another laboratory, please bring them to the appointment, printed or on your phone. Then we look together at what should be measured anew.',
          ],
        },
      },
      {
        id: 'befund',
        heading: { de: 'Ihr schriftlicher Befund', en: 'Your written report' },
        body: {
          de: [
            'Sobald alle Werte da sind, besprechen wir sie mit Ihnen, in etwa 15 Minuten. Zu jedem Wert erhalten Sie eine kurze Einordnung in verständlichen Worten und eine klare Empfehlung: alles in Ordnung, in einiger Zeit kontrollieren oder weiter abklären.',
            'Braucht ein Befund eine Behandlung, besprechen wir die nächsten Schritte. Mit Ihrem Einverständnis schreiben wir auch Ihrer Hausarztpraxis.',
          ],
          en: [
            'Once all values are in, we discuss them with you in about 15 minutes. For each value you receive a short assessment in plain language and a clear recommendation: all fine, recheck after some time, or investigate further.',
            'If a finding needs treatment, we discuss the next steps. With your consent we also write to your GP.',
          ],
        },
      },
      {
        id: 'nuechtern',
        heading: { de: 'Nüchtern oder nicht? So bereiten Sie sich vor', en: 'Fasting or not? How to prepare' },
        body: {
          de: [
            'Für die meisten Werte müssen Sie nicht nüchtern sein, zum Beispiel für Blutbild, Eisenspeicher, Vitamin D, Schilddrüsenwert und Langzeitzucker. Deshalb können Sie auch am Abend oder am Samstag zur Blutabnahme kommen. Der Nüchternzucker braucht mindestens acht Stunden ohne Essen, Wasser ist erlaubt; dafür vereinbaren wir einen eigenen kurzen Termin.',
            biotinHinweis.de,
          ],
          en: [
            'For most values you do not need to fast, for example for blood count, iron stores, vitamin D, thyroid value and long-term blood sugar. That is why you can also come for the blood sample in the evening or on Saturday. Fasting blood sugar needs at least eight hours without food, water is allowed; for that we arrange a separate short appointment.',
            biotinHinweis.en,
          ],
        },
        links: [{ label: { de: 'Nüchtern zur Blutabnahme? Alle Antworten', en: 'Fasting before a blood test? All answers' }, path: '/ratgeber/blutabnahme-nuechtern' }],
      },
      {
        id: 'oder-gesundheitscheck',
        heading: { de: 'Einzelne Werte oder gleich der Gesundheitscheck?', en: 'Single values or the full health check-up?' },
        body: {
          de: [
            'Der Laborwerte-Check ist richtig, wenn Sie einzelne Werte oder die Antwort auf eine bestimmte Frage möchten. Wenn Sie wissen wollen, wo Sie insgesamt stehen, passt der Gesundheitscheck: mit Untersuchung von Kopf bis Fuß, Einschätzung des Herz-Kreislauf-Risikos und schriftlichem Befundbericht. Im Ersttermin können Sie sich noch entscheiden.',
          ],
          en: [
            'The blood test check is right if you want single values or the answer to a specific question. If you want to know where you stand overall, the health check-up fits: with a head-to-toe examination, an assessment of your cardiovascular risk and a written report. You can still decide at the first appointment.',
          ],
        },
        links: [{ label: { de: 'Zum Gesundheitscheck', en: 'About the health check-up' }, path: '/praevention/gesundheitscheck' }],
      },
    ],
    sourceIds: ['igelVitaminD', 'igelVitaminB12', 'easLpa2022', 'awmfMuedigkeit', 'goae'],
    lastReviewed: new Date('2026-11-20'),
    related: [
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
          de: 'Nein. Sie buchen den Ersttermin direkt, online oder am Telefon.',
          en: 'No. You book the first appointment directly, online or by phone.',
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
          de: `Das ärztliche Honorar für den Ersttermin mit Blutabnahme und die Befundbesprechung mit schriftlichem Befundbericht beträgt zusammen ${caDe(zweiTermineWeg.werte)}, ${zzglLaborDe()}. Die voraussichtlichen Kosten erhalten Sie vor der Blutabnahme schriftlich.`,
          en: `The medical fee for the first appointment with blood sample and the results discussion with written report is ${caEn(zweiTermineWeg.werte)} together, ${zzglLaborEn()}. You receive the expected costs in writing before any blood is taken.`,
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
          de: 'Für die meisten Werte nicht. Der Nüchternzucker braucht mindestens acht Stunden ohne Essen, Wasser ist erlaubt. Dafür vereinbaren wir einen eigenen kurzen Termin zur Blutabnahme.',
          en: 'Not for most values. Fasting blood sugar needs at least eight hours without food, water is allowed. For that we arrange a separate short appointment for the blood sample.',
        },
      },
      {
        q: { de: 'Kann ich abends oder am Samstag Blut abnehmen lassen?', en: 'Can I have blood taken in the evening or on Saturday?' },
        a: {
          de: 'Ja. Wir nehmen auch bei Terminen am Abend und am Samstag Blut ab und lagern die Probe gekühlt, bis das Labor sie abholt.',
          en: 'Yes. We also take blood at appointments in the evening and on Saturday and keep the sample refrigerated until the laboratory collects it.',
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
