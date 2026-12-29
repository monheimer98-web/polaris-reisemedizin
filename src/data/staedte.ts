/**
 * Seiten für die Nachbarstädte: Reiseimpfung, Reiseberatung und Gelbfieberimpfung
 * für Menschen aus Monheim am Rhein, Leverkusen, Hilden, Solingen, Leichlingen und
 * dem Düsseldorfer Süden (Benrath, Garath, Hellerhof, Urdenbach, Reisholz).
 * Nur Deutsch (siehe `NUR_DEUTSCH` in `i18n/utils.ts`).
 *
 * Leitsitzung, 05.12.2026: eine Seite je Stadt unter /leistungen/reiseimpfung-<stadt>.
 * Ehrlich beim Ort: Die Praxis liegt in Langenfeld-Richrath, Leipziger Weg 5;
 * Titel und Texte sagen „für Monheim“ oder „aus Monheim“, nie „in Monheim“.
 *
 * Jede Seite trägt überwiegend eigenen Inhalt (Nachbesserung 05.12. abends:
 * höchstens ein Drittel gemeinsamer Text). Alle Zahlen sind nachprüfbar, Abruf
 * 05.12.2026 (Quellen in `staedte-quellen.ts`):
 * - Auto: Routenberechnung OSRM mit OpenStreetMap-Daten ab Ortsmitte bzw.
 *   Rathaus/Bahnhof, ohne Verkehr, Minuten auf volle fünf aufgerundet.
 * - Fahrrad: Radroute des FOSSGIS-Routings (wie openstreetmap.org), nur Kilometer.
 * - Bus und Bahn: VRR-Fahrplanauskunft für Dienstag, 8. 12., und Samstag,
 *   12. 12. 2026, jeweils ab 10 Uhr; Takt aus den Abfahrten in diesem Zeitraum.
 *   Düsseldorf-Süd: 15. und 19. 12. (nach dem Fahrplanwechsel am 13. 12.), Takt
 *   aus dem Abfahrtsmonitor 9 bis 11 Uhr. Im Januar alle Seiten gegen den neuen
 *   Fahrplan prüfen.
 * - Gelbfieber: nur die eigene Zulassung und der Weg zu uns; andere Impfstellen werden nicht
 *   aufgezählt (Leitsitzung 05.12.2026: die Seite soll zu uns führen, nicht zur Konkurrenz).
 *
 * Parken: Es gibt keine geprüfte Angabe (`site.anfahrt.parken` ist leer). Sobald
 * die Praxis sie dort einträgt, erscheint sie auf allen Stadtseiten.
 *
 * Preise kommen nur aus `termin.ts` (Terminarten), nichts wird neu gerechnet.
 */
import type { Localized, RelatedLink } from './types';
import { bookingPage } from './termin';

export const STADT_PFAD = '/leistungen';

export interface AutoWeg {
  von: string;
  km: string;
  /** Minuten ohne Verkehr, auf volle fünf aufgerundet. */
  minuten: number;
  ueber: string;
}

export interface Stadt {
  slug: string;
  /** Kurzname für Überschriften. */
  name: string;
  /** Langform, z. B. „Monheim am Rhein“. */
  langName: string;
  description: string;
  lead: string;
  einstieg: string[];
  /** Erster Eintrag = Ausgangspunkt für Kopfzeile und llms.txt. */
  auto: AutoWeg[];
  autoHinweis?: string;
  rad: string;
  oepnv: { von: string; text: string }[];
  /** Weg zur Gelbfieberimpfung bei uns (ein Satz, je Stadt eigen). */
  gelbfieber: string;
  /** Warum sich der Weg gerade aus dieser Stadt lohnt (ein Satz). */
  lohnt: string;
  faq: { q: string; a: string }[];
  cta: { title: string; lead: string; note: string };
  /** Ausgangspunkte für die Quellenangaben. */
  quellen: { oepnv: string; routen: string };
  /** Abfragetage der Fahrplanauskunft, falls abweichend vom 8. und 12. 12. 2026. */
  fahrplan?: string;
  /** Form nach „aus“, wenn nicht `name` (z. B. „dem Düsseldorfer Süden“). */
  aus?: string;
  /** Form nach „für“, wenn nicht `langName` bzw. `name` (z. B. „den Düsseldorfer Süden“). */
  fuer?: string;
  kopfbild: { src: string; width: number; height: number; alt: string; position?: string };
}

const pflaster = {
  src: '/images/leistungen/impfung-pflaster-1600.webp',
  width: 1600,
  height: 1067,
  alt: 'Oberarm mit einem kleinen Pflaster nach der Impfung',
  position: '72% 50%',
};
const terrassen = {
  src: '/images/leistungen/reisterrassen-1600.webp',
  width: 1600,
  height: 1067,
  alt: 'Reisterrassen in grüner Hügellandschaft',
  position: '50% 50%',
};

export const staedte: Stadt[] = [
  {
    slug: 'reiseimpfung-monheim',
    name: 'Monheim',
    langName: 'Monheim am Rhein',
    description:
      'Reiseimpfung und Gelbfieberimpfung für Monheim am Rhein: Praxis in Langenfeld-Richrath, aus Baumberg rund 10 Minuten mit dem Auto, ab Monheim Mitte mit dem Bus 790.',
    lead: 'Von Baumberg sind es 5,7 Kilometer bis zu unserer Praxis in Langenfeld-Richrath, vom Monheimer Rathausplatz 7,9. Wer aus Monheim am Rhein verreist, bekommt bei uns Beratung, Impfung und den Gelbfieber-Nachweis.',
    einstieg: [
      'Monheim am Rhein grenzt an Langenfeld. Aus Baumberg sind Sie in rund zehn Minuten bei uns, aus der Stadtmitte über die Baumberger Chaussee und die Berghausener Straße in einer Viertelstunde, ganz ohne Autobahn.',
      'Reisende aus Monheim kommen zu uns, wenn eine Fernreise ansteht und sie wissen möchten, welche Impfungen für ihr Ziel empfohlen sind. Ist der Impfstoff vorrätig, bekommen sie die erste Impfung gleich im Beratungstermin.',
    ],
    auto: [
      { von: 'Monheim Mitte (Rathausplatz)', km: '7,9', minuten: 15, ueber: 'die Opladener Straße, die Baumberger Chaussee und die Berghausener Straße' },
      { von: 'Baumberg (Ortsmitte)', km: '5,7', minuten: 10, ueber: 'die Berghausener Straße' },
      { von: 'Berliner Viertel', km: '8,1', minuten: 15, ueber: 'die Baumberger Chaussee und die Berghausener Straße' },
    ],
    rad: 'Mit dem Fahrrad sind es vom Rathausplatz 7,8 Kilometer, die Radroute führt über die Krischerstraße. Aus Baumberg radeln Sie 5,1 Kilometer bis zur Praxis.',
    oepnv: [
      {
        von: 'Ab Monheim Mitte',
        text: 'Bus 790 zum S-Bahnhof Langenfeld (Rheinland), weiter mit der 790 bis Querstraße oder mit der 785 bis Bahnstraße. Die 790 fährt am Vormittag werktags wie samstags alle 20 Minuten; vom Rathausplatz bis zur Praxis brauchen Sie rund 45 Minuten, samstags mit passendem Anschluss rund 35.',
      },
      {
        von: 'Aus Baumberg',
        text: 'Bus 789 ab Fröbelstraße bis Düsseldorf-Hellerhof, dort S6 bis Langenfeld-Berghausen und Bus 787 bis Winkelsweg, zusammen rund 40 Minuten. Alternativ fährt der Schnellbus SB59 ab Griesstraße zum S-Bahnhof Langenfeld (Rheinland) mit Anschluss an die 790.',
      },
      {
        von: 'Aus dem Berliner Viertel',
        text: 'Schnellbus SB59 ab Erich-Klausener-Straße zum S-Bahnhof Langenfeld (Rheinland), werktags alle 20 Minuten, dann 790 oder 785; rund 40 Minuten. Samstags nehmen Sie die 790 ab Kulturzentrum, ebenfalls im 20-Minuten-Takt.',
      },
    ],
    gelbfieber: 'Aus Monheim am Rhein sind Sie für die Gelbfieberimpfung in rund 15 Minuten bei uns in Richrath, aus Baumberg in rund zehn.',
    lohnt: 'Für Monheimer liegt Richrath so nah, dass sich Beratung und Impfung gut an einen Feierabend oder einen Samstag hängen lassen.',
    faq: [
      {
        q: 'Wie komme ich ohne Auto aus Monheim zu Ihnen?',
        a: 'Ab Monheim Mitte mit dem Bus 790 zum S-Bahnhof Langenfeld und weiter mit der 790 bis Querstraße oder der 785 bis Bahnstraße, rund 45 Minuten. Aus Baumberg geht es mit der 789, der S6 ab Hellerhof und der 787 in rund 40 Minuten.',
      },
      {
        q: 'Wie lange fahre ich aus Baumberg mit dem Auto?',
        a: 'Rund zehn Minuten für 5,7 Kilometer über die Berghausener Straße, ohne Verkehr gerechnet. Aus dem Berliner Viertel sind es 8,1 Kilometer und rund eine Viertelstunde.',
      },
      {
        q: 'Kann ich Reiseberatung und Gelbfieberimpfung in einem Termin erledigen?',
        a: 'Ja. Wer für die Reiseberatung nach Richrath kommt, kann sich bei uns im selben Besuch gegen Gelbfieber impfen lassen; der Impfstoff ist vorrätig.',
      },
    ],
    cta: {
      title: 'Reiseimpfung für Monheim: Termin buchen',
      lead: 'Aus Monheim in rund 15 Minuten bei uns in Richrath, auch abends und samstags.',
      note: 'Ab Monheim Mitte mit dem Bus 790 im 20-Minuten-Takt.',
    },
    quellen: { oepnv: 'Monheim Mitte, Baumberg und Berliner Viertel', routen: 'Rathausplatz, Baumberg und Berliner Viertel' },
    kopfbild: pflaster,
  },
  {
    slug: 'reiseimpfung-leverkusen',
    name: 'Leverkusen',
    langName: 'Leverkusen',
    description:
      'Reiseimpfung und Gelbfieberimpfung für Leverkusen: Praxis in Langenfeld-Richrath, aus Opladen 9,4 km, mit der S6 ab Leverkusen Mitte oder dem Bus 206 ab Opladen.',
    lead: 'Aus Opladen und Rheindorf erreichen Sie unsere Praxis in Langenfeld-Richrath in rund einer Viertelstunde, aus Wiesdorf und Schlebusch in rund 20 Minuten. Leverkusener Reisende beraten und impfen wir dort, auch gegen Gelbfieber.',
    einstieg: [
      'Leverkusen grenzt im Norden an Langenfeld. Aus Opladen fahren Sie über die Düsseldorfer Straße und die Hardter Straße nach Richrath, aus Rheindorf und Wiesdorf führt die Route über die A 59 und die A 542.',
      'Zu uns kommen Leverkusener vor Fernreisen, Rundreisen durch mehrere Länder oder längeren Aufenthalten im Ausland. Am Ende des Termins haben sie einen schriftlichen Impf- und Reiseplan in der Hand.',
    ],
    auto: [
      { von: 'Opladen (Ortsmitte)', km: '9,4', minuten: 15, ueber: 'die Düsseldorfer Straße (L 219) und die Hardter Straße (L 288)' },
      { von: 'Rheindorf', km: '12,3', minuten: 15, ueber: 'die A 59 und die A 542' },
      { von: 'Hitdorf', km: '11,4', minuten: 20, ueber: 'die Langenfelder Straße und die A 542' },
      { von: 'Wiesdorf', km: '16,1', minuten: 20, ueber: 'die Rheinallee, die A 59 und die A 542' },
      { von: 'Schlebusch', km: '18,4', minuten: 20, ueber: 'die Mülheimer Straße, die A 3 und die B 229' },
      { von: 'Bergisch Neukirchen', km: '11,2', minuten: 20, ueber: 'die Wuppertalstraße, die Opladener Straße und die Hardter Straße' },
    ],
    autoHinweis: 'Alle Wege kommen über die Bergische Landstraße (L 403) oder die B 229 nach Richrath.',
    rad: 'Mit dem Fahrrad sind es aus Hitdorf 9,6 Kilometer, aus Opladen 9,9 und aus Rheindorf 12 Kilometer. Aus Wiesdorf ist die Radroute 14,2 Kilometer lang.',
    oepnv: [
      {
        von: 'Ab Leverkusen Mitte (Wiesdorf)',
        text: 'S6 Richtung Düsseldorf, am Vormittag werktags und samstags alle 20 Minuten. In Langenfeld (Rheinland) steigen Sie in die 790 bis Querstraße um, oder Sie fahren bis Langenfeld-Berghausen und nehmen die 787 bis Winkelsweg. Ab dem Bahnhof sind es 35 bis 45 Minuten.',
      },
      {
        von: 'Aus Opladen',
        text: 'Bus 206 ab Gerhart-Hauptmann-Straße nach Langenfeld, werktags wie samstags alle 20 Minuten. An der Knipprather Straße oder am Berliner Platz steigen Sie in die 790 bis Querstraße oder die 785 bis Bahnstraße um; zusammen rund 45 Minuten.',
      },
      {
        von: 'Aus Rheindorf und Hitdorf',
        text: 'Bus 215 ab Pützdelle oder Parkstraße zum S-Bahnhof Rheindorf, werktags alle 20 Minuten, dort weiter mit der S6. Aus Rheindorf dauert es 45 bis 55 Minuten, aus Hitdorf 50 bis 60; samstags fährt ab Hitdorf auch der SB23 nach Monheim mit Anschluss an die 790.',
      },
      {
        von: 'Aus Schlebusch und Bergisch Neukirchen',
        text: 'Mit dem SB42 aus Schlebusch oder dem SB24 aus Bergisch Neukirchen zum Bahnhof Leverkusen Mitte und weiter mit der S6, oder mit dem SB25 über Opladen und die 206. Rechnen Sie mit 65 bis 80 Minuten.',
      },
    ],
    gelbfieber:
      'Aus Opladen und Rheindorf erreichen Sie uns für die Gelbfieberimpfung in rund einer Viertelstunde, aus Wiesdorf und Schlebusch in rund 20 Minuten.',
    lohnt: 'Aus Leverkusen lohnt sich der Weg vor allem, wenn Sie einen Termin am Abend oder am Samstag suchen oder Beratung und mehrere Impfungen in einem Besuch verbinden möchten.',
    faq: [
      {
        q: 'Muss ich aus Leverkusen für eine Reiseimpfung in ein Impfzentrum?',
        a: 'Nein. Für Thailand, Kenia oder ein anderes Reiseziel kommen Sie einfach zu uns in die Praxis: Sie wählen online Tag und Uhrzeit, wir sehen uns Ihren Impfpass an, beraten Sie und impfen in der Regel gleich mit. Aus Opladen sind Sie mit dem Auto in rund 15 Minuten da.',
      },
      {
        q: 'Wie komme ich ohne Auto aus Leverkusen zu Ihnen?',
        a: 'Mit der S6 ab Leverkusen Mitte nach Langenfeld und weiter mit dem Bus 790 bis Querstraße, ab dem Bahnhof 35 bis 45 Minuten. Aus Opladen fährt die 206 alle 20 Minuten nach Langenfeld, mit Umstieg in die 790 oder 785 rund 45 Minuten.',
      },
      {
        q: 'Wie komme ich aus Hitdorf oder Rheindorf hin?',
        a: 'Mit dem Auto über die A 542 in 15 bis 20 Minuten. Mit dem Bus 215 zum S-Bahnhof Rheindorf und der S6 nach Langenfeld sind Sie 45 bis 60 Minuten unterwegs.',
      },
      {
        q: 'Wo bekomme ich aus Leverkusen abends oder samstags eine Gelbfieberimpfung?',
        a: 'Aus dem Leverkusener Norden ist unsere Praxis in Richrath nah, und wir vergeben Termine auch am Abend und am Samstag. Wir sind staatlich zugelassene Gelbfieberimpfstelle.',
      },
    ],
    cta: {
      title: 'Reiseimpfung für Leverkusen: Termin buchen',
      lead: 'Aus Opladen in rund 15 Minuten bei uns in Richrath, auch abends und samstags.',
      note: 'Mit der S6 ab Leverkusen Mitte alle 20 Minuten nach Langenfeld.',
    },
    quellen: {
      oepnv: 'Leverkusen Mitte, Opladen, Rheindorf, Hitdorf, Schlebusch und Bergisch Neukirchen',
      routen: 'Opladen, Rheindorf, Hitdorf, Wiesdorf, Schlebusch und Bergisch Neukirchen',
    },
    kopfbild: terrassen,
  },
  {
    slug: 'reiseimpfung-hilden',
    name: 'Hilden',
    langName: 'Hilden',
    description:
      'Reiseimpfung und Gelbfieberimpfung für Hilden: Praxis in Langenfeld-Richrath, 6,8 km vom Rathaus, mit dem Bus 785 ohne Umsteigen alle 20 Minuten.',
    lead: 'Der Bus 785 verbindet Hilden ohne Umsteigen mit Richrath, mit dem Auto sind es vom Hildener Rathaus 6,8 Kilometer. In unserer Praxis am Leipziger Weg 5 beraten wir vor der Reise und impfen, auch gegen Gelbfieber.',
    einstieg: [
      'Hilden grenzt im Norden an Langenfeld. Über die Richrather Straße und die Hildener Straße sind Sie in einer Viertelstunde in Richrath, ganz ohne Autobahn.',
      'Viele Reisende aus Hilden kommen mit einer konkreten Frage: Welche Impfungen brauche ich für dieses Land, reicht die Zeit bis zur Abreise, was ist mit Malaria? Wir klären das in einem Termin und schreiben den Plan auf.',
    ],
    auto: [
      { von: 'Hilden Rathaus', km: '6,8', minuten: 15, ueber: 'die Kirchhofstraße, die Richrather Straße und die Hildener Straße' },
      { von: 'S-Bahnhof Hilden', km: '6,8', minuten: 15, ueber: 'die Benrather Straße, die Richrather Straße und die Hildener Straße' },
    ],
    autoHinweis: 'Beide Wege kommen zuletzt über den Winkelsweg nach Richrath.',
    rad: 'Mit dem Fahrrad sind es vom Hildener Rathaus 8,1 Kilometer, vom S-Bahnhof 8,9 Kilometer. Beide Radrouten führen über den Bruchhauser Weg.',
    oepnv: [
      {
        von: 'Ab Fritz-Gressard-Platz oder Hilden Süd',
        text: 'Bus 785 ohne Umsteigen bis Winkelsweg, am Vormittag werktags und samstags alle 20 Minuten. Vom Rathaus sind Sie damit gut 30 Minuten unterwegs, den Fußweg zur Haltestelle eingerechnet.',
      },
      {
        von: 'Vom S-Bahnhof Hilden',
        text: 'Ortsbus O3 zum Fritz-Gressard-Platz, zur Karnaper Straße oder zum Weidenweg und dort in die 785, insgesamt knapp 30 Minuten. Zu Fuß sind es vom Bahnhof zwölf Minuten bis zum Fritz-Gressard-Platz.',
      },
    ],
    gelbfieber: 'Aus Hilden kommen Sie für die Gelbfieberimpfung mit dem Bus 785 ohne Umsteigen oder in einer Viertelstunde mit dem Auto zu uns.',
    lohnt: 'Aus Hilden bringt Sie eine einzige Buslinie in die Nähe der Praxis; so passt der Termin auch ohne Auto gut in den Tag.',
    faq: [
      {
        q: 'Wie komme ich ohne Auto aus Hilden zu Ihnen?',
        a: 'Mit dem Bus 785 ohne Umsteigen ab Fritz-Gressard-Platz oder Hilden Süd bis Winkelsweg, von dort sind es wenige Gehminuten. Vom Rathaus aus dauert das gut 30 Minuten.',
      },
      {
        q: 'Fährt der Bus 785 auch samstags?',
        a: 'Ja. Laut Fahrplanauskunft fährt die 785 auch am Samstagvormittag alle 20 Minuten von Hilden bis Winkelsweg, das passt zu unseren Samstagsterminen.',
      },
      {
        q: 'Kann ich die Gelbfieberimpfung mit der Reiseberatung verbinden?',
        a: 'Ja. Buchen Sie eine Reiseberatung bei uns, erledigen Sie die Gelbfieberimpfung im selben Besuch.',
      },
    ],
    cta: {
      title: 'Reiseimpfung für Hilden: Termin buchen',
      lead: 'Mit dem Bus 785 ohne Umsteigen oder in 15 Minuten mit dem Auto, auch abends und samstags.',
      note: 'Haltestelle Winkelsweg, von dort wenige Gehminuten.',
    },
    quellen: { oepnv: 'Hilden Rathaus und S-Bahnhof Hilden', routen: 'Rathaus und S-Bahnhof Hilden' },
    kopfbild: pflaster,
  },
  {
    slug: 'reiseimpfung-solingen',
    name: 'Solingen',
    langName: 'Solingen',
    description:
      'Reiseimpfung und Gelbfieberimpfung für Solingen: Praxis in Langenfeld-Richrath, aus Ohligs und Aufderhöhe rund 15 Minuten mit dem Auto, ab Hauptbahnhof mit dem Bus 791.',
    lead: 'Aus Ohligs und Aufderhöhe sind es sechs bis acht Kilometer bis zu unserer Praxis in Langenfeld-Richrath. Für Solinger Reisende sind wir zugelassene Gelbfieberimpfstelle und beraten zu allen Reisezielen.',
    einstieg: [
      'Der Solinger Westen grenzt an Langenfeld. Aus Aufderhöhe führt die B 229 bis nach Langenfeld, aus Ohligs geht es über die Talstraße und die Bonner Straße nach Richrath.',
      'Aus der Innenstadt, aus Wald und Höhscheid dauert die Fahrt rund 20 Minuten. Wir beraten von der Rucksackreise bis zur Geschäftsreise und impfen mit vorrätigen Impfstoffen direkt im Termin.',
    ],
    auto: [
      { von: 'Ohligs (Hauptbahnhof)', km: '7,8', minuten: 15, ueber: 'die Talstraße, die Bonner Straße und die Haus Gravener Straße' },
      { von: 'Aufderhöhe', km: '6,6', minuten: 15, ueber: 'die B 229' },
      { von: 'Solingen-Mitte (Rathaus)', km: '14,2', minuten: 20, ueber: 'die Konrad-Adenauer-Straße, die L 141n und die Bonner Straße' },
      { von: 'Wald', km: '12,9', minuten: 20, ueber: 'die Weyerstraße, die L 141n und die Bonner Straße' },
      { von: 'Höhscheid', km: '10,5', minuten: 20, ueber: 'die B 229' },
    ],
    rad: 'Mit dem Fahrrad sind es aus Aufderhöhe 6,5 Kilometer und aus Ohligs 8 Kilometer. Aus der Innenstadt ist die Radroute 15,1 Kilometer lang und führt ein Stück über die Korkenziehertrasse.',
    oepnv: [
      {
        von: 'Ab Solingen Hauptbahnhof (Ohligs)',
        text: 'Bus 791 bis Langenfeld Rathaus, werktags alle 20 Minuten, samstags alle 30 Minuten. Dort steigen Sie in die 790 bis Querstraße oder die 785 bis Bahnstraße um; zusammen rund 40 Minuten. Samstags fährt zusätzlich die 782 zum S-Bahnhof Hilden Süd mit Anschluss an die 785.',
      },
      {
        von: 'Aus der Innenstadt',
        text: 'Bus 681 ab Rathaus zum Hauptbahnhof und weiter mit der 791, rund eine Stunde bis zur Praxis.',
      },
      {
        von: 'Aus Aufderhöhe und Wald',
        text: 'Aus Aufderhöhe mit der 694 oder 691, aus Wald mit der 682 zum Hauptbahnhof, dann mit der 791. Aus Aufderhöhe dauert es 55 bis 65 Minuten, aus Wald rund eine Stunde; die 682 fährt werktags alle 20, samstags alle 30 Minuten.',
      },
      {
        von: 'Aus Höhscheid',
        text: 'Mit Bus und Bahn sind Sie 75 Minuten und länger unterwegs, mit dem Auto über die B 229 rund 20 Minuten.',
      },
    ],
    gelbfieber:
      'Aus Ohligs und Aufderhöhe sind Sie für die Gelbfieberimpfung in rund 15 Minuten bei uns, aus der Solinger Innenstadt in rund 20.',
    lohnt: 'Aus Ohligs und Aufderhöhe ist Richrath eine Viertelstunde Fahrt entfernt; so passt der Termin auch nach Feierabend oder an einen Samstag.',
    faq: [
      {
        q: 'Wie komme ich ohne Auto aus Solingen zu Ihnen?',
        a: 'Mit dem Bus 791 ab Solingen Hauptbahnhof bis Langenfeld Rathaus, weiter mit der 790 oder 785, rund 40 Minuten. Aus der Innenstadt fahren Sie vorher mit der 681 zum Hauptbahnhof.',
      },
      {
        q: 'Wie komme ich aus Wald oder Höhscheid zu Ihnen?',
        a: 'Mit dem Auto in rund 20 Minuten, aus Höhscheid über die B 229. Mit dem Bus geht es aus Wald mit der 682 zum Hauptbahnhof und weiter mit der 791 in rund einer Stunde; aus Höhscheid dauert es mit Bus und Bahn 75 Minuten und länger.',
      },
      {
        q: 'Wie weit ist es aus Solingen bis zur Gelbfieberimpfung bei Ihnen?',
        a: 'Aus Aufderhöhe und dem Solinger Westen sind Sie bei uns in Richrath in rund 15 Minuten, aus der Innenstadt in rund 20.',
      },
    ],
    cta: {
      title: 'Reiseimpfung für Solingen: Termin buchen',
      lead: 'Aus Ohligs und Aufderhöhe in rund 15 Minuten bei uns in Richrath, auch abends und samstags.',
      note: 'Ab Solingen Hauptbahnhof mit dem Bus 791 bis Langenfeld Rathaus.',
    },
    quellen: { oepnv: 'Solingen Hauptbahnhof, Rathaus, Aufderhöhe, Wald und Höhscheid', routen: 'Ohligs, Aufderhöhe, Rathaus Mitte, Wald und Höhscheid' },
    kopfbild: terrassen,
  },
  {
    slug: 'reiseimpfung-leichlingen',
    name: 'Leichlingen',
    langName: 'Leichlingen',
    description:
      'Reiseimpfung und Gelbfieberimpfung für Leichlingen: Praxis in Langenfeld-Richrath, 7,3 km vom Rathaus, mit dem Auto über die L 288 rund 15 Minuten.',
    lead: 'Vom Leichlinger Rathaus sind es 7,3 Kilometer über die Immigrather Straße bis zu unserer Praxis in Langenfeld-Richrath. Dort beraten wir vor der Reise, impfen und tragen die Gelbfieberimpfung in den internationalen Impfausweis ein.',
    einstieg: [
      'Leichlingen und Langenfeld sind Nachbarn. Über die L 288 und die Bergische Landstraße fahren Sie aus der Innenstadt in einer Viertelstunde nach Richrath, aus Witzhelden über die L 294 in rund 25 Minuten.',
      'Ob Familienurlaub in den Tropen, Rundreise oder Arbeitsaufenthalt: Wir prüfen Ihren Impfausweis, besprechen, was für Ihre Reise sinnvoll ist, und geben Ihnen den Plan schriftlich mit.',
    ],
    auto: [
      { von: 'Leichlingen Rathaus', km: '7,3', minuten: 15, ueber: 'die Moltkestraße, die Immigrather Straße (L 288) und die Bergische Landstraße' },
      { von: 'Bahnhof Leichlingen', km: '6,6', minuten: 15, ueber: 'die Hochstraße, die Immigrather Straße und die Bergische Landstraße' },
      { von: 'Witzhelden', km: '15,3', minuten: 25, ueber: 'die L 294 durch Wilhelmstal und die Reusrather Straße' },
    ],
    rad: 'Mit dem Fahrrad sind es vom Rathaus 8,7 Kilometer und vom Bahnhof 8,4 Kilometer. Aus Witzhelden ist die Radroute 15,1 Kilometer lang.',
    oepnv: [
      {
        von: 'Ab Busbahnhof (Rathaus)',
        text: 'Bus 694 bis Solingen Landwehr, dort in die 791 bis Langenfeld Rathaus und weiter mit der 790 bis Querstraße. Insgesamt rund 50 Minuten.',
      },
      {
        von: 'Vom Bahnhof Leichlingen',
        text: 'Dieselbe 694 hält auch am Bahnhof: werktags rund 45 Minuten bis zur Praxis, samstags wegen des längeren Umstiegs in Landwehr rund eine Stunde.',
      },
      {
        von: 'Über Opladen oder Köln-Mülheim',
        text: 'Mit dem Bus 253 und der 206 über Opladen oder mit dem RB48 nach Köln-Mülheim und der S6 zurück nach Langenfeld, jeweils 65 bis 75 Minuten.',
      },
      {
        von: 'Aus Witzhelden',
        text: 'Mit Bus und Bahn sind Sie rund anderthalb Stunden unterwegs; mit dem Auto sind es über die L 294 rund 25 Minuten.',
      },
    ],
    gelbfieber: 'Aus Leichlingen fahren Sie für die Gelbfieberimpfung rund eine Viertelstunde bis zu uns nach Richrath.',
    lohnt: 'Aus Leichlingen sind Sie mit dem Auto in einer Viertelstunde bei uns, auch zu Terminen am Abend oder am Samstag.',
    faq: [
      {
        q: 'Wie komme ich ohne Auto aus Leichlingen zu Ihnen?',
        a: 'Mit dem Bus 694 bis Solingen Landwehr, weiter mit dem Bus 791 bis Langenfeld Rathaus und der 790 bis Querstraße. Ab dem Busbahnhof rund 50 Minuten, ab dem Bahnhof werktags rund 45.',
      },
      {
        q: 'Wie komme ich aus Witzhelden hin?',
        a: 'Am einfachsten mit dem Auto über die L 294, rund 25 Minuten für 15,3 Kilometer. Mit Bus und Bahn sind Sie aus Witzhelden rund anderthalb Stunden unterwegs.',
      },
      {
        q: 'Wann gibt es Termine für die Gelbfieberimpfung?',
        a: 'Bei uns in Richrath gibt es Termine nach Vereinbarung, auch am Abend und am Samstag. Der Impfstoff ist vorrätig.',
      },
    ],
    cta: {
      title: 'Reiseimpfung für Leichlingen: Termin buchen',
      lead: 'Aus Leichlingen in rund 15 Minuten bei uns in Richrath, auch abends und samstags.',
      note: 'Ohne Auto: Bus 694 bis Solingen Landwehr, dann 791 und 790.',
    },
    quellen: { oepnv: 'Busbahnhof und Bahnhof Leichlingen sowie Witzhelden', routen: 'Rathaus, Bahnhof und Witzhelden' },
    kopfbild: pflaster,
  },
  {
    // Sechste Seite (Leitsitzung, 05.12.2026 nachts): Benrath, Garath, Hellerhof,
    // Urdenbach, Reisholz. Fahrplan nach dem Wechsel am 13. 12. abgefragt
    // (15. und 19. 12.); die Auskunft lieferte dieselben Verbindungen wie am 8. 12.
    slug: 'reiseimpfung-duesseldorf-sued',
    name: 'Düsseldorf-Süd',
    langName: 'Düsseldorf-Süd',
    aus: 'dem Düsseldorfer Süden',
    fuer: 'den Düsseldorfer Süden',
    description:
      'Reiseimpfung und Gelbfieberimpfung für den Düsseldorfer Süden: Praxis in Langenfeld-Richrath, aus Hellerhof 4,3 km, ab Reisholz mit dem Bus 785 ohne Umsteigen.',
    lead: 'Aus Hellerhof sind es 4,3 Kilometer bis zu unserer Praxis in Langenfeld-Richrath, aus Garath 5,5 und vom Benrather Marktplatz 9,9. Wer aus Benrath, Garath, Hellerhof, Urdenbach oder Reisholz verreist, bekommt bei uns Beratung, Impfungen und den Eintrag in den internationalen Impfausweis.',
    einstieg: [
      'Der Düsseldorfer Süden grenzt an Langenfeld. Aus Hellerhof und Garath fahren Sie über die Frankfurter Straße, die Düsseldorfer Straße und die Berghausener Straße nach Richrath, aus Benrath und Reisholz führt die Route über die A 59.',
      'Vor einer Fernreise, einer Rundreise oder einem längeren Aufenthalt im Ausland prüfen wir Ihren Impfausweis und besprechen, welche Impfungen für Ihr Ziel empfohlen sind. Mit vorrätigem Impfstoff impfen wir direkt im Termin.',
    ],
    auto: [
      { von: 'Hellerhof (Ortsmitte)', km: '4,3', minuten: 10, ueber: 'die Frankfurter Straße, die Düsseldorfer Straße (L 219) und die Berghausener Straße' },
      { von: 'Garath (Ortsmitte)', km: '5,5', minuten: 10, ueber: 'die Frankfurter Straße, die Düsseldorfer Straße (L 219) und die Berghausener Straße' },
      { von: 'Urdenbach', km: '8,6', minuten: 15, ueber: 'die Südallee, die Koblenzer Straße und die L 219' },
      { von: 'Benrather Marktplatz', km: '9,9', minuten: 15, ueber: 'die Münchener Straße, die Frankfurter Straße (B 228), die A 59 und die Berghausener Straße' },
      { von: 'Reisholz', km: '12,7', minuten: 15, ueber: 'die Paul-Thomas-Straße, die Münchener Straße, die B 228 und die A 59' },
    ],
    autoHinweis: 'Aus Hellerhof, Garath und Urdenbach kommen Sie ohne Autobahn nach Richrath.',
    rad: 'Mit dem Fahrrad sind es aus Hellerhof 4,5 Kilometer und aus Garath 5,6. Aus Urdenbach ist die Radroute 8,8 Kilometer lang, vom Benrather Marktplatz 9,3 und aus Reisholz 12,1 Kilometer.',
    oepnv: [
      {
        von: 'Ab S-Bahnhof Benrath',
        text: 'S6 Richtung Köln, werktags und samstags alle 20 Minuten, bis Langenfeld (Rheinland). Dort steigen Sie in die 790 bis Querstraße oder die 785 bis Bahnstraße um; zusammen rund 40 Minuten. Vom Benrather Marktplatz kommen etwa zehn Minuten Fußweg zum Bahnhof dazu.',
      },
      {
        von: 'Aus Reisholz',
        text: 'Bus 785 ab S-Bahnhof Reisholz ohne Umsteigen bis Winkelsweg, werktags und samstags alle 20 Minuten. Die Fahrt dauert gut eine halbe Stunde, ab der Ortsmitte mit Fußweg rund 45 Minuten.',
      },
      {
        von: 'Aus Garath und Hellerhof',
        text: 'S6 ab Garath oder Hellerhof bis Langenfeld (Rheinland) und weiter mit der 790 oder 785, rund 35 bis 40 Minuten. Außerdem fährt der Schnellbus SB57 ab Hellerhof und Garath (Ostseite) bis Langenfeld Turnerstraße, werktags alle 20 und samstags alle 30 Minuten; dort nehmen Sie die 785 ab Stadtgalerie bis Bahnstraße.',
      },
      {
        von: 'Aus Urdenbach',
        text: 'Bus 730 ab Tübinger Straße alle 20 Minuten zum S-Bahnhof Benrath, dann mit der S6 weiter. Werktags sind Sie 50 bis 60 Minuten unterwegs, samstags rund eine Stunde.',
      },
    ],
    gelbfieber:
      'Aus Hellerhof und Garath sind Sie für die Gelbfieberimpfung in rund zehn Minuten bei uns, aus Benrath, Urdenbach und Reisholz in rund einer Viertelstunde.',
    lohnt: 'Mit der S6 oder dem Bus 785 erreichen Sie Richrath aus dem Düsseldorfer Süden, ohne durch die Düsseldorfer Innenstadt zu müssen.',
    faq: [
      {
        q: 'Wo bekomme ich im Düsseldorfer Süden Reiseimpfungen, ohne in ein Impfzentrum in der Innenstadt zu fahren?',
        a: 'In unserer Reisepraxis in Langenfeld-Richrath, direkt hinter der Stadtgrenze. Beratung und Impfung gehören bei uns zusammen, und die gängigen Reiseimpfstoffe sind in der Regel vorrätig. Den Termin suchen Sie sich online aus, auch am Abend oder am Samstag.',
      },
      {
        q: 'Wie komme ich ohne Auto aus Benrath zu Ihnen?',
        a: 'Mit der S6 ab Benrath alle 20 Minuten nach Langenfeld (Rheinland) und dort mit der 790 bis Querstraße oder der 785 bis Bahnstraße. Ab dem S-Bahnhof Benrath sind Sie rund 40 Minuten unterwegs.',
      },
      {
        q: 'Gibt es eine Busverbindung ohne Umsteigen?',
        a: 'Ja, ab Reisholz. Der Bus 785 fährt vom S-Bahnhof Reisholz ohne Umsteigen bis zur Haltestelle Winkelsweg, werktags und samstags alle 20 Minuten; von dort sind es wenige Gehminuten.',
      },
      {
        q: 'Wie lange fahre ich aus Hellerhof oder Garath mit dem Auto?',
        a: 'Rund zehn Minuten, ohne Verkehr gerechnet: aus Hellerhof 4,3 Kilometer, aus Garath 5,5 Kilometer, jeweils über die Düsseldorfer Straße und die Berghausener Straße.',
      },
    ],
    cta: {
      title: 'Reiseimpfung für den Düsseldorfer Süden: Termin buchen',
      lead: 'Aus Hellerhof und Garath in rund zehn Minuten bei uns in Richrath, auch abends und samstags.',
      note: 'Ohne Umsteigen: Bus 785 ab S-Bahnhof Reisholz bis Winkelsweg.',
    },
    quellen: {
      oepnv: 'Benrather Marktplatz, S-Bahnhof Benrath, Garath, Hellerhof, Urdenbach und Reisholz',
      routen: 'Benrather Marktplatz, S-Bahnhof Benrath, Garath, Hellerhof, Urdenbach und Reisholz',
    },
    fahrplan: 'Dienstag, 15., und Samstag, 19. Dezember 2026 (nach dem Fahrplanwechsel am 13. Dezember), jeweils ab 10 Uhr',
    kopfbild: terrassen,
  },
];

export function stadtPfad(slug: string): string {
  return `${STADT_PFAD}/${slug}`;
}

/**
 * Verweise auf die Stadtseiten für die Leistungsseiten Reiseimpfungen und
 * Gelbfieberimpfung (Abschnitt „Aus Monheim, Hilden und der Umgebung“). Nur die
 * deutschen Vorlagen geben sie aus.
 */
export function stadtVerweise(art: 'reise' | 'gelbfieber'): RelatedLink[] {
  const vor = art === 'reise' ? 'Reiseimpfung für' : 'Gelbfieberimpfung für';
  return staedte.map((s) => {
    const text = `${vor} ${s.fuer ?? s.langName}`;
    const label: Localized = { de: text, en: text };
    return { label, path: stadtPfad(s.slug) };
  });
}

/** Terminarten aus termin.ts: Beträge und Dauer nur von dort. */
const termin = (id: string) => bookingPage.appointmentTypes.items.find((t) => t.id === id);
export const stadtTermine = {
  beratung: termin('beratung'),
  gelbfieber: termin('gelbfieber'),
};

/** Buchungsarten der Praxissoftware (wie auf den Leistungsseiten). */
export const BUCHUNG_BERATUNG = 'vollberatung';
export const BUCHUNG_GELBFIEBER = 'gelbfieber';
