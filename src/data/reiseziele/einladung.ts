/**
 * Einladender Einstieg und Abschluss der Länderseiten (07.12.2026, Nicki):
 * Die Anzeigen führen bei Suchen wie „Impfungen Thailand“ direkt auf die
 * Länderseiten. Ganz oben steht deshalb, dass wir in Ruhe beraten, gemeinsam
 * klären, was jemand braucht und ob er überhaupt etwas braucht, dass im Termin
 * auch alles andere rund um die Reise Platz hat und dass man direkt online
 * bucht. Keine Aussage, welche Impfung jemand braucht; keine Markennamen.
 * Titel, Beschreibung, H1 und Fachinhalte der Seiten bleiben unverändert.
 */
import type { Locale } from '../../config/site';
import type { Localized } from '../types';
import type { DestinationCountry } from './laender';

/** Ziel mit Präposition, wo „nach <Name>“ / „to <Name>“ nicht passt. */
const ziel: Record<string, Localized> = {
  'indonesien-bali': { de: 'nach Bali oder Indonesien', en: 'to Bali or Indonesia' },
  'tansania-sansibar': { de: 'nach Tansania und Sansibar', en: 'to Tanzania and Zanzibar' },
  philippinen: { de: 'auf die Philippinen', en: 'to the Philippines' },
  'dominikanische-republik': { de: 'in die Dominikanische Republik', en: 'to the Dominican Republic' },
};

/** Malariafreie Länder (Sri Lanka WHO 2016, Ägypten WHO 2024, Japan, Australien, Mauritius): Mückenschutz statt Malaria-Schutz. */
const mueckenschutz: Localized = { de: 'Mückenschutz', en: 'protection against mosquitoes' };
const schutz: Record<string, Localized> = {
  'sri-lanka': mueckenschutz,
  aegypten: mueckenschutz,
  japan: mueckenschutz,
  australien: mueckenschutz,
  mauritius: mueckenschutz,
};

export interface LaenderEinladung {
  /** Kopf: Frage und zwei Sätze direkt unter der Überschrift, darunter der Buchungsknopf. */
  frage: string;
  text: string;
  /** Abschlussband am Ende der Seite. */
  abschluss: { title: string; lead: string };
}

export function laenderEinladung(country: DestinationCountry, lang: Locale): LaenderEinladung {
  const nach = ziel[country.slug]?.[lang] ?? (lang === 'de' ? `nach ${country.name.de}` : `to ${country.name.en}`);
  const malaria = schutz[country.slug]?.[lang] ?? (lang === 'de' ? 'Malaria-Schutz' : 'malaria protection');
  if (lang === 'de') {
    return {
      frage: `Sie reisen ${nach}?`,
      text: `Wir besprechen mit Ihnen in Ruhe, welche Impfungen für Ihre Route sinnvoll sind und ob Sie überhaupt etwas brauchen. Dazu ${malaria}, Reiseapotheke und alles, was Sie sonst zur Reise wissen möchten. Unsere Praxis liegt in Langenfeld-Richrath, zwischen Düsseldorf und Köln. Ihren Termin buchen Sie direkt online, auch abends und samstags.`,
      abschluss: {
        title: `Gut vorbereitet ${nach}`,
        lead: 'Wir besprechen mit Ihnen in Ruhe, was für Ihre Route sinnvoll ist, und nehmen uns Zeit für alle Fragen rund um die Reise. Buchen Sie online den Tag und die Uhrzeit, die Ihnen passen, auch abends oder samstags.',
      },
    };
  }
  return {
    frage: `Travelling ${nach}?`,
    text: `We take the time to discuss with you which vaccinations make sense for your route and whether you need any at all. Plus ${malaria}, your travel first-aid kit and anything else you would like to know about your trip. Our practice is in Langenfeld-Richrath, between Düsseldorf and Cologne. Book your appointment directly online, including evenings and Saturdays.`,
    abschluss: {
      title: `Well prepared for your trip ${nach}`,
      lead: 'We take the time to discuss what makes sense for your route and to answer any questions about your trip. Book online on the day and at the time that suit you, including evenings and Saturdays.',
    },
  };
}
