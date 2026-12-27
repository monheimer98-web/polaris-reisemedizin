/**
 * Inhalte der FAQ-Seite (DE+EN).
 *
 * Selbsttragend wie die übrigen Marketing-Seiten: nur redaktionelle Texte,
 * keine belegpflichtigen Einzelaussagen (daher KEINE ClinicalPage). Die
 * Antworten bleiben bewusst sachlich und HWG-konform – keine Heilversprechen,
 * keine Preisangaben; wo eine individuelle Abwägung nötig ist, verweisen sie
 * auf das persönliche Beratungsgespräch. Die Fragen sind thematisch gruppiert
 * und werden als native `<details>`-Akkordeons gerendert (kein JS-Island).
 */
import type { Localized } from './types';
import { KEINE_FORMULARE } from './ausland/fach-texte';
import { NACHWEISE_IM_ANGEBOT } from './ausland/stand';
import { sprechstundeSichtbar } from './praevention/sprechstunde';
import { werteBesprechenSaetze, WERTE_BESPRECHEN_ID, WERTE_BESPRECHEN_PFAD } from './praevention/werte-besprechen';

/** Eine Frage mit (ggf. mehrabsätziger) Antwort. */
export interface FaqItem {
  q: Localized;
  a: Localized<string[]>;
  /** Optionaler Verweis auf die Seite mit den Einzelheiten. */
  link?: { label: Localized; path: string };
}

/** Thematische Gruppe mehrerer Fragen. */
export interface FaqGroup {
  title: Localized;
  items: FaqItem[];
}

export interface FaqPage {
  meta: {
    title: Localized;
    description: Localized;
    eyebrow: Localized;
    lead: Localized;
  };
  groups: FaqGroup[];
  /** Abschluss-Hinweis: persönliche Beratung statt pauschaler Antworten. */
  note: Localized;
}

export const faqPage: FaqPage = {
  meta: {
    title: {
      de: 'Häufige Fragen',
      en: 'Frequently asked questions',
    },
    description: {
      de: 'Antworten auf häufige Fragen rund um Terminbuchung, Ablauf, Gelbfieber- und FSME-Impfung, Blutabnahme, Gesundheitscheck und Kosten, auf Grundlage gesicherter Fachquellen.',
      en: 'Answers to common questions about booking, the consultation, yellow fever and TBE vaccination, blood tests, health check-ups and costs, based on trusted professional sources.',
    },
    eyebrow: {
      de: 'Fragen & Antworten',
      en: 'Questions & answers',
    },
    lead: {
      de: 'Hier finden Sie Antworten auf die häufigsten Fragen zu Terminen, Ablauf, unseren Impfungen und zur Prävention. Eine individuelle Beratung ersetzen sie nicht – dafür nehmen wir uns im persönlichen Gespräch Zeit.',
      en: 'Here you will find answers to the most common questions about appointments, the consultation, our vaccinations and preventive care. They do not replace individual advice – we take time for that in a personal conversation.',
    },
  },
  groups: [
    {
      title: {
        de: 'Termin & Ablauf',
        en: 'Appointments & consultation',
      },
      items: [
        {
          q: {
            de: 'Wie vereinbare ich einen Termin?',
            en: 'How do I make an appointment?',
          },
          a: {
            de: [
              'Am schnellsten buchen Sie online über unsere Terminseite – mit sofortiger Bestätigung per E-Mail. Sie erreichen uns aber auch telefonisch oder per E-Mail; die Kontaktdaten finden Sie auf der Kontaktseite und im Seitenfuß.',
            ],
            en: [
              'The quickest way is to book online on our appointments page – with instant confirmation by email. You can also reach us by phone or email; you will find the contact details on the contact page and in the footer.',
            ],
          },
        },
        {
          q: {
            de: 'Was sollte ich zum Termin mitbringen?',
            en: 'What should I bring to the appointment?',
          },
          a: {
            de: [
              'Bringen Sie bitte Ihren Impfpass mit – oder eine vorhandene Dokumentation früherer Impfungen. Hilfreich sind außerdem Ihre Reiseroute mit allen Ländern und Regionen, der Reisezeitraum sowie Angaben zu Vorerkrankungen und regelmäßig eingenommenen Medikamenten.',
            ],
            en: [
              'Please bring your vaccination certificate – or any documentation of previous vaccinations. It also helps to have your itinerary with all countries and regions, your travel dates and information on any pre-existing conditions and regular medication.',
            ],
          },
        },
        {
          q: {
            de: 'Wie lange vor der Reise sollte ich kommen?',
            en: 'How far in advance of my trip should I come?',
          },
          a: {
            de: [
              'So früh wie möglich – idealerweise einige Wochen vor der Abreise. Manche Impfungen werden über mehrere Dosen aufgebaut, und der Impfschutz braucht Zeit, um sich zu entwickeln.',
              'Für die Gelbfieberimpfung gilt: Der internationale Impfnachweis ist erst ab dem zehnten Tag nach der Impfung gültig. Planen Sie diese Frist bei Pflicht-Einreiseländern unbedingt ein.',
            ],
            en: [
              'As early as possible – ideally a few weeks before departure. Some vaccinations are built up over several doses, and protection needs time to develop.',
              'For the yellow fever vaccination: the international certificate is only valid from the tenth day after vaccination. Be sure to allow for this period when travelling to countries that require it on entry.',
            ],
          },
        },
        {
          q: {
            de: 'Brauche ich eine Überweisung?',
            en: 'Do I need a referral?',
          },
          a: {
            de: [
              'Nein. Als Privatpraxis können Sie einen Termin direkt mit uns vereinbaren – ganz ohne Überweisung.',
            ],
            en: [
              'No. As a private practice, you can arrange an appointment directly with us – no referral required.',
            ],
          },
        },
        {
          q: {
            de: 'Beraten Sie auch auf Englisch?',
            en: 'Do you also advise in English?',
          },
          a: {
            de: [
              'Ja. Beratung und Aufklärung bieten wir auf Deutsch und Englisch an. Diese Website steht Ihnen ebenfalls in beiden Sprachen zur Verfügung.',
            ],
            en: [
              'Yes. We offer advice and information in German and English. This website is also available in both languages.',
            ],
          },
        },
        {
          q: {
            de: 'Füllen Sie auch Formulare und Bescheinigungen fürs Ausland aus?',
            en: 'Do you also complete forms and certificates for abroad?',
          },
          a: {
            de: [
              NACHWEISE_IM_ANGEBOT
                ? 'Ja, soweit wir die Angaben prüfen können, auch auf Englisch. Untersuchungen, die ein Land zugelassenen Stellen vorbehält, führen wir nicht durch.'
                : `${KEINE_FORMULARE.de} Wir prüfen Ihren Impfpass und planen fehlende Impfungen. Untersuchungen, die ein Land zugelassenen Stellen vorbehält, führen wir nicht durch.`,
            ],
            en: [
              NACHWEISE_IM_ANGEBOT
                ? 'Yes, as far as we can verify the details, also in English. We do not carry out examinations that a country reserves for appointed doctors.'
                : `${KEINE_FORMULARE.en} We review your vaccination record and plan any missing vaccinations. We do not carry out examinations that a country reserves for appointed doctors.`,
            ],
          },
          link: NACHWEISE_IM_ANGEBOT
            ? { label: { de: 'Nachweise und Atteste', en: 'Certificates and forms' }, path: '/ausland/nachweise' }
            : { label: { de: 'Vor der Zeit im Ausland', en: 'Before your time abroad' }, path: '/ausland' },
        },
      ],
    },
    {
      title: {
        de: 'Gelbfieberimpfung',
        en: 'Yellow fever vaccination',
      },
      items: [
        {
          q: {
            de: 'Wer darf die Gelbfieberimpfung durchführen?',
            en: 'Who is allowed to administer the yellow fever vaccination?',
          },
          a: {
            de: [
              'Die Gelbfieberimpfung darf in Deutschland ausschließlich von staatlich zugelassenen Gelbfieberimpfstellen durchgeführt werden. Unsere Praxis besitzt diese Zulassung und stellt den international gültigen Impfnachweis aus.',
            ],
            en: [
              'In Germany, the yellow fever vaccination may only be administered by state-authorised yellow fever vaccination centres. Our practice holds this authorisation and issues the internationally valid certificate.',
            ],
          },
        },
        {
          q: {
            de: 'Wie lange ist der Gelbfieber-Impfschutz gültig?',
            en: 'How long is the yellow fever vaccination valid?',
          },
          a: {
            de: [
              'Der internationale Impfnachweis (ICVP) gilt nach den Internationalen Gesundheitsvorschriften (IHR) seit 2016 lebenslang. Medizinisch empfiehlt die STIKO vor einer erneuten oder fortgesetzten Reise in ein Gelbfiebergebiet einmalig eine Auffrischimpfung, wenn die Erstimpfung 10 Jahre oder länger zurückliegt; nach zwei Dosen sind keine weiteren nötig. Besondere Regeln gelten u. a. bei Erstimpfung vor dem 2. Geburtstag, in der Schwangerschaft oder bei Immunschwäche – wir prüfen das anhand Ihres Impfausweises.',
              'Der internationale Impfnachweis (ICVP) wird ab dem zehnten Tag nach der Impfung wirksam.',
            ],
            en: [
              'Under the International Health Regulations (IHR), the international certificate (ICVP) has been valid for life since 2016. Medically, the German Standing Committee on Vaccination (STIKO) recommends a single booster before renewed or continued travel to a yellow fever area if the first vaccination was 10 or more years ago; after two doses no further doses are needed. Special rules apply, among others, if the first dose was given before the age of two, during pregnancy or with a weakened immune system – we check this using your vaccination record.',
              'The international certificate (ICVP) becomes effective from the tenth day after vaccination.',
            ],
          },
        },
        {
          q: {
            de: 'Was ist der internationale Impfnachweis (ICVP)?',
            en: 'What is the international certificate (ICVP)?',
          },
          a: {
            de: [
              'Der ICVP („International Certificate of Vaccination or Prophylaxis") ist das international anerkannte Dokument, das eine Gelbfieberimpfung bescheinigt. Einige Länder verlangen ihn als Voraussetzung für die Einreise. Wir tragen die Impfung in Ihren Impfpass ein und stellen den Nachweis aus.',
            ],
            en: [
              'The ICVP ("International Certificate of Vaccination or Prophylaxis") is the internationally recognised document certifying a yellow fever vaccination. Some countries require it as a condition of entry. We record the vaccination in your vaccination certificate and issue the document.',
            ],
          },
        },
        {
          q: {
            de: 'Für wen ist die Gelbfieberimpfung nicht geeignet?',
            en: 'For whom is the yellow fever vaccination not suitable?',
          },
          a: {
            de: [
              'Ob die Gelbfieberimpfung für Sie geeignet ist, prüfen wir individuell. Nicht geimpft werden in der Regel Menschen mit Immunschwäche oder immunsuppressiver Therapie, mit Erkrankungen des Thymus, mit schwerer Allergie gegen Bestandteile des Impfstoffs, Säuglinge unter sechs Monaten sowie Stillende mit einem Kind unter sechs Monaten. In der Schwangerschaft und ab 60 Jahren wird nur bei unvermeidbarem Risiko geimpft.',
              'Bringen Sie relevante Vorbefunde mit, damit wir Nutzen und mögliche Risiken im Aufklärungsgespräch gemeinsam abwägen können.',
            ],
            en: [
              'Whether the yellow fever vaccination is suitable for you is something we assess individually. As a rule, it is not given to people with a weakened immune system or immunosuppressive therapy, thymus disorders, a severe allergy to vaccine components, infants under six months or breastfeeding mothers of a child under six months. During pregnancy and from age 60 it is given only where the risk is unavoidable.',
              'Please bring relevant medical records so that we can weigh the benefits and possible risks together during the consultation.',
            ],
          },
        },
      ],
    },
    {
      title: {
        de: 'FSME-Impfung',
        en: 'TBE (FSME) vaccination',
      },
      items: [
        {
          q: {
            de: 'Wann ist die FSME-Impfung sinnvoll?',
            en: 'When is the TBE vaccination advisable?',
          },
          a: {
            de: [
              'Die FSME-Impfung wird vor allem für Menschen empfohlen, die sich in ausgewiesenen Risikogebieten aufhalten und dort Zecken ausgesetzt sein können – etwa bei Aufenthalten in der Natur. Ob sie für Sie infrage kommt, hängt von Ihrem Reiseziel und Ihren Aktivitäten ab.',
            ],
            en: [
              'The TBE vaccination is recommended above all for people who spend time in designated risk areas where they may be exposed to ticks – for example during outdoor activities. Whether it is right for you depends on your destination and your activities.',
            ],
          },
        },
        {
          q: {
            de: 'Wie viele Impfungen sind für den FSME-Schutz nötig?',
            en: 'How many doses are needed for TBE protection?',
          },
          a: {
            de: [
              'Die Grundimmunisierung besteht aus drei Impfdosen in festgelegten Abständen. Anschließend sind regelmäßige Auffrischungen vorgesehen. Den genauen Impfplan stimmen wir auf Ihre Situation und Ihren Zeitrahmen ab.',
            ],
            en: [
              'Primary immunisation consists of three doses at defined intervals. Regular boosters are scheduled thereafter. We tailor the exact schedule to your situation and your timeframe.',
            ],
          },
        },
        {
          q: {
            de: 'Wo liegen die FSME-Risikogebiete?',
            en: 'Where are the TBE risk areas?',
          },
          a: {
            de: [
              'In Deutschland weist das Robert Koch-Institut die Risikogebiete jährlich aus; betroffen sind vor allem Teile Süd- und Mitteldeutschlands. Auch in Teilen Europas und Asiens kommt FSME vor. Einen Überblick und Verweise auf die maßgeblichen Live-Quellen finden Sie auf unserer Seite zu den Risikogebieten.',
            ],
            en: [
              'In Germany, the Robert Koch Institute designates the risk areas each year; these mainly affect parts of southern and central Germany. TBE also occurs in parts of Europe and Asia. You will find an overview and links to the authoritative live sources on our risk areas page.',
            ],
          },
        },
      ],
    },
    {
      title: {
        de: 'Kosten & Organisation',
        en: 'Costs & organisation',
      },
      items: [
        {
          q: {
            de: 'Werden die Kosten von der Krankenkasse übernommen?',
            en: 'Are the costs covered by health insurance?',
          },
          a: {
            de: [
              'Als Privatpraxis rechnen wir nach der Gebührenordnung für Ärzte (GOÄ) ab; Sie zahlen zunächst selbst. Manche gesetzliche Krankenkassen erstatten Reiseimpfungen freiwillig als Satzungsleistung – Umfang und Bedingungen sind je Kasse sehr unterschiedlich (oft nur Impfstoff und/oder Impfleistung, die Reiseberatung meist nicht; manche Kassen erstatten nur Impfungen aus Kassenpraxen). Bitte klären Sie die Erstattung vorab mit Ihrer Kasse. Sie erhalten von uns eine aufgeschlüsselte Rechnung zum Einreichen.',
              'Die für Sie anfallenden Kosten besprechen wir transparent vor der Impfung.',
            ],
            en: [
              'As a private practice we bill under the German medical fee schedule (GOÄ); you pay first yourself. Some statutory health insurers reimburse travel vaccinations voluntarily under their statutes – scope and conditions vary widely (often only the vaccine and/or the vaccination itself, rarely the consultation; some insurers only reimburse vaccinations given in statutory-insurance practices). Please check reimbursement with your insurer in advance. You will receive an itemised invoice from us to submit.',
              'We will explain the costs that apply to you transparently before the vaccination.',
            ],
          },
        },
        {
          q: {
            de: 'Kann ich mich auch ohne konkrete Reise beraten lassen?',
            en: 'Can I get advice even without a specific trip planned?',
          },
          a: {
            de: [
              'Ja. Eine reisemedizinische Beratung ist auch dann sinnvoll, wenn Sie eine Reise erst planen oder Ihren Impfstatus grundsätzlich überprüfen lassen möchten.',
            ],
            en: [
              'Yes. Travel-medicine advice can be worthwhile even if you are only planning a trip or simply want to have your vaccination status reviewed.',
            ],
          },
        },
      ],
    },
    {
      // 05.12.2026 (Gesamtabgleich): Fragen zur Prävention. Die Antworten stehen so schon auf den
      // Seiten der Prävention; Beträge bleiben wie in dieser Datei üblich draußen (Verweis auf die Beispielkosten).
      title: {
        de: 'Blutwerte, Gesundheitscheck und Haarsprechstunde',
        en: 'Blood tests, health check-up and hair consultation',
      },
      items: [
        // Privatärztliche Sprechstunde (Schalter PUBLIC_SPRECHSTUNDE); Beträge wie in dieser Datei üblich nicht im Text.
        ...(sprechstundeSichtbar
          ? [
              {
                q: { de: 'Kann ich auch mit einer allgemeinen Frage zu meiner Gesundheit kommen?', en: 'Can I also come with a general question about my health?' },
                a: {
                  de: [
                    'Ja. In der Privatärztlichen Sprechstunde nehmen wir uns etwa 15 Minuten nur für Ihre Fragen, ohne Überweisung, auch abends und samstags. Ist eine Untersuchung sinnvoll, sagen wir es vorher und untersuchen Sie gleich mit.',
                  ],
                  en: [
                    'Yes. In the private medical consultation we take about 15 minutes just for your questions, no referral needed, also in the evening and on Saturday. If an examination makes sense, we tell you first and examine you straight away.',
                  ],
                },
                link: { label: { de: 'Privatärztliche Sprechstunde', en: 'Private medical consultation' }, path: '/praevention/sprechstunde' },
              },
            ]
          : []),
        {
          q: {
            de: 'Kann ich ohne Überweisung Blut abnehmen lassen?',
            en: 'Can I have blood taken without a referral?',
          },
          a: {
            de: [
              'Ja, eine Überweisung brauchen Sie nicht. Mit dem Blut-Check-up buchen Sie direkt online eine Blutabnahme am Morgen: ein festes Paket Ihrer wichtigen Blutwerte, mit schriftlichem Befundbericht. Möchten Sie einzelne Werte, buchen Sie den Laborwerte-Check: Wir rufen Sie zuerst an und wählen die Werte mit Ihnen aus, die Blutabnahme buchen Sie danach über Ihren persönlichen Link.',
            ],
            en: [
              'Yes, you do not need a referral. With the blood check-up you book a blood sample in the morning directly online: a fixed panel of your important blood values, with a written report. If you would like individual values, book the blood test check: we call you first and choose the values with you, and you then book the blood sample via your personal link.',
            ],
          },
          link: { label: { de: 'Zum Blut-Check-up', en: 'About the blood check-up' }, path: '/praevention/blut-check-up' },
        },
        {
          q: {
            de: 'Wie schnell sind meine Blutwerte da, und wie erfahre ich sie?',
            en: 'How quickly are my blood results available, and how do I receive them?',
          },
          a: {
            de: [
              'Blutwerte brauchen einige Tage im Labor. Wenn alle Werte vorliegen, meist nach wenigen Tagen bis einer Woche, erklären wir Ihnen Ihre Ergebnisse im Befundtermin, und Sie bekommen sie schriftlich.',
            ],
            en: [
              'Blood tests take a few days at the laboratory. Once all results are in, usually after a few days to a week, we explain your results at the results appointment and give them to you in writing.',
            ],
          },
        },
        // 08.12.2026 (Nicki und Alex): Werte gemeinsam besprechen, Verweis auf den Beispielbericht.
        {
          q: {
            de: 'Erklären Sie mir meine Blutwerte?',
            en: 'Will you explain my blood results to me?',
          },
          a: {
            de: [
              'Ja. Wir schauen Ihre Werte in unserer Praxis in Langenfeld gemeinsam an und erklären, was sie bedeuten und worauf Sie selbst Einfluss nehmen können. Dazu erhalten Sie einen schriftlichen Befundbericht.',
            ],
            en: [
              'Yes. We go through your results together at our practice in Langenfeld and explain what they mean and what you can influence yourself. You also receive a written report.',
            ],
          },
          link: { label: werteBesprechenSaetze.verweis, path: `${WERTE_BESPRECHEN_PFAD}#${WERTE_BESPRECHEN_ID}` },
        },
        {
          q: {
            de: 'Muss ich zur Blutabnahme nüchtern kommen?',
            en: 'Do I need to fast before the blood sample?',
          },
          a: {
            de: [
              'Für die meisten Werte nicht. Braucht ein Wert Nüchternheit, etwa der Nüchternzucker, nehmen wir dieses Blut in einem eigenen kurzen Termin ab.',
            ],
            en: [
              'Not for most values. If a value requires fasting, for example fasting blood sugar, we take that sample at a separate short appointment.',
            ],
          },
        },
        {
          q: {
            de: 'Was gehört zum Gesundheitscheck?',
            en: 'What does the health check-up include?',
          },
          a: {
            de: [
              'Zwei Termine. Im ersten sprechen wir über Ihre Vorgeschichte, untersuchen Sie von Kopf bis Fuß, messen und nehmen Blut ab. Im zweiten besprechen wir die Ergebnisse, und Sie erhalten einen schriftlichen Befundbericht.',
            ],
            en: [
              'Two appointments. At the first we talk about your medical history, examine you from head to toe, take measurements and a blood sample. At the second we discuss the results, and you receive a written report.',
            ],
          },
          link: { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
        },
        {
          q: {
            de: 'Was passiert in der Haarsprechstunde?',
            en: 'What happens at the hair consultation?',
          },
          a: {
            de: [
              'Wir sprechen über Ihren Verlauf, untersuchen Kopfhaut, Haare und Nägel und nehmen Blut ab. Etwa eine Woche später besprechen wir den Befund, und Sie erhalten einen schriftlichen Behandlungsplan.',
            ],
            en: [
              'We talk about how your hair loss has developed, examine scalp, hair and nails and take a blood sample. About a week later we discuss the findings, and you receive a written treatment plan.',
            ],
          },
          link: { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
        },
        {
          q: {
            de: 'Was kosten Blutwerte, Gesundheitscheck und Haarsprechstunde?',
            en: 'What do blood tests, the health check-up and the hair consultation cost?',
          },
          a: {
            de: [
              'Wir rechnen nach der Gebührenordnung für Ärzte (GOÄ) ab, je Termin und nur für das, was stattfindet. Dazu kommen die Laborkosten, je nachdem, welche Werte wir gemeinsam auswählen. Die voraussichtlichen Kosten nennen wir Ihnen vor dem Termin schriftlich.',
              'Private Krankenversicherungen und Beihilfe erstatten je nach Tarif. Gesetzlich Versicherte zahlen bei uns selbst.',
            ],
            en: [
              'We bill under the German Medical Fee Schedule (GOÄ), per appointment and only for what takes place. Laboratory costs are added, depending on which values we choose together. We tell you the expected costs in writing before the appointment.',
              'Private health insurers and civil-service allowance schemes reimburse depending on the tariff. People with statutory insurance pay for themselves.',
            ],
          },
          link: { label: { de: 'Beispielkosten der Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' },
        },
      ],
    },
  ],
  note: {
    de: 'Ihre Frage ist nicht dabei? Sprechen Sie uns gern an – im persönlichen Gespräch gehen wir auf Ihre individuelle Situation ein.',
    en: 'Your question not covered here? Please get in touch – in a personal conversation we address your individual situation.',
  },
};
