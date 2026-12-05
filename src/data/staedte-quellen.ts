/**
 * Quellen der Seiten für die Nachbarstädte (/leistungen/reiseimpfung-<stadt>).
 * Eigene Datei, damit `sources.ts` sie einbinden kann, ohne `staedte.ts` (das
 * Termin- und Preisdaten lädt) mitzuziehen.
 */
import type { Source } from './sources';

const abruf = new Date('2026-12-05');

export const stadtQuellen = {
  magsGelbfieberListe: {
    publisher: 'Ministerium für Arbeit, Gesundheit und Soziales NRW (MAGS)',
    title: { de: 'Gelbfieber-Impfstellen in Nordrhein-Westfalen', en: 'Yellow fever vaccination centres in North Rhine-Westphalia' },
    url: 'https://www.mags.nrw/gelbfieber-impfung',
    retrieved: abruf,
    note: { de: 'Liste der zugelassenen Impfstellen, Stand September 2026', en: 'List of authorised centres, as of September 2026' },
  },
  vrrFahrplan: {
    publisher: 'Verkehrsverbund Rhein-Ruhr (VRR)',
    title: { de: 'Fahrplanauskunft', en: 'Journey planner' },
    url: 'https://www.vrr.de/de/fahrplanauskunft/',
    retrieved: abruf,
    note: {
      de: 'Verbindungen vom Rathaus bzw. Bahnhof zum Leipziger Weg 5, abgefragt für Dienstag, 8. Dezember 2026, ab 10 Uhr',
      en: 'Connections from the town hall or station to Leipziger Weg 5, queried for Tuesday 8 December 2026 from 10 am',
    },
  },
  osmRouting: {
    publisher: 'OpenStreetMap (OSRM für Auto, FOSSGIS-Routing für Fahrrad)',
    title: { de: 'Routenberechnung mit OpenStreetMap-Daten', en: 'Route calculation with OpenStreetMap data' },
    url: 'https://www.openstreetmap.org/directions',
    retrieved: abruf,
    note: {
      de: 'Strecke und Fahrzeit ohne Verkehr vom Rathaus bzw. Bahnhof; die Minuten auf den Seiten sind aufgerundet',
      en: 'Distance and driving time without traffic from the town hall or station; the minutes on the pages are rounded up',
    },
  },
} satisfies Record<string, Source>;
