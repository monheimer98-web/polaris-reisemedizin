/**
 * Texte der Startseite in der ruhigen Seitenvorlage (12/2026), Deutsch und Englisch.
 * Die Startseite zeigt die Praxis als das, was sie ist: eine Privatpraxis, die sich
 * Zeit nimmt. Drei Schwerpunkte mit echten Fotos, dann, was Patientinnen und
 * Patienten erwarten können, wer behandelt, Ratgeber, Anfahrt. Keine Preise
 * (die stehen auf den Leistungsseiten und unter /kosten), keine Pilgerreisen.
 * Bildnachweise: public/images/CREDITS.md.
 */
import type { Localized } from './types';

export interface StartBild {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  position?: string;
}

export const start = {
  kicker: { de: 'Langenfeld-Richrath, zwischen Düsseldorf und Köln', en: 'Langenfeld-Richrath, between Düsseldorf and Cologne' },
  titel: {
    de: 'Reisemedizin, Impfungen und Prävention in Langenfeld',
    en: 'Travel medicine, vaccinations and preventive care in Langenfeld',
  },
  /** Einleitung in zwei Absätzen (05.12.2026, Lektorat 10.12.2026): erst Reise und Impfungen, dann Blut, Werte und Haare. */
  lead: [
    {
      de: 'Vor Ihrer Reise beraten wir Sie und impfen im selben Termin. Die gängigen Reiseimpfstoffe haben wir in der Regel vorrätig. Und gegen Gelbfieber impfen wir als staatlich zugelassene Impfstelle.',
      en: 'Before your trip we advise you and vaccinate you in the same appointment. We usually have the common travel vaccines in stock. And as a state-approved centre, we vaccinate against yellow fever too.',
    },
    {
      de: 'Blutwerte bestimmen wir ohne Überweisung und erklären Ihnen jedes Ergebnis. Im Blut-Check-up testen wir Ihre wichtigen Blutwerte als festes Paket. Für Haarausfall haben wir eine eigene Sprechstunde. Ihren Termin buchen Sie online, auch für den Abend oder den Samstag.',
      en: 'We test your blood without a referral and explain every result to you. In the blood check-up we test your important blood values as a fixed panel. For hair loss we have a dedicated consultation. You book online, including evening and Saturday appointments.',
    },
  ],
  /**
   * Wahl zwischen den beiden Bereichen direkt im Kopf (05.12.2026, Wunsch Nicki):
   * Reisepraxis in Petrol, Prävention salbeigrün hinterlegt.
   */
  bereiche: [
    {
      welt: 'reise',
      titel: { de: 'Reisepraxis', en: 'Travel clinic' },
      text: { de: 'Reiseberatung, Reiseimpfungen und Gelbfieber', en: 'Travel advice, travel vaccinations and yellow fever' },
      path: '/leistungen',
    },
    {
      welt: 'praevention',
      titel: { de: 'Prävention', en: 'Prevention' },
      text: { de: 'Blut-Check-up, Gesundheitscheck, Blutwerte, Ernährung und Haare', en: 'Blood check-up, health check-up, blood tests, nutrition and hair' },
      path: '/praevention',
    },
  ],
  knopf: { de: 'Termin online buchen', en: 'Book an appointment online' },
  zweitlink: { de: 'Alle Leistungen ansehen', en: 'See all services' },
  bild: {
    src: '/images/start/bergblick-1600.webp',
    width: 1600,
    height: 1200,
    alt: { de: 'Blick von einem Bergrücken über Nebel auf ferne Berge im Morgenlicht', en: 'View from a ridge across mist to distant mountains in morning light' },
    position: '50% 78%',
  } as StartBild,
  eckdaten: [
    { label: { de: 'Adresse', en: 'Address' }, wert: { de: 'Leipziger Weg 5, 40764 Langenfeld, 1. Etage', en: 'Leipziger Weg 5, 40764 Langenfeld, first floor' } },
    { label: { de: 'Termine', en: 'Appointments' }, wert: { de: 'nach Vereinbarung, auch abends und samstags', en: 'by appointment, also evenings and Saturdays' } },
    { label: { de: 'Gelbfieber', en: 'Yellow fever' }, wert: { de: 'staatlich zugelassene Gelbfieberimpfstelle', en: 'state-approved yellow fever vaccination centre' } },
  ],
  schwerpunkteTitel: { de: 'Wofür Sie zu uns kommen', en: 'What you can come to us for' },
  schwerpunkte: [
    {
      titel: { de: 'Reisemedizin und Impfungen', en: 'Travel medicine and vaccinations' },
      text: {
        de: 'Wir gehen Ihre Reiseroute mit Ihnen durch und klären, welche Impfungen Sie brauchen und ob ein Malariaschutz nötig ist. Sie bekommen einen schriftlichen Impf- und Reiseplan. Auf Wunsch stellen wir mit Ihnen die Reiseapotheke zusammen und schreiben die Rezepte gleich mit. Die Gelbfieberimpfung bekommen Sie ebenfalls bei uns, denn wir sind staatlich zugelassene Gelbfieberimpfstelle.',
        en: 'We go through your route with you and work out which vaccinations you need and whether you need malaria protection. You receive a written vaccination and travel plan. If you wish, we put together your travel pharmacy with you and write the prescriptions at the same time. You can also have your yellow fever vaccination here, as we are a state-approved yellow fever vaccination centre.',
      },
      bild: {
        src: '/images/start/wanderweg-1600.webp',
        width: 1600,
        height: 1067,
        alt: { de: 'Wanderer mit Rucksack auf einem Weg durch ein weites Hochlandtal', en: 'Hiker with a backpack on a path through a wide highland valley' },
      } as StartBild,
      links: [
        { label: { de: 'Reisemedizinische Beratung', en: 'Travel health consultation' }, path: '/leistungen/reiseberatung' },
        { label: { de: 'Reiseimpfungen', en: 'Travel vaccinations' }, path: '/leistungen/reiseimpfungen' },
        { label: { de: 'Gelbfieberimpfung', en: 'Yellow fever vaccination' }, path: '/leistungen/gelbfieberimpfung' },
        { label: { de: 'Malaria-Vorsorge', en: 'Malaria prevention' }, path: '/leistungen/malaria' },
        { label: { de: 'FSME-Impfung', en: 'TBE vaccination' }, path: '/leistungen/fsme-impfung' },
        { label: { de: 'Impfungen fürs Ausland', en: 'Vaccinations for time abroad' }, path: '/ausland' },
        { label: { de: 'Reiseziele von A bis Z', en: 'Destinations from A to Z' }, path: '/reiseziele' },
      ],
    },
    {
      titel: { de: 'Blutabnahme und Prävention', en: 'Blood tests and preventive care' },
      text: {
        de: 'Mit dem Blut-Check-up buchen Sie Ihre wichtigen Blutwerte als festes Paket direkt online. Möchten Sie einzelne Werte, entscheiden Sie mit uns, welche wir bestimmen. Im Gesundheitscheck kommt eine Untersuchung von Kopf bis Fuß dazu. Jedes Ergebnis erklären wir Ihnen, und Sie bekommen einen schriftlichen Befundbericht.',
        en: 'With the blood check-up you book your important blood values as a fixed panel directly online. If you would like individual values, you decide with us which ones we measure. The health check-up adds a head-to-toe examination. We explain every result to you, and you receive a written results report.',
      },
      bild: {
        src: '/images/praevention/blutabnahme-1600.webp',
        width: 1600,
        height: 2000,
        alt: { de: 'Hände in Handschuhen mit einem Blutröhrchen', en: 'Gloved hands holding a blood sample tube' },
        position: '50% 38%',
      } as StartBild,
      links: [
        { label: { de: 'Blut-Check-up', en: 'Blood check-up' }, path: '/praevention/blut-check-up' },
        { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
        { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
        { label: { de: 'Ernährung, Gewicht und Stoffwechsel', en: 'Nutrition, weight and metabolism' }, path: '/praevention/gewicht-und-stoffwechsel' },
        { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      ],
    },
    {
      titel: { de: 'Haarsprechstunde', en: 'Hair consultation' },
      text: {
        de: 'Wird Ihr Haar dünner oder fallen mehr Haare aus als sonst, suchen wir die Ursache. Wir untersuchen Kopfhaut und Haare unter dem Mikroskop und bestimmen die Blutwerte, auf die es dabei ankommt. Sie gehen mit einem schriftlichen Behandlungsplan nach Hause.',
        en: 'If your hair is getting thinner or you are losing more than usual, we look for the cause. We examine your scalp and hair under the microscope and test the blood values that matter here. You go home with a written treatment plan.',
      },
      bild: {
        src: '/images/praevention/haarbuerste-farn-1600.webp',
        width: 1600,
        height: 1000,
        alt: { de: 'Haarbürste aus Holz auf hellem Stein, daneben Farnzweige', en: 'Wooden hairbrush on pale stone next to fern fronds' },
        position: '70% 50%',
      } as StartBild,
      links: [
        { label: { de: 'Haarsprechstunde bei Haarausfall', en: 'Hair consultation for hair loss' }, path: '/praevention/haare' },
        { label: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' }, path: '/praevention/haare/prp' },
        { label: { de: 'Haarausfall: Was tun?', en: 'Hair loss: what to do?' }, path: '/ratgeber/haarausfall-was-tun' },
      ],
    },
  ],
  betreuungTitel: { de: 'Worauf Sie sich bei uns verlassen können', en: 'What you can rely on with us' },
  betreuungLead: {
    de: 'Wir nehmen uns Zeit für Ihre Fragen, und Sie wissen von Anfang an, woran Sie sind.',
    en: 'We take time for your questions, and you know where you stand from the start.',
  },
  betreuung: [
    {
      titel: { de: 'Zeit, die Ihnen gehört', en: 'Time that is yours' },
      text: {
        de: 'Jeder Termin hat eine feste Dauer. Wir erklären Ihnen, was wir empfehlen und warum, und beantworten Ihre Fragen ohne Eile.',
        en: 'Every appointment has a fixed length. We explain what we recommend and why, and answer your questions without rushing.',
      },
    },
    {
      titel: { de: 'Alles Wichtige schriftlich', en: 'Everything important in writing' },
      text: {
        de: 'Was wir besprechen, bekommen Sie schriftlich mit. Vor der Reise ist das Ihr Impf- und Reiseplan, nach der Blutabnahme Ihr Befundbericht.',
        en: 'What we discuss, you take home in writing. Before a trip that is your vaccination and travel plan, after a blood test your results report.',
      },
    },
    {
      titel: { de: 'Termine nach Feierabend und am Samstag', en: 'Appointments after work and on Saturdays' },
      text: {
        de: 'Sie buchen online und sehen gleich, welche Zeiten frei sind. Den Termin wählen Sie so, wie er in Ihren Tag passt.',
        en: 'You book online and see straight away which times are free. You choose the slot that fits your day.',
      },
    },
    {
      titel: { de: 'Eine Rechnung zum Einreichen', en: 'An invoice you can submit' },
      text: {
        de: 'Sie bekommen von uns eine Rechnung nach der Gebührenordnung für Ärzte. Private Versicherungen und Beihilfe erstatten je nach Tarif. Reiseimpfungen erstatten auch viele gesetzliche Krankenkassen ganz oder teilweise.',
        en: 'You receive an invoice from us under the German fee schedule for doctors (GOÄ). Private insurers and Beihilfe reimburse according to your policy. Many statutory health insurers also reimburse travel vaccinations in full or in part.',
      },
      link: { label: { de: 'Kosten und Erstattung', en: 'Fees and reimbursement' }, path: '/kosten' },
    },
  ],
  arztTitel: { de: 'Wer Sie behandelt', en: 'Who treats you' },
  arztZusatz: {
    de: 'Die Sprechstunden betreut unser ärztliches Team.',
    en: 'Consultations are provided by our medical team.',
  },
  arztLink: { de: 'Die Praxis kennenlernen', en: 'Get to know the practice' },
  ratgeberTitel: { de: 'Aus unserem Ratgeber', en: 'From our guides' },
  ratgeberLead: {
    de: 'Antworten auf die Fragen, die in der Sprechstunde am häufigsten gestellt werden.',
    en: 'Answers to the questions asked most often in our consultations.',
  },
  /** Reihenfolge der gezeigten Ratgeber (Slugs aus data/ratgeber). */
  ratgeberSlugs: ['blut-abnehmen-lassen', 'haarausfall-was-tun', 'wann-vor-der-reise-impfen', 'vitamin-d-test-beim-arzt', 'gelbfieberimpfung-kosten', 'blutwerte-erklaert'],
  ratgeberAlle: { de: 'Alle Ratgeber', en: 'All guides' },
  anfahrtTitel: { de: 'So finden Sie uns', en: 'How to find us' },
  anfahrt: {
    de: 'Die Praxis liegt in Langenfeld-Richrath, zwischen Düsseldorf und Köln, nah an den Anschlussstellen Langenfeld-Richrath (A59) und Solingen (A3). Mit der S6 fahren Sie bis Langenfeld (Rheinland), von dort mit den Buslinien 785 oder 790 nach Richrath.',
    en: 'The practice is in Langenfeld-Richrath, between Düsseldorf and Cologne, close to the Langenfeld-Richrath (A59) and Solingen (A3) motorway junctions. Take the S6 to Langenfeld (Rheinland), then bus 785 or 790 to Richrath.',
  },
  anfahrtLink: { de: 'Anfahrt, Parken und Kontakt', en: 'Directions, parking and contact' },
  abschluss: {
    title: { de: 'Ihr Termin, wann es Ihnen passt', en: 'Your appointment, when it suits you' },
    lead: {
      de: 'Wählen Sie online Tag und Uhrzeit, auch abends oder samstags. Wenn Sie nicht sicher sind, welcher Termin der richtige ist, rufen Sie uns an. Wir beraten Sie gern.',
      en: 'Choose your day and time online, including evenings and Saturdays. If you are not sure which appointment is right, give us a call. We are happy to advise you.',
    },
  },
} as const;
