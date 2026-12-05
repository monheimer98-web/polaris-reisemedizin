/**
 * Seiten für die Nachbarstädte: Reiseimpfung, Reiseberatung und Gelbfieberimpfung
 * für Menschen aus Monheim am Rhein, Leverkusen, Hilden, Solingen und Leichlingen.
 *
 * Leitsitzung, 05.12.2026 (Nicki: „eigene Seiten für die Nachbarstädte … ein sehr
 * guter Hebel“): eine Seite je Stadt unter /leistungen/reiseimpfung-<stadt>.
 * Ehrlich beim Ort: Die Praxis liegt in Langenfeld-Richrath, Leipziger Weg 5;
 * Titel und Texte sagen „für Monheim“ oder „aus Monheim“, nie „in Monheim“.
 *
 * Jede Seite trägt eigenen Inhalt: Anfahrt mit dem Auto (Strecke und Minuten aus
 * einer Routenberechnung mit OpenStreetMap-Daten, ohne Verkehr, aufgerundet), mit
 * Bus und Bahn (Linien und Haltestellen aus der VRR-Fahrplanauskunft) und die Zahl
 * der Gelbfieber-Impfstellen der Stadt laut amtlicher Liste des MAGS (Stand
 * September 2026). Quellen in `staedte-quellen.ts`, Abruf 05.12.2026.
 *
 * Parken: Es gibt keine geprüfte Angabe (`site.anfahrt.parken` ist leer). Sobald
 * die Praxis sie dort einträgt, erscheint sie auf allen Stadtseiten.
 *
 * Preise kommen nur aus `termin.ts` (Terminarten), nichts wird neu gerechnet.
 */
import type { Localized, RelatedLink } from './types';
import { bookingPage } from './termin';

export const STADT_PFAD = '/leistungen';

export interface Stadt {
  /** Pfadsegment unter /leistungen/ (DE und EN gleich). */
  slug: string;
  /** Name, wie er im Titel steht. */
  name: string;
  /** Langform für den Lesetext, z. B. „Monheim am Rhein“. */
  langName: string;
  description: Localized;
  lead: Localized;
  /** Einstieg: wo die Praxis liegt, von der Stadt aus gesehen. */
  einstieg: Localized<string[]>;
  auto: {
    /** Ausgangspunkt der Berechnung. */
    von: Localized;
    km: string;
    /** Aufgerundete Minuten ohne Verkehr. */
    minuten: number;
    strecke: Localized;
    /** Optional ein zweiter Ausgangspunkt (z. B. Ortsteil näher an Langenfeld). */
    zweiter?: Localized;
  };
  /** Bus und Bahn: Absätze mit Linien und Haltestellen. */
  oepnv: Localized<string[]>;
  /** Gelbfieber-Impfstellen der Stadt laut MAGS-Liste (Stand September 2026). */
  gelbfieberStellen: number;
  /** Ein Satz, warum der Weg sich gerade aus dieser Stadt lohnt. */
  lohnt: Localized;
  /** Kurze Antwort auf „Wie komme ich ohne Auto hin?“ für die Fragen. */
  ohneAuto: Localized;
  /** Foto im Kopf. */
  kopfbild: { src: string; width: number; height: number; alt: Localized; position?: string };
}

const pflaster = {
  src: '/images/leistungen/impfung-pflaster-1600.webp',
  width: 1600,
  height: 1067,
  alt: { de: 'Oberarm mit einem kleinen Pflaster nach der Impfung', en: 'Upper arm with a small plaster after a vaccination' },
  position: '72% 50%',
};
const terrassen = {
  src: '/images/leistungen/reisterrassen-1600.webp',
  width: 1600,
  height: 1067,
  alt: { de: 'Reisterrassen in grüner Hügellandschaft', en: 'Rice terraces in green hills' },
  position: '50% 50%',
};

export const staedte: Stadt[] = [
  {
    slug: 'reiseimpfung-monheim',
    name: 'Monheim',
    langName: 'Monheim am Rhein',
    description: {
      de: 'Reiseimpfung, Reiseberatung und Gelbfieberimpfung für Monheim am Rhein: Praxis in Langenfeld-Richrath, mit dem Auto rund 15 Minuten, mit Bus 790 oder 791. Auch abends und samstags.',
      en: 'Travel vaccinations, travel advice and yellow fever vaccination for Monheim am Rhein: practice in Langenfeld-Richrath, about 15 minutes by car, by bus 790 or 791. Evenings and Saturdays too.',
    },
    lead: {
      de: 'Unsere Praxis liegt im Nachbarort Langenfeld-Richrath, 7,6 Kilometer vom Monheimer Rathaus. Wir beraten vor der Reise, impfen meist im selben Termin und sind staatlich zugelassene Gelbfieberimpfstelle.',
      en: 'Our practice is in neighbouring Langenfeld-Richrath, 7.6 kilometres from Monheim town hall. We advise you before your trip, usually vaccinate in the same appointment and are a state-authorised yellow fever vaccination centre.',
    },
    einstieg: {
      de: [
        'Wer in Monheim am Rhein wohnt, erreicht uns über die Baumberger Chaussee in einer Viertelstunde. Die Praxis liegt am Leipziger Weg 5 in der 1. Etage in Langenfeld-Richrath.',
        'Zu uns kommen Reisende, die vor einer Fernreise wissen möchten, welche Impfungen sie brauchen, und die Impfung am liebsten gleich mitnehmen. Auch wer nur die Gelbfieberimpfung mit dem internationalen Impfausweis braucht, bucht dafür einen eigenen kurzen Termin.',
      ],
      en: [
        'If you live in Monheim am Rhein, you can reach us via Baumberger Chaussee in about a quarter of an hour. The practice is at Leipziger Weg 5 on the 1st floor in Langenfeld-Richrath.',
        'Travellers come to us who want to know which vaccinations they need before a long-haul trip and prefer to have them done straight away. If you only need the yellow fever vaccination with the international certificate, you book a separate short appointment for it.',
      ],
    },
    auto: {
      von: { de: 'vom Monheimer Rathaus', en: 'from Monheim town hall' },
      km: '7,6',
      minuten: 15,
      strecke: {
        de: 'Die Strecke führt über die Baumberger Chaussee und die Berghausener Straße nach Richrath, ganz ohne Autobahn.',
        en: 'The route runs via Baumberger Chaussee and Berghausener Straße to Richrath, without using the motorway.',
      },
    },
    oepnv: {
      de: [
        'Von der Haltestelle Monheim Mitte fahren die Busse 790 und 791 in rund zehn Minuten zum S-Bahnhof Langenfeld (Rheinland). Mit der 790 bleiben Sie bis zur Haltestelle Querstraße sitzen, oder Sie steigen am S-Bahnhof in die 785 bis Bahnstraße um. Von beiden Haltestellen sind es wenige Gehminuten.',
        'Vom Monheimer Rathaus bis zur Praxis dauert das laut Fahrplanauskunft rund 45 Minuten.',
      ],
      en: [
        'From the Monheim Mitte stop, buses 790 and 791 take about ten minutes to Langenfeld (Rheinland) station. Stay on the 790 to the Querstraße stop, or change at the station to the 785 to Bahnstraße. Both stops are a few minutes’ walk from the practice.',
        'According to the journey planner, the trip from Monheim town hall to the practice takes about 45 minutes.',
      ],
    },
    gelbfieberStellen: 2,
    lohnt: {
      de: 'Aus Monheim ist der Weg kurz genug, um Beratung und Impfung nach Feierabend oder am Samstag zu erledigen.',
      en: 'From Monheim the journey is short enough to fit advice and vaccination in after work or on a Saturday.',
    },
    ohneAuto: {
      de: 'Mit dem Bus 790 oder 791 ab Monheim Mitte zum S-Bahnhof Langenfeld, weiter mit der 790 bis Querstraße oder der 785 bis Bahnstraße. Insgesamt rund 45 Minuten ab dem Rathaus.',
      en: 'Take bus 790 or 791 from Monheim Mitte to Langenfeld station, then the 790 to Querstraße or the 785 to Bahnstraße. About 45 minutes in total from the town hall.',
    },
    kopfbild: pflaster,
  },
  {
    slug: 'reiseimpfung-leverkusen',
    name: 'Leverkusen',
    langName: 'Leverkusen',
    description: {
      de: 'Reiseimpfung, Reiseberatung und Gelbfieberimpfung für Leverkusen: Praxis in Langenfeld-Richrath, aus Opladen rund 15 Minuten mit dem Auto, mit der S6 ab Leverkusen Mitte. Auch samstags.',
      en: 'Travel vaccinations, travel advice and yellow fever vaccination for Leverkusen: practice in Langenfeld-Richrath, about 15 minutes by car from Opladen, by S6 from Leverkusen Mitte. Saturdays too.',
    },
    lead: {
      de: 'Unsere Praxis liegt in Langenfeld-Richrath, nördlich von Leverkusen: aus Opladen 9,4 Kilometer, aus Wiesdorf über die A3. Wir beraten vor der Reise, impfen meist im selben Termin und sind staatlich zugelassene Gelbfieberimpfstelle.',
      en: 'Our practice is in Langenfeld-Richrath, north of Leverkusen: 9.4 kilometres from Opladen, from Wiesdorf via the A3. We advise you before your trip, usually vaccinate in the same appointment and are a state-authorised yellow fever vaccination centre.',
    },
    einstieg: {
      de: [
        'Aus den nördlichen Stadtteilen von Leverkusen, etwa aus Opladen, sind Sie in einer Viertelstunde bei uns. Aus Wiesdorf führt der Weg über die A3. Die Praxis liegt am Leipziger Weg 5 in der 1. Etage in Langenfeld-Richrath.',
        'Wir nehmen uns Zeit für Reisen mit mehreren Ländern, für Fernreisen und für Reisende mit Vorerkrankungen. Am Ende des Termins haben Sie einen schriftlichen Impf- und Reiseplan, auf Wunsch auch die erste Impfung.',
      ],
      en: [
        'From the northern districts of Leverkusen, such as Opladen, you can reach us in about a quarter of an hour. From Wiesdorf, the route runs via the A3. The practice is at Leipziger Weg 5 on the 1st floor in Langenfeld-Richrath.',
        'We take time for trips covering several countries, long-haul travel and travellers with pre-existing conditions. At the end of the appointment you have a written vaccination and travel plan and, if you wish, your first vaccination.',
      ],
    },
    auto: {
      von: { de: 'vom Rathaus in Wiesdorf', en: 'from the town hall in Wiesdorf' },
      km: '16,2',
      minuten: 20,
      strecke: {
        de: 'Aus Wiesdorf fahren Sie über die B 8 auf die A3 bis zur Anschlussstelle Solingen und von dort über die B 229 nach Richrath.',
        en: 'From Wiesdorf, take the B 8 onto the A3 as far as the Solingen junction and from there the B 229 to Richrath.',
      },
      zweiter: {
        de: 'Vom Bahnhof Opladen sind es 9,4 Kilometer und rund 15 Minuten über die L 288.',
        en: 'From Opladen station it is 9.4 kilometres and about 15 minutes via the L 288.',
      },
    },
    oepnv: {
      de: [
        'Vom Bahnhof Leverkusen Mitte fahren Sie mit der S6 Richtung Düsseldorf ohne Umsteigen bis Langenfeld (Rheinland), rund acht Minuten. Dort nehmen Sie den Bus 790 bis Querstraße. Alternativ fahren Sie mit der S6 bis Langenfeld-Berghausen und weiter mit dem Bus 787 bis Winkelsweg.',
        'Aus Opladen fährt der Bus 206 nach Langenfeld; dort steigen Sie in die 790 bis Querstraße oder die 785 bis Bahnstraße um. Laut Fahrplanauskunft dauert es ab dem Rathaus Wiesdorf wie ab dem Bahnhof Opladen rund 45 Minuten.',
      ],
      en: [
        'From Leverkusen Mitte station, take the S6 towards Düsseldorf without changing to Langenfeld (Rheinland), about eight minutes. There, take bus 790 to Querstraße. Alternatively, take the S6 to Langenfeld-Berghausen and then bus 787 to Winkelsweg.',
        'From Opladen, bus 206 runs to Langenfeld; there you change to the 790 to Querstraße or the 785 to Bahnstraße. According to the journey planner, it takes about 45 minutes from both Wiesdorf town hall and Opladen station.',
      ],
    },
    gelbfieberStellen: 8,
    lohnt: {
      de: 'Aus Leverkusen lohnt sich der Weg vor allem, wenn Sie einen Termin am Abend oder am Samstag suchen und Beratung und Impfung in einem Termin verbinden möchten.',
      en: 'From Leverkusen, the journey is worthwhile above all if you are looking for an evening or Saturday appointment and want to combine advice and vaccination in one visit.',
    },
    ohneAuto: {
      de: 'Mit der S6 ab Leverkusen Mitte bis Langenfeld (Rheinland), dann mit dem Bus 790 bis Querstraße. Aus Opladen mit dem Bus 206 und Umstieg in die 790 oder 785. Jeweils rund 45 Minuten.',
      en: 'Take the S6 from Leverkusen Mitte to Langenfeld (Rheinland), then bus 790 to Querstraße. From Opladen, bus 206 and change to the 790 or 785. About 45 minutes either way.',
    },
    kopfbild: terrassen,
  },
  {
    slug: 'reiseimpfung-hilden',
    name: 'Hilden',
    langName: 'Hilden',
    description: {
      de: 'Reiseimpfung, Reiseberatung und Gelbfieberimpfung für Hilden: Praxis in Langenfeld-Richrath, 6,6 km vom Rathaus, mit dem Bus 785 ohne Umsteigen. Auch abends und samstags.',
      en: 'Travel vaccinations, travel advice and yellow fever vaccination for Hilden: practice in Langenfeld-Richrath, 6.6 km from the town hall, by bus 785 without changing. Evenings and Saturdays too.',
    },
    lead: {
      de: 'Unsere Praxis liegt in Langenfeld-Richrath, 6,6 Kilometer südlich des Hildener Rathauses. Wir beraten vor der Reise, impfen meist im selben Termin und sind staatlich zugelassene Gelbfieberimpfstelle.',
      en: 'Our practice is in Langenfeld-Richrath, 6.6 kilometres south of Hilden town hall. We advise you before your trip, usually vaccinate in the same appointment and are a state-authorised yellow fever vaccination centre.',
    },
    einstieg: {
      de: [
        'Von Hilden nach Richrath ist es nicht weit: mit dem Auto eine Viertelstunde, mit dem Bus 785 ohne Umsteigen. Die Praxis liegt am Leipziger Weg 5 in der 1. Etage.',
        'Viele Reisende kommen mit einer konkreten Frage: Welche Impfungen brauche ich für dieses Land, reicht die Zeit bis zur Abreise, was ist mit Malaria? Wir klären das in einem Termin und schreiben Ihnen den Plan auf.',
      ],
      en: [
        'It is not far from Hilden to Richrath: a quarter of an hour by car, by bus 785 without changing. The practice is at Leipziger Weg 5 on the 1st floor.',
        'Many travellers come with a specific question: which vaccinations do I need for this country, is there enough time before departure, what about malaria? We clarify this in one appointment and write the plan down for you.',
      ],
    },
    auto: {
      von: { de: 'vom Hildener Rathaus', en: 'from Hilden town hall' },
      km: '6,6',
      minuten: 15,
      strecke: {
        de: 'Sie fahren über die L 403 Richtung Langenfeld und kommen von Norden nach Richrath.',
        en: 'You take the L 403 towards Langenfeld and approach Richrath from the north.',
      },
    },
    oepnv: {
      de: [
        'Der Bus 785 fährt ohne Umsteigen von Hilden nach Richrath, zum Beispiel ab Fritz-Gressard-Platz oder ab dem S-Bahnhof Hilden Süd, bis zur Haltestelle Winkelsweg. Von dort sind es wenige Gehminuten. Am Dienstagvormittag fährt er laut Fahrplan alle 20 Minuten.',
        'Vom Hildener Rathaus bis zur Praxis dauert das rund 35 Minuten, mit dem Fußweg zur Haltestelle.',
      ],
      en: [
        'Bus 785 runs without changing from Hilden to Richrath, for example from Fritz-Gressard-Platz or from Hilden Süd station, to the Winkelsweg stop. From there it is a few minutes’ walk. On Tuesday mornings it runs every 20 minutes according to the timetable.',
        'From Hilden town hall to the practice takes about 35 minutes, including the walk to the stop.',
      ],
    },
    gelbfieberStellen: 3,
    lohnt: {
      de: 'Aus Hilden bringt Sie eine Buslinie ohne Umsteigen in die Nähe der Praxis; so passt der Termin auch ohne Auto gut in den Tag.',
      en: 'From Hilden, a single bus line takes you close to the practice without changing, so the appointment fits easily into your day even without a car.',
    },
    ohneAuto: {
      de: 'Mit dem Bus 785 ohne Umsteigen ab Fritz-Gressard-Platz oder Hilden Süd bis Winkelsweg. Rund 35 Minuten ab dem Rathaus.',
      en: 'Take bus 785 without changing from Fritz-Gressard-Platz or Hilden Süd to Winkelsweg. About 35 minutes from the town hall.',
    },
    kopfbild: pflaster,
  },
  {
    slug: 'reiseimpfung-solingen',
    name: 'Solingen',
    langName: 'Solingen',
    description: {
      de: 'Reiseimpfung, Reiseberatung und Gelbfieberimpfung für Solingen: Praxis in Langenfeld-Richrath, vom Hauptbahnhof Ohligs 7,8 km, mit dem Bus 791. Auch abends und samstags.',
      en: 'Travel vaccinations, travel advice and yellow fever vaccination for Solingen: practice in Langenfeld-Richrath, 7.8 km from the main station in Ohligs, by bus 791. Evenings and Saturdays too.',
    },
    lead: {
      de: 'Unsere Praxis liegt in Langenfeld-Richrath, westlich von Solingen: vom Hauptbahnhof in Ohligs 7,8 Kilometer. Wir beraten vor der Reise, impfen meist im selben Termin und sind staatlich zugelassene Gelbfieberimpfstelle.',
      en: 'Our practice is in Langenfeld-Richrath, west of Solingen: 7.8 kilometres from the main station in Ohligs. We advise you before your trip, usually vaccinate in the same appointment and are a state-authorised yellow fever vaccination centre.',
    },
    einstieg: {
      de: [
        'Aus Ohligs und dem Westen von Solingen sind Sie in einer Viertelstunde bei uns, aus der Innenstadt in rund 20 Minuten. Die Praxis liegt am Leipziger Weg 5 in der 1. Etage in Langenfeld-Richrath.',
        'Wir beraten zu allen Reisezielen, von der Rucksackreise bis zur Geschäftsreise, und impfen mit den Impfstoffen, die wir vorrätig haben, direkt im Termin.',
      ],
      en: [
        'From Ohligs and the west of Solingen you can reach us in a quarter of an hour, from the city centre in about 20 minutes. The practice is at Leipziger Weg 5 on the 1st floor in Langenfeld-Richrath.',
        'We advise on all destinations, from backpacking to business trips, and vaccinate directly in the appointment with the vaccines we keep in stock.',
      ],
    },
    auto: {
      von: { de: 'vom Hauptbahnhof in Ohligs', en: 'from the main station in Ohligs' },
      km: '7,8',
      minuten: 15,
      strecke: {
        de: 'Sie fahren über die L 141 und die L 288 Richtung Langenfeld und weiter über die L 403 nach Richrath.',
        en: 'You take the L 141 and the L 288 towards Langenfeld and continue on the L 403 to Richrath.',
      },
      zweiter: {
        de: 'Vom Rathaus in Solingen-Mitte sind es 14,2 Kilometer und rund 20 Minuten über die B 224 und die L 141n.',
        en: 'From the town hall in Solingen-Mitte it is 14.2 kilometres and about 20 minutes via the B 224 and the L 141n.',
      },
    },
    oepnv: {
      de: [
        'Vom Solinger Hauptbahnhof in Ohligs fährt der Bus 791 in rund 25 Minuten bis Langenfeld Rathaus. Dort steigen Sie in die 790 bis Querstraße oder die 785 bis Bahnstraße um; von beiden Haltestellen sind es wenige Gehminuten. Vom Hauptbahnhof bis zur Praxis dauert das rund 40 Minuten.',
        'Aus der Innenstadt kommen Sie mit dem Bus 681 zum Hauptbahnhof. Ab dem Rathaus Solingen-Mitte sind Sie dann insgesamt rund eine Stunde unterwegs.',
      ],
      en: [
        'From Solingen main station in Ohligs, bus 791 takes about 25 minutes to Langenfeld Rathaus. There you change to the 790 to Querstraße or the 785 to Bahnstraße; both stops are a few minutes’ walk from the practice. From the main station to the practice takes about 40 minutes.',
        'From the city centre, take bus 681 to the main station. From the town hall in Solingen-Mitte the whole trip then takes about an hour.',
      ],
    },
    gelbfieberStellen: 5,
    lohnt: {
      de: 'Aus Ohligs sind Sie mit dem Auto in einer Viertelstunde bei uns; so passt der Termin auch nach Feierabend oder am Samstag.',
      en: 'From Ohligs you can reach us by car in a quarter of an hour, so the appointment fits in after work or on a Saturday.',
    },
    ohneAuto: {
      de: 'Mit dem Bus 791 ab Solingen Hauptbahnhof bis Langenfeld Rathaus, weiter mit der 790 oder 785. Rund 40 Minuten ab dem Hauptbahnhof; aus der Innenstadt vorher mit dem Bus 681 zum Hauptbahnhof.',
      en: 'Take bus 791 from Solingen main station to Langenfeld Rathaus, then the 790 or 785. About 40 minutes from the main station; from the city centre, first take bus 681 to the main station.',
    },
    kopfbild: terrassen,
  },
  {
    slug: 'reiseimpfung-leichlingen',
    name: 'Leichlingen',
    langName: 'Leichlingen',
    description: {
      de: 'Reiseimpfung, Reiseberatung und Gelbfieberimpfung für Leichlingen: Praxis in Langenfeld-Richrath, 7,2 km vom Rathaus, mit dem Auto rund 15 Minuten über die L 288. Auch abends und samstags.',
      en: 'Travel vaccinations, travel advice and yellow fever vaccination for Leichlingen: practice in Langenfeld-Richrath, 7.2 km from the town hall, about 15 minutes by car via the L 288. Evenings and Saturdays too.',
    },
    lead: {
      de: 'Unsere Praxis liegt in Langenfeld-Richrath, 7,2 Kilometer vom Leichlinger Rathaus. Wir beraten vor der Reise, impfen meist im selben Termin und sind staatlich zugelassene Gelbfieberimpfstelle.',
      en: 'Our practice is in Langenfeld-Richrath, 7.2 kilometres from Leichlingen town hall. We advise you before your trip, usually vaccinate in the same appointment and are a state-authorised yellow fever vaccination centre.',
    },
    einstieg: {
      de: [
        'Von Leichlingen nach Richrath fahren Sie über die L 288 in einer Viertelstunde. Die Praxis liegt am Leipziger Weg 5 in der 1. Etage in Langenfeld-Richrath.',
        'Ob Familienurlaub in den Tropen, Rundreise oder Arbeitsaufenthalt: Wir prüfen Ihren Impfausweis, besprechen, was für Ihre Reise sinnvoll ist, und geben Ihnen den Plan schriftlich mit.',
      ],
      en: [
        'From Leichlingen to Richrath you drive via the L 288 in about a quarter of an hour. The practice is at Leipziger Weg 5 on the 1st floor in Langenfeld-Richrath.',
        'Whether a family holiday in the tropics, a round trip or a work stay: we check your vaccination record, discuss what makes sense for your trip and give you the plan in writing.',
      ],
    },
    auto: {
      von: { de: 'vom Leichlinger Rathaus', en: 'from Leichlingen town hall' },
      km: '7,2',
      minuten: 15,
      strecke: {
        de: 'Die Strecke führt über die L 288 Richtung Langenfeld und weiter über die L 403 und die L 402 nach Richrath.',
        en: 'The route runs via the L 288 towards Langenfeld and on via the L 403 and the L 402 to Richrath.',
      },
    },
    oepnv: {
      de: [
        'Vom Busbahnhof Leichlingen fahren Sie mit dem Bus 694 bis Solingen Landwehr und steigen dort in den Bus 791 bis Langenfeld Rathaus um. Von dort bringt Sie die 790 bis Querstraße, wenige Gehminuten von der Praxis. Insgesamt sind das laut Fahrplanauskunft rund 50 Minuten.',
        'Eine andere Verbindung führt über Leverkusen-Opladen mit den Bussen 253 und 206 und weiter mit der 785.',
      ],
      en: [
        'From Leichlingen bus station, take bus 694 to Solingen Landwehr and change there to bus 791 to Langenfeld Rathaus. From there the 790 takes you to Querstraße, a few minutes’ walk from the practice. According to the journey planner, this takes about 50 minutes in total.',
        'Another connection runs via Leverkusen-Opladen with buses 253 and 206 and then the 785.',
      ],
    },
    gelbfieberStellen: 1,
    lohnt: {
      de: 'Aus Leichlingen sind Sie mit dem Auto in einer Viertelstunde bei uns, auch zu Terminen am Abend oder am Samstag.',
      en: 'From Leichlingen you can reach us by car in a quarter of an hour, including for evening or Saturday appointments.',
    },
    ohneAuto: {
      de: 'Mit dem Bus 694 bis Solingen Landwehr, weiter mit dem Bus 791 bis Langenfeld Rathaus und der 790 bis Querstraße. Rund 50 Minuten ab dem Busbahnhof.',
      en: 'Take bus 694 to Solingen Landwehr, then bus 791 to Langenfeld Rathaus and the 790 to Querstraße. About 50 minutes from the bus station.',
    },
    kopfbild: pflaster,
  },
];

export function stadtPfad(slug: string): string {
  return `${STADT_PFAD}/${slug}`;
}

/**
 * Verweise auf die fünf Stadtseiten für die Leistungsseiten Reiseimpfungen und
 * Gelbfieberimpfung (Abschnitt „Aus Monheim, Hilden und der Umgebung“) und die
 * Kontaktseite.
 */
export function stadtVerweise(art: 'reise' | 'gelbfieber' | 'anfahrt'): RelatedLink[] {
  const vor: Localized = {
    reise: { de: 'Reiseimpfung für', en: 'Travel vaccination for' },
    gelbfieber: { de: 'Gelbfieberimpfung für', en: 'Yellow fever vaccination for' },
    anfahrt: { de: 'Anfahrt aus', en: 'Directions from' },
  }[art];
  return staedte.map((s) => ({
    label: { de: `${vor.de} ${s.langName}`, en: `${vor.en} ${s.langName}` },
    path: stadtPfad(s.slug),
  }));
}

/** Terminarten aus termin.ts: Beträge und Dauer nur von dort. */
const termin = (id: string) => bookingPage.appointmentTypes.items.find((t) => t.id === id);
export const stadtTermine = {
  beratung: termin('beratung'),
  kompakt: termin('beratung-kompakt'),
  gelbfieber: termin('gelbfieber'),
};

/** Buchungsarten der Praxissoftware (wie auf den Leistungsseiten). */
export const BUCHUNG_BERATUNG = 'vollberatung';
export const BUCHUNG_GELBFIEBER = 'gelbfieber';

/** Gemeinsame Texte aller Stadtseiten. */
export const stadtTexte = {
  kicker: (s: Stadt): Localized => ({
    de: `Reisemedizin in Langenfeld · aus ${s.name} rund ${s.auto.minuten} Minuten`,
    en: `Travel medicine in Langenfeld · about ${s.auto.minuten} minutes from ${s.name}`,
  }),
  titel: (s: Stadt): Localized => ({
    de: `Reiseimpfung und Gelbfieberimpfung für ${s.langName}`,
    en: `Travel and yellow fever vaccination for ${s.langName}`,
  }),
  lohntPunkte: {
    de: [
      'Termine nach Vereinbarung, auch abends und samstags. Sie buchen online, wann es Ihnen passt.',
      'Häufig benötigte Reiseimpfstoffe, FSME und Gelbfieber haben wir vorrätig. Ist der Impfstoff da, impfen wir direkt im Beratungstermin.',
      'Sie bekommen einen persönlichen, schriftlichen Impf- und Reiseplan mit, auch wenn Sie später woanders weiterimpfen lassen.',
      'Gelbfieber in einem Termin: Aufklärung, Impfung und Eintrag in den internationalen Impfausweis.',
    ],
    en: [
      'Appointments by arrangement, including evenings and Saturdays. You book online whenever it suits you.',
      'We keep commonly needed travel vaccines, TBE and yellow fever in stock. If the vaccine is available, we vaccinate directly in the consultation.',
      'You take home a personal written vaccination and travel plan, even if you have later doses given elsewhere.',
      'Yellow fever in one appointment: information, vaccination and entry in the international certificate of vaccination.',
    ],
  },
  ablauf: {
    de: [
      'Online buchen: die reisemedizinische Beratung oder, wenn Sie nur diese Impfung brauchen, die Gelbfieberimpfung. Am besten vier bis sechs Wochen vor der Abreise; kurzfristig lohnt sich ein Termin trotzdem.',
      'Mitbringen: Ihren Impfausweis, Reiseziele und Reisedaten und, falls vorhanden, eine Liste Ihrer Medikamente.',
      'Im Termin: Wir prüfen den Impfausweis, besprechen Reiseroute und Gesundheit und impfen, was vorrätig und sinnvoll ist. Den Plan erhalten Sie schriftlich.',
    ],
    en: [
      'Book online: the travel medicine consultation or, if that is all you need, the yellow fever vaccination. Ideally four to six weeks before departure; an appointment is still worthwhile at short notice.',
      'Bring: your vaccination record, destinations and travel dates and, if available, a list of your medication.',
      'At the appointment: we check your vaccination record, discuss your route and health and give the vaccinations that are in stock and useful. You receive the plan in writing.',
    ],
  },
  auch: {
    de: 'Neben der Reisemedizin nehmen wir Blut ab und bestimmen Blutwerte auf Wunsch, ohne Überweisung. Wir bieten einen Gesundheitscheck mit Untersuchung und eine Haarsprechstunde bei Haarausfall an.',
    en: 'Besides travel medicine, we take blood and measure blood values on request, without a referral. We offer a health check-up with an examination and a hair consultation for hair loss.',
  },
  auchLinks: [
    { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
    { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
  ],
};
