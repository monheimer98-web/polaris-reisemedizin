/**
 * Ablauf der reisemedizinischen Beratung — Vorbereitung, Sprechstunde,
 * Zeitplanung und Dokumentation. Modell = ClinicalPage (zitiert, identisch
 * DE/EN), da die Seite belegpflichtige Aussagen trifft (Zehn-Tage-Regel,
 * ICVP-Gültigkeit, Impfschemata).
 */
import type { ClinicalPage } from './types';

export const processPage: ClinicalPage = {
  meta: {
    title: {
      de: 'Ablauf der Beratung',
      en: 'How the consultation works',
    },
    description: {
      de: 'So läuft Ihre reisemedizinische Beratung ab: Vorbereitung, Sprechstunde, Impfung, Dokumentation und die richtige Zeitplanung vor der Reise. Dazu der Ablauf in der Prävention.',
      en: 'How your travel-medicine consultation works: preparation, the appointment, vaccination, documentation and the right timing before you travel. Plus how preventive care appointments work.',
    },
    eyebrow: {
      de: 'Reisemedizinische Beratung',
      en: 'Travel-medicine consultation',
    },
    lead: {
      de: 'Eine gute Reiseimpfberatung beginnt vor dem Termin und endet mit einem sauber dokumentierten Impfschutz. Hier erfahren Sie, wie Sie sich vorbereiten, was Sie in der Sprechstunde erwartet und warum der zeitliche Vorlauf entscheidend ist.',
      en: 'Good travel-vaccination advice starts before the appointment and ends with properly documented protection. Here you can see how to prepare, what to expect during the consultation and why allowing enough time matters.',
    },
  },
  sections: [
    {
      id: 'ueberblick',
      heading: { de: 'Was Sie erwartet', en: 'What to expect' },
      body: {
        de: [
          'Im Mittelpunkt steht Ihre konkrete Reise. Wir bewerten das gesundheitliche Risiko anhand aktueller, offizieller Quellen und besprechen sinnvolle und gegebenenfalls vorgeschriebene Impfungen. Häufig benötigte Impfstoffe haben wir vorrätig und impfen auf Wunsch direkt im Termin; für seltener benötigte erhalten Sie ein Privatrezept oder wir besorgen sie, und Sie kommen zum Impfen wieder. Den Abschluss bildet die ordnungsgemäße Dokumentation Ihres Impfschutzes.',
        ],
        en: [
          'Your specific trip is the focus. We assess the health risk using current official sources and discuss advisable and any legally required vaccinations. Commonly needed vaccines we keep in stock and can give directly in the appointment; for less common ones you receive a private prescription or we obtain them, and you return for the vaccination. Finally, we document your vaccination protection properly.',
        ],
      },
      list: {
        de: [
          'Individuelle Risikobewertung für Ihr Reiseziel',
          'Persönliche Impfempfehlung und Aufklärung',
          'Durchführung der Impfung, sofern angezeigt',
          'Dokumentation im Impfausweis bzw. internationalen Impfnachweis',
        ],
        en: [
          'Individual risk assessment for your destination',
          'Personal vaccination recommendation and consultation',
          'Administration of the vaccination where indicated',
          'Documentation in your vaccination certificate or international certificate',
        ],
      },
    },
    {
      id: 'vorbereitung',
      heading: { de: 'Vor dem Termin: gut vorbereitet', en: 'Before your appointment: well prepared' },
      body: {
        de: [
          'Je genauer wir Ihre Reise und Ihre gesundheitliche Situation kennen, desto präziser fällt die Empfehlung aus. Bringen Sie deshalb bitte Ihren Impfausweis mit – und, falls vorhanden, frühere internationale Impfnachweise.',
          'Hilfreich sind außerdem Angaben zu Reiseroute, Reisezeitraum, Unterkunft und geplanten Aktivitäten sowie zu bestehenden Erkrankungen, regelmäßigen Medikamenten, Allergien und einer möglichen Schwangerschaft.',
        ],
        en: [
          'The more precisely we know your trip and your state of health, the more accurate our recommendation. Please bring your vaccination certificate – and any earlier international certificates you may have.',
          'It also helps to have details of your route, travel dates, accommodation and planned activities, as well as any existing conditions, regular medication, allergies and a possible pregnancy.',
        ],
      },
      list: {
        de: [
          'Impfausweis und ggf. internationaler Impfnachweis',
          'Reiseziel(e), Route, Reisezeitraum und Aufenthaltsdauer',
          'Geplante Aktivitäten und Art der Unterkunft',
          'Vorerkrankungen, Medikamente, Allergien, mögliche Schwangerschaft',
          'Eine Karte zur Bezahlung – die Praxis rechnet bargeldlos ab',
        ],
        en: [
          'Vaccination certificate and any international certificate',
          'Destination(s), route, travel dates and length of stay',
          'Planned activities and type of accommodation',
          'Pre-existing conditions, medication, allergies, possible pregnancy',
          'A payment card – the practice is cashless',
        ],
      },
    },
    {
      id: 'sprechstunde',
      heading: { de: 'In der Sprechstunde', en: 'During the consultation' },
      body: {
        de: [
          'Wir gleichen Ihre Reisedaten mit den aktuellen Empfehlungen ab – etwa von RKI/STIKO, WHO und dem Auswärtigen Amt – und unterscheiden dabei klar zwischen medizinisch empfohlenen und zur Einreise rechtlich vorgeschriebenen Impfungen.',
          'Sie erhalten eine verständliche Aufklärung zu Nutzen, möglichen Nebenwirkungen und Gegenanzeigen sowie einen persönlichen, schriftlichen Impf- und Reiseplan. Diesen Plan bekommen Sie unabhängig davon, ob Sie sich anschließend impfen lassen.',
        ],
        en: [
          'We compare your travel details with current recommendations – for example from the RKI/STIKO, the WHO and the Federal Foreign Office – clearly distinguishing between medically recommended vaccinations and those legally required for entry.',
          'You receive clear information on the benefits, possible side effects and contraindications, as well as a personal written vaccination and travel plan. You receive this plan regardless of whether you decide to be vaccinated afterwards.',
        ],
      },
    },
    {
      id: 'termine',
      heading: { de: 'Beratung und Impfung – direkt oder in zwei Schritten', en: 'Consultation and vaccination – directly or in two steps' },
      body: {
        de: [
          'Am Anfang steht die ausführliche Beratung mit dem schriftlichen Impf- und Reiseplan. Sie bildet die Grundlage für alle weiteren Schritte.',
          'Häufig benötigte Reiseimpfstoffe sowie den FSME- und den Gelbfieber-Impfstoff halten wir vorrätig – dann impfen wir auf Wunsch direkt im Beratungstermin. Seltener benötigte Impfstoffe besprechen wir mit Ihnen, besorgen sie bzw. Sie erhalten ein Privatrezept für die Apotheke, und wir impfen beim nächsten Termin.',
        ],
        en: [
          'It all starts with the in-depth consultation and the written vaccination and travel plan. This forms the basis for every further step.',
          'We keep commonly needed travel vaccines as well as the TBE and yellow fever vaccines in stock – so we can vaccinate you directly in the consultation appointment if you wish. Less commonly needed vaccines are discussed with you; we obtain them or you receive a private prescription for the pharmacy, and we vaccinate at the next appointment.',
        ],
      },
      callout: {
        variant: 'info',
        title: { de: 'Wann ist ein zweiter Termin nötig?', en: 'When is a second appointment needed?' },
        text: {
          de: 'Wenn ein Impfstoff nicht vorrätig ist oder eine Impfung mehrere Dosen braucht. Holen Sie einen Impfstoff per Privatrezept in der Apotheke, transportieren Sie ihn bitte in einer Kühltasche direkt zu uns. Vorrätige Impfstoffe, FSME und Gelbfieber impfen wir direkt – hier genügt ein Termin.',
          en: 'When a vaccine is not in stock or a vaccination needs several doses. If you collect a vaccine at the pharmacy via private prescription, please bring it straight to us in a cool bag. Vaccines in stock, TBE and yellow fever we give directly – here a single appointment is enough.',
        },
      },
    },
    {
      id: 'timing',
      heading: { de: 'Zeitlich richtig planen', en: 'Plan with enough time' },
      body: {
        de: [
          'Reiseimpfungen brauchen Vorlauf. Manche Impfschemata bestehen aus mehreren Dosen über Wochen – etwa die FSME-Grundimmunisierung – und ein Impfschutz baut sich nicht sofort auf. Vereinbaren Sie Ihren Termin daher möglichst frühzeitig, idealerweise einige Wochen vor Abreise.',
          'Besonders wichtig ist die Zehn-Tage-Regel bei der Gelbfieberimpfung: Der internationale Impfnachweis (ICVP) wird erst ab dem zehnten Tag nach der Impfung gültig.',
        ],
        en: [
          'Travel vaccinations need lead time. Some schedules consist of several doses over weeks – for example the primary TBE immunisation – and protection does not build up immediately. So arrange your appointment as early as possible, ideally several weeks before departure.',
          'The ten-day rule for yellow fever vaccination is particularly important: the international certificate (ICVP) only becomes valid from the tenth day after vaccination.',
        ],
      },
      callout: {
        variant: 'important',
        title: { de: 'Mindestens zehn Tage vor Abreise', en: 'At least ten days before departure' },
        text: {
          de: 'Der Gelbfieber-Impfnachweis (ICVP) gilt erst ab dem 10. Tag nach der Impfung. Planen Sie den Termin entsprechend – bei mehrteiligen Impfschemata noch früher.',
          en: 'The yellow fever certificate (ICVP) is only valid from day 10 after vaccination. Plan your appointment accordingly – and even earlier for multi-dose schedules.',
        },
      },
    },
    {
      id: 'nachweis',
      heading: { de: 'Impfnachweis und Dokumentation', en: 'Certificate and documentation' },
      body: {
        de: [
          'Jede Impfung wird in Ihrem Impfausweis dokumentiert. Für Gelbfieber stellen wir zusätzlich den internationalen Impfnachweis (ICVP) aus, der bei der Einreise in bestimmte Länder verlangt wird. Seit der Änderung der Internationalen Gesundheitsvorschriften 2016 gilt dieser Nachweis lebenslang.',
          'Bewahren Sie Ihre Nachweise gut auf und bringen Sie sie zu Folgeterminen und weiteren Reisen wieder mit.',
        ],
        en: [
          'Every vaccination is recorded in your vaccination certificate. For yellow fever we additionally issue the international certificate (ICVP), which is required for entry to certain countries. Since the 2016 amendment to the International Health Regulations, this certificate is valid for life.',
          'Keep your certificates safe and bring them again to follow-up appointments and future trips.',
        ],
      },
    },
    {
      id: 'praevention',
      heading: {
        de: 'Ablauf bei Gesundheitscheck, Blutwerten und Haarsprechstunde',
        en: 'How it works for the health check-up, blood tests and hair consultation',
      },
      body: {
        de: [
          'In der Prävention gibt es zwei Termine. Im Ersttermin besprechen wir Ihre Fragen und legen fest, welche Werte sinnvoll sind; dann nehmen wir Blut ab. Wenn alle Werte vorliegen, meist nach wenigen Tagen bis einer Woche, erklären wir Ihre Ergebnisse, und Sie bekommen sie schriftlich.',
          'Zwei Angebote laufen etwas anders: Den Blut-Check-up, ein festes Paket Ihrer wichtigen Blutwerte, buchen Sie online und kommen morgens direkt zur Blutabnahme; etwa eine Woche später bekommen Sie Ihren schriftlichen Befundbericht. Der Laborwerte-Check beginnt mit einem kurzen Telefonat, danach buchen Sie die Blutabnahme und die Befundbesprechung über Ihren persönlichen Link.',
        ],
        en: [
          'Preventive care takes two appointments. At the first appointment we discuss your questions and decide which values make sense; then we take a blood sample. Once all results are in, usually after a few days to a week, we explain your results and give them to you in writing.',
          'Two services work a little differently: you book the blood check-up, a fixed panel of your important blood values, online and come straight to the blood sample in the morning; about a week later you receive your written report. The blood test check starts with a short phone call, after which you book the blood sample and the results discussion via your personal link.',
        ],
      },
    },
  ],
  sourceIds: ['whoPositionPaper', 'dtgReiseimpfungen', 'auswaertigesAmt'],
  lastReviewed: new Date('2026-06-16'),
  related: [
    { label: { de: 'Reisemedizinische Beratung', en: 'Travel-medicine consultation' }, path: '/leistungen/reiseberatung' },
    { label: { de: 'Vor der Zeit im Ausland', en: 'Before your time abroad' }, path: '/ausland' },
    { label: { de: 'Gelbfieberimpfung', en: 'Yellow fever vaccination' }, path: '/leistungen/gelbfieberimpfung' },
    { label: { de: 'Kosten & Abrechnung', en: 'Fees & billing' }, path: '/kosten' },
    { label: { de: 'Termin in der Prävention', en: 'Prevention appointment' }, path: '/praevention/termin' },
    { label: { de: 'Prävention im Überblick', en: 'Preventive care at a glance' }, path: '/praevention' },
  ],
};
