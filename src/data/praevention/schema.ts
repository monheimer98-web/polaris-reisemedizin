/**
 * Strukturierte Daten (JSON-LD, schema.org) der Themenwelt Prävention.
 *
 * Ziel (Nicki, 20.11.2026): Wer bei Google oder einer KI nach Gesundheitscheck,
 * Blutwerten, Laboruntersuchung oder Haarausfall sucht, soll Polaris finden,
 * nicht nur bei Reiseimpfungen. Deshalb beschreibt jede Leistung sich hier selbst:
 * Art (Untersuchung, Test, Behandlung), Name, ein Satz und die Adresse ihrer Seite.
 * Dieselben Knoten nutzen der Praxis-Knoten (`availableService`), die Übersicht
 * /praevention (Liste der Angebote) und jede Angebotsseite (`about`).
 *
 * Nur Typen und Felder, die schema.org kennt; keine Preise (die Seiten nennen
 * Richtwerte mit „ca.“, ein fester Preis im Code wäre eine falsche Angabe).
 * Einzige Ausnahme seit 27.12.2026: der Blut-Check-up. Er ist ein festes Paket mit festem
 * Inhalt; sein Angebot (`praeventionZusatzSchema`) nennt die Beträge so gerundet wie Seite und
 * Buchungskarte, und im Text dazu steht „ca.“.
 */
import { site, SITE_URL, type Locale } from '../../config/site';
import { bookingHref, CHECKUP_ART } from '../../config/nav';
import { preventionOffers, preventionOnlineBooking, preventionPath } from './index';
import { haarePrp } from './angebote/haare';
import { blutCheckupName, blutCheckupUnterzeile, blutCheckupWerteImSatz, blutCheckupBetrag } from './angebote/blut-check-up';
import { blutCheckup } from './preise';

type Knoten = Record<string, unknown>;

/** Welche Art von Leistung ein Angebot ist (schema.org-Typ). */
const ART: Record<string, 'MedicalProcedure' | 'MedicalTest'> = {
  'blut-check-up': 'MedicalTest',
  gesundheitscheck: 'MedicalProcedure',
  'laborwerte-check': 'MedicalTest',
  'gewicht-und-stoffwechsel': 'MedicalProcedure',
  haare: 'MedicalProcedure',
};

export const PRP_PFAD = '/praevention/haare/prp';

/** Ohne Haarsprechstunde gibt es auch keine PRP-Seite. */
export const hatPrp = preventionOffers.some((o) => o.slug === 'haare');

/**
 * Alle Präventionsleistungen als schema.org-Knoten, in der Reihenfolge der
 * Website. `zuUrl` macht aus einem Pfad die volle Adresse in der Seitensprache.
 */
export function praeventionLeistungen(lang: Locale, zuUrl: (pfad: string) => string): Knoten[] {
  const angebote: Knoten[] = preventionOffers.map((o) => {
    const art = ART[o.slug] ?? 'MedicalProcedure';
    return {
      '@type': art,
      name: o.page.meta.title[lang],
      description: o.teaser[lang],
      url: zuUrl(preventionPath(o.slug)),
      ...(art === 'MedicalProcedure' ? { procedureType: 'https://schema.org/NoninvasiveProcedure' } : {}),
    };
  });
  const prp: Knoten[] = hatPrp
    ? [
        {
          '@type': 'MedicalTherapy',
          name: haarePrp.meta.title[lang],
          description:
            lang === 'de'
              ? 'Behandlung mit plättchenreichem Plasma aus dem eigenen Blut bei erblich bedingtem Haarausfall; der erste Termin beginnt mit einer Haarsprechstunde.'
              : 'Treatment with platelet-rich plasma from your own blood for inherited hair loss; the first appointment begins with a hair consultation.',
          url: zuUrl(PRP_PFAD),
        },
      ]
    : [];
  const tests: Knoten[] = [
    {
      '@type': 'MedicalTest',
      name: lang === 'de' ? 'Blutentnahme (Blutabnahme) und Blutuntersuchung ohne Überweisung' : 'Blood draw and blood tests without a referral',
      description:
        lang === 'de'
          ? 'Blutabnahme für Selbstzahler und Privatversicherte, auch am Abend und am Samstag, mit Blutuntersuchung im Labor und ärztlicher Einordnung der Werte.'
          : 'Blood draw for self-paying and privately insured patients, also in the evening and on Saturdays, with laboratory tests and a medical explanation of the results.',
      url: zuUrl('/ratgeber/blut-abnehmen-lassen'),
    },
    {
      '@type': 'MedicalTest',
      name: lang === 'de' ? 'Vitamin-D-Test' : 'Vitamin D test',
      description:
        lang === 'de'
          ? 'Bestimmung des Vitamin-D-Spiegels im Blut mit ärztlicher Einordnung.'
          : 'Measurement of the vitamin D level in the blood with a medical assessment.',
      url: zuUrl('/ratgeber/vitamin-d-test-beim-arzt'),
    },
    {
      '@type': 'MedicalTest',
      name: lang === 'de' ? 'Großes Blutbild' : 'Full blood count',
      description:
        lang === 'de'
          ? 'Großes Blutbild als Selbstzahlerleistung, mit Besprechung der Werte.'
          : 'Full blood count as a self-pay service, with a discussion of the results.',
      url: zuUrl('/ratgeber/grosses-blutbild-kosten'),
    },
  ];
  return [...angebote, ...prp, ...tests];
}

/** Hauptthema einer Angebotsseite (`about` der MedicalWebPage). */
export function praeventionThema(slug: string, lang: Locale, zuUrl: (pfad: string) => string): Knoten | undefined {
  return praeventionLeistungen(lang, zuUrl).find((k) => k.url === zuUrl(slug === 'prp' ? PRP_PFAD : preventionPath(slug)));
}

/**
 * Weitere Knoten einer Angebotsseite. Bisher nur der Blut-Check-up (27.12.2026): das Angebot als
 * `Service` mit Ort, Einzugsgebiet, den zwei buchbaren Möglichkeiten samt Betrag und dem direkten
 * Weg in die Buchung, damit Suchmaschinen und KI-Dienste Angebot, Preis, Ort und Buchungsweg
 * richtig wiedergeben. Beträge gerundet wie auf der Seite; „ca.“ steht in der Beschreibung.
 */
export function praeventionZusatzSchema(slug: string, lang: Locale, zuUrl: (pfad: string) => string): Knoten[] {
  if (slug !== 'blut-check-up' || !preventionOffers.some((o) => o.slug === slug)) return [];
  const de = lang === 'de';
  const seite = zuUrl(preventionPath(slug));
  const buchung = bookingHref(zuUrl('/praevention/termin'), CHECKUP_ART, preventionOnlineBooking ? site.booking.embedUrl : '', 'praevention');
  const angebot = (name: string, betrag: number, text: string): Knoten => ({
    '@type': 'Offer',
    name,
    price: Math.round(betrag),
    priceCurrency: 'EUR',
    description: text,
    url: buchung,
    availability: 'https://schema.org/InStock',
  });
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${seite}#angebot`,
      name: blutCheckupName[lang],
      alternateName: de ? 'Blutwerte checken lassen' : 'Blood test panel',
      serviceType: de ? 'Blutuntersuchung als festes Paket, ohne Überweisung' : 'Blood test as a fixed panel, without a referral',
      description: de
        ? `${blutCheckupUnterzeile.de} Immer dabei: ${blutCheckupWerteImSatz.de}. Online buchen, Blutabnahme am Morgen in Langenfeld, etwa eine Woche später schriftlicher Befundbericht; auf Wunsch Befundbesprechung in der Praxis oder am Telefon.`
        : `${blutCheckupUnterzeile.en} Always included: ${blutCheckupWerteImSatz.en}. Book online, blood sample in the morning in Langenfeld, written report about a week later; results discussion at the practice or by phone if you wish.`,
      url: seite,
      provider: { '@id': `${SITE_URL}/#practice` },
      areaServed: ['Langenfeld (Rheinland)', 'Monheim am Rhein', 'Hilden', 'Leverkusen', 'Solingen', 'Düsseldorf', 'Köln'].map((name) => ({ '@type': 'City', name })),
      offers: [
        angebot(
          de ? 'Blut-Check-up mit Befundbericht' : 'Blood check-up with written report',
          blutCheckup.bericht,
          de
            ? `${blutCheckupBetrag.bericht.de}, darin Blutabnahme, alle Laborwerte des Pakets und schriftlicher Befundbericht. Abrechnung nach GOÄ.`
            : `${blutCheckupBetrag.bericht.en}, including the blood sample, all lab values of the panel and the written report. Billed under the GOÄ.`,
        ),
        angebot(
          de ? 'Blut-Check-up mit Befundbericht und Befundbesprechung' : 'Blood check-up with written report and results discussion',
          blutCheckup.mitBesprechung,
          de
            ? `${blutCheckupBetrag.mitBesprechung.de}, dazu etwa 15 Minuten Befundbesprechung in der Praxis oder am Telefon. Abrechnung nach GOÄ.`
            : `${blutCheckupBetrag.mitBesprechung.en}, plus a results discussion of about 15 minutes at the practice or by phone. Billed under the GOÄ.`,
        ),
      ],
      potentialAction: {
        '@type': 'ReserveAction',
        name: de ? 'Blut-Check-up online buchen' : 'Book the blood check-up online',
        target: { '@type': 'EntryPoint', urlTemplate: buchung, inLanguage: 'de', actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'] },
      },
    },
  ];
}

/** Zusatz für die PRP-Seite: Gegenanzeigen aus dem Seitentext. */
export function prpGegenanzeigen(lang: Locale): string[] {
  const abschnitt = haarePrp.sections.find((s) => s.id === 'nicht-passend');
  return (abschnitt?.list?.[lang] ?? []).map((t) => t.replace(/[,.]$/, ''));
}

/** Themen, zu denen die Praxis Auskunft gibt (`knowsAbout` am Praxis-Knoten). */
export function praxisThemen(lang: Locale): string[] {
  return lang === 'de'
    ? [
        'Prävention',
        'Gesundheitscheck',
        'Blut-Check-up',
        'Blutwerte',
        'Blutabnahme',
        'Blutuntersuchung für Selbstzahler',
        'Laboruntersuchung',
        'Vitamin D',
        'Ferritin',
        'Blutbild',
        'Gewicht und Stoffwechsel',
        'Ernährung',
        'Gesund älter werden',
        'Haarausfall',
        'Haarsprechstunde',
        ...(hatPrp ? ['PRP bei Haarausfall'] : []),
        'Reisemedizin',
        'Reiseimpfungen',
        'Gelbfieberimpfung',
        'Malariaprophylaxe',
        'Impfungen für Erwachsene',
      ]
    : [
        'Prevention',
        'Health check-up',
        'Blood check-up',
        'Blood tests',
        'Blood draw',
        'Self-pay blood tests',
        'Laboratory tests',
        'Vitamin D',
        'Ferritin',
        'Blood count',
        'Weight and metabolism',
        'Nutrition',
        'Healthy ageing',
        'Hair loss',
        'Hair loss consultation',
        ...(hatPrp ? ['PRP for hair loss'] : []),
        'Travel medicine',
        'Travel vaccinations',
        'Yellow fever vaccination',
        'Malaria prevention',
        'Adult vaccinations',
      ];
}

/**
 * Beschreibung der Praxis im Praxis-Knoten (JSON-LD), auf jeder Seite gleich.
 * Vorher stand dort der Kurztext der jeweiligen Seite, auf der Startseite also
 * nur Reisemedizin. Suchmaschinen und KI-Dienste lesen hier, was die Praxis
 * insgesamt anbietet (Sichtbarkeit, 04.12.2026).
 */
export function praxisBeschreibung(lang: Locale): string {
  return lang === 'de'
    ? `Ärztliche Privatpraxis in Langenfeld (Rheinland) bei Düsseldorf: Gesundheitscheck, Blut-Check-up als festes Paket, Blutabnahme und Blutuntersuchung ohne Überweisung, Sprechstunde Ernährung, Gewicht und Stoffwechsel, Haarsprechstunde bei Haarausfall${hatPrp ? ' und PRP' : ''}; dazu Reisemedizin, Reiseimpfungen und staatlich zugelassene Gelbfieberimpfstelle. Für Selbstzahler und Privatversicherte, Termine online, auch am Abend und am Samstag.`
    : `Private medical practice in Langenfeld (Rhineland) near Düsseldorf: health check-ups, a blood check-up as a fixed panel, blood draws and blood tests without a referral, nutrition, weight and metabolism consultations, a hair loss consultation${hatPrp ? ' and PRP' : ''}; plus travel medicine, travel vaccinations and a state-approved yellow fever vaccination centre. For self-paying and privately insured patients, online booking, also evenings and Saturdays.`;
}
