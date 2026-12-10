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
  kicker: { de: 'Langenfeld (Rheinland), zwischen Düsseldorf und Köln', en: 'Langenfeld (Rhineland), between Düsseldorf and Cologne' },
  titel: {
    de: 'Reisemedizin, Impfungen und Prävention in Langenfeld',
    en: 'Travel medicine, vaccinations and preventive care in Langenfeld',
  },
  /** Einleitung in zwei Absätzen (05.12.2026): erst Reise und Impfungen, dann Blut, Werte und Haare. */
  lead: [
    {
      de: 'Beratung und Impfung in einem Termin, ganz unkompliziert: Wir beraten Sie gern vor Ihrer Reise und impfen gleich mit. Die häufigsten Reiseimpfstoffe haben wir in der Regel vorrätig, und auch gegen Gelbfieber impfen wir.',
      en: 'Advice and vaccination in one appointment, without any fuss: we are happy to advise you before your trip and vaccinate straight away. We usually have the most common travel vaccines in stock, and we also vaccinate against yellow fever.',
    },
    {
      de: 'Blutabnahme ohne Überweisung, Ihre Werte verständlich erklärt, Haarausfall ärztlich abgeklärt. Einfach online buchen, auch abends und samstags, und direkt vorbeikommen.',
      en: 'Blood tests without a referral, your results explained clearly, hair loss assessed by a doctor. Simply book online, including evenings and Saturdays, and come straight in.',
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
      text: { de: 'Gesundheitscheck, Blutwerte, Ernährung und Haare', en: 'Health check-up, blood tests, nutrition and hair' },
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
        de: 'Vor der Reise beraten wir Sie persönlich zu Impfungen, Malaria und Ihrem Reiseziel. Sie erhalten einen schriftlichen Impf- und Reiseplan, auf Wunsch auch die Reiseapotheke mit Rezept und persönlichem Plan. Als staatlich zugelassene Gelbfieberimpfstelle impfen wir auch gegen Gelbfieber.',
        en: 'Before your trip we advise you personally on vaccinations, malaria and your destination. You receive a written vaccination and travel plan and, if you wish, a travel pharmacy with prescription and personal plan. As a state-approved yellow fever vaccination centre we also vaccinate against yellow fever.',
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
        de: 'Blut abnehmen und Werte bestimmen lassen, ohne Überweisung. Im Gesundheitscheck untersuchen wir Sie von Kopf bis Fuß. Jedes Ergebnis erklären wir Ihnen im Gespräch, und Sie erhalten es als schriftlichen Befundbericht.',
        en: 'Have blood taken and values measured, no referral needed. In the health check-up we examine you from head to toe. We explain every result to you in person, and you receive it as a written report.',
      },
      bild: {
        src: '/images/praevention/blutabnahme-1600.webp',
        width: 1600,
        height: 2000,
        alt: { de: 'Hände in Handschuhen mit einem Blutröhrchen', en: 'Gloved hands holding a blood sample tube' },
        position: '50% 38%',
      } as StartBild,
      links: [
        { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
        { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
        { label: { de: 'Ernährung, Gewicht und Stoffwechsel', en: 'Nutrition, weight and metabolism' }, path: '/praevention/gewicht-und-stoffwechsel' },
        { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      ],
    },
    {
      titel: { de: 'Haarsprechstunde', en: 'Hair consultation' },
      text: {
        de: 'Wenn das Haar dünner wird oder vermehrt ausfällt: Wir untersuchen Kopfhaut und Haare, bestimmen die wichtigen Blutwerte und geben Ihnen einen schriftlichen Behandlungsplan mit.',
        en: 'When hair gets thinner or falls out more: we examine scalp and hair, measure the relevant blood values and give you a written treatment plan.',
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
  betreuungTitel: { de: 'Was Sie bei uns erwarten können', en: 'What you can expect from us' },
  betreuungLead: {
    de: 'Bei uns geht es unkompliziert und persönlich zu: Wir haben Zeit für Sie, und Sie wissen, woran Sie sind.',
    en: 'With us things are simple and personal: we have time for you, and you know where you stand.',
  },
  betreuung: [
    {
      titel: { de: 'Zeit für das Gespräch', en: 'Time to talk' },
      text: {
        de: 'Jeder Termin hat eine feste Dauer, und die gehört Ihnen. Wir erklären, was wir empfehlen und warum, und beantworten Ihre Fragen in Ruhe.',
        en: 'Every appointment has a fixed length, and that time is yours. We explain what we recommend and why, and answer your questions without hurry.',
      },
    },
    {
      titel: { de: 'Alles Wichtige schriftlich', en: 'Everything important in writing' },
      text: {
        de: 'Impf- und Reiseplan, Befundbericht oder Behandlungsplan: Was wir besprechen, nehmen Sie schwarz auf weiß mit nach Hause.',
        en: 'Vaccination and travel plan, results report or treatment plan: what we discuss, you take home in black and white.',
      },
    },
    {
      titel: { de: 'Termine, die in den Alltag passen', en: 'Appointments that fit your day' },
      text: {
        de: 'Sie buchen online, wann es Ihnen passt, auch für den Abend oder den Samstag.',
        en: 'You book online whenever it suits you, including evenings and Saturdays.',
      },
    },
    {
      titel: { de: 'Rechnung zum Einreichen', en: 'An invoice you can submit' },
      text: {
        de: 'Viele gesetzliche Krankenkassen erstatten Reiseimpfungen ganz oder teilweise. Sie bekommen von uns eine Rechnung zum Einreichen. Wir rechnen privat nach der Gebührenordnung für Ärzte ab.',
        en: 'Many statutory health insurers reimburse travel vaccinations in full or in part. You receive an invoice from us to submit. We bill privately under the German fee schedule for doctors (GOÄ).',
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
    title: { de: 'Ihr Termin bei uns', en: 'Your appointment with us' },
    lead: {
      de: 'Buchen Sie online den Tag und die Uhrzeit, die Ihnen passen, und kommen Sie direkt vorbei. Wenn Sie unsicher sind, welcher Termin der richtige ist, rufen Sie uns an: Wir beraten Sie gern.',
      en: 'Book the day and time that suit you online and come straight in. If you are unsure which appointment is right, give us a call: we are happy to advise you.',
    },
  },
} as const;
