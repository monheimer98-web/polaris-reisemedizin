/**
 * Informationsarchitektur / Navigation.
 *
 * `path` ist immer der logische (deutsche) Pfad ohne Locale-Präfix.
 * Die lokalisierte URL wird über getLocalizedPath(path, lang) gebildet;
 * englische Seiten liegen unter /en/<gleicher-slug>.
 * `labelKey` verweist auf einen Schlüssel im i18n-Wörterbuch (src/i18n/ui.ts).
 */
import { GUTSCHEIN_IM_ANGEBOT, NACHWEISE_IM_ANGEBOT } from '../data/ausland/stand';
import { laborprofileSichtbar } from '../data/labor/schalter';
import { sprechstundeSichtbar } from '../data/praevention/sprechstunde';

export interface NavItem {
  labelKey: string;
  path: string;
  children?: NavItem[];
  /**
   * Gliederung des Untermenüs unter kurzen Überschriften. Ist sie gesetzt, zeigt die Kopfzeile
   * die Gruppen (am Desktop nebeneinander); `children` bleibt die flache Liste der Leistungen
   * für die Fußzeile.
   */
  groups?: NavGroup[];
  /** Verweise in der Fußzeile des gegliederten Untermenüs (zum Beispiel der Ablauf). */
  more?: NavItem[];
  /**
   * Verweis in die andere Themenwelt: wird in deren Farbe und mit Punkt gezeigt
   * (zum Beispiel „Leistungen der Prävention“ im Menü der Reisemedizin).
   */
  tone?: 'reise' | 'praevention';
  /** Nur bei genau diesem Pfad (oder einem aktiven Unterpunkt) als aktiv markieren. */
  exact?: boolean;
}

export interface NavGroup {
  labelKey: string;
  items: NavItem[];
  /**
   * Gruppe aus der anderen Themenwelt (05.12.2026: die Prävention im Menü „Leistungen“).
   * Am Desktop steht sie als salbeigrünes Band unter den Spalten, am Handy als eigene,
   * grün markierte Gruppe; `path` ist die Startseite dieses Bereichs.
   */
  tone?: 'praevention';
  path?: string;
}

/**
 * Menü ohne bestimmte Seiten (samt Unterseiten), z. B. auf der Zielseite der Haar-Anzeigen
 * ohne die Seite Haarsprechstunde (W13). Leere Untermenüs und Gruppen fallen weg.
 */
export function ohnePfade(items: NavItem[], pfade: string[] = []): NavItem[] {
  if (pfade.length === 0) return items;
  const weg = (pfad: string) => pfade.some((p) => pfad === p || pfad.startsWith(`${p}/`));
  return items
    .filter((item) => !weg(item.path))
    .map((item) => ({
      ...item,
      ...(item.children ? { children: ohnePfade(item.children, pfade) } : {}),
      ...(item.more ? { more: ohnePfade(item.more, pfade) } : {}),
      ...(item.groups
        ? { groups: item.groups.map((g) => ({ ...g, items: ohnePfade(g.items, pfade) })).filter((g) => g.items.length > 0) }
        : {}),
    }));
}

/** Angebote der Prävention für das Menü „Leistungen“ der Reisemedizin. */
const preventionServiceGroup: NavGroup = {
  labelKey: 'nav.servicesPrevention',
  tone: 'praevention',
  path: '/praevention',
  items: [
    { labelKey: 'nav.pvBloodCheckup', path: '/praevention/blut-check-up' },
    { labelKey: 'nav.pvCheck', path: '/praevention/gesundheitscheck' },
    { labelKey: 'nav.pvLab', path: '/praevention/laborwerte-check' },
    { labelKey: 'nav.pvWeightLong', path: '/praevention/gewicht-und-stoffwechsel' },
    { labelKey: 'nav.pvHairLong', path: '/praevention/haare' },
    ...(sprechstundeSichtbar ? [{ labelKey: 'nav.pvConsult' as const, path: '/praevention/sprechstunde' }] : []),
  ],
};

/**
 * Anlässe für einen Auslandsaufenthalt. Sie stehen im Menü „Ausland" und zusätzlich als letzte
 * Gruppe im Menü „Leistungen", damit dort sichtbar ist, dass die Praxis das anbietet.
 */
export const abroadOccasions: NavItem[] = [
  { labelKey: 'nav.abroadYear', path: '/ausland/auslandsjahr' },
  { labelKey: 'nav.abroadAuPair', path: '/ausland/au-pair' },
  { labelKey: 'nav.abroadWorkTravel', path: '/ausland/work-and-travel' },
  { labelKey: 'nav.abroadStudy', path: '/ausland/auslandssemester' },
];

/** Pilgerreisen: nur im Menü „Ausland" und als Verweis auf der Leistungsübersicht, nicht im Menü „Leistungen". */
export const abroadPilgrimage: NavItem = { labelKey: 'nav.abroadPilgrimage', path: '/ausland/pilgerreisen' };

/**
 * Menü „Leistungen": alles, was die Praxis anbietet, unter kurzen Überschriften.
 * Die Bescheinigungen liegen technisch unter /ausland, sind aber Leistungen und stehen deshalb hier;
 * diese Gruppe hängt an NACHWEISE_IM_ANGEBOT. Dahinter folgt im Menü die Gruppe mit den Anlässen.
 */
const serviceGroups: NavGroup[] = [
  {
    labelKey: 'nav.groupAdvice',
    items: [
      { labelKey: 'nav.consultation', path: '/leistungen/reiseberatung' },
      { labelKey: 'nav.malaria', path: '/leistungen/malaria' },
      { labelKey: 'nav.altitude', path: '/leistungen/hoehenmedizin' },
    ],
  },
  {
    labelKey: 'nav.groupVaccinations',
    items: [
      { labelKey: 'nav.travelVaccinations', path: '/leistungen/reiseimpfungen' },
      { labelKey: 'nav.yellowFeverVaccination', path: '/leistungen/gelbfieberimpfung' },
      { labelKey: 'nav.fsmeVaccination', path: '/leistungen/fsme-impfung' },
      { labelKey: 'nav.hpvVaccination', path: '/leistungen/hpv-impfung-erwachsene' },
      { labelKey: 'nav.shinglesVaccination', path: '/leistungen/guertelrose-impfung' },
    ],
  },
  ...(NACHWEISE_IM_ANGEBOT
    ? [
        {
          labelKey: 'nav.groupCertificates',
          items: [
            { labelKey: 'nav.certVaccination', path: '/ausland/nachweise' },
            { labelKey: 'nav.certVisa', path: '/ausland/gesundheitszeugnis-visum' },
            { labelKey: 'nav.certFlight', path: '/ausland/flug-kreuzfahrt-attest' },
          ],
        },
      ]
    : []),
];

export const primaryNav: NavItem[] = [
  {
    labelKey: 'nav.services',
    path: '/leistungen',
    groups: [...serviceGroups, { labelKey: 'nav.groupAbroad', items: abroadOccasions }, preventionServiceGroup],
    children: serviceGroups.flatMap((group) => group.items),
    more: [{ labelKey: 'nav.process', path: '/ablauf' }],
  },
  {
    labelKey: 'nav.diseases',
    path: '/krankheitsbilder',
    children: [
      { labelKey: 'nav.yellowFever', path: '/krankheitsbilder/gelbfieber' },
      { labelKey: 'nav.dengue', path: '/krankheitsbilder/dengue' },
      { labelKey: 'nav.chikungunya', path: '/krankheitsbilder/chikungunya' },
      { labelKey: 'nav.fsme', path: '/krankheitsbilder/fsme' },
      { labelKey: 'nav.hepatitisA', path: '/krankheitsbilder/hepatitis-a' },
      { labelKey: 'nav.hepatitisB', path: '/krankheitsbilder/hepatitis-b' },
      { labelKey: 'nav.typhus', path: '/krankheitsbilder/typhus' },
      { labelKey: 'nav.rabies', path: '/krankheitsbilder/tollwut' },
      { labelKey: 'nav.japaneseEncephalitis', path: '/krankheitsbilder/japanische-enzephalitis' },
      { labelKey: 'nav.meningococcal', path: '/krankheitsbilder/meningokokken' },
      { labelKey: 'nav.cholera', path: '/krankheitsbilder/cholera' },
      { labelKey: 'nav.riskAreas', path: '/risikogebiete' },
    ],
  },
  {
    labelKey: 'nav.destinations',
    path: '/reiseziele',
    children: [
      { labelKey: 'nav.destAfrica', path: '/reiseziele/afrika' },
      { labelKey: 'nav.destAsia', path: '/reiseziele/asien' },
      { labelKey: 'nav.destLatinAmerica', path: '/reiseziele/lateinamerika' },
      { labelKey: 'nav.destMiddleEast', path: '/reiseziele/naher-osten-nordafrika' },
      { labelKey: 'nav.destEurope', path: '/reiseziele/europa' },
      { labelKey: 'nav.destOceania', path: '/reiseziele/ozeanien' },
    ],
  },
  {
    labelKey: 'nav.abroad',
    path: '/ausland',
    children: [
      ...abroadOccasions,
      abroadPilgrimage,
      ...(NACHWEISE_IM_ANGEBOT ? [{ labelKey: 'nav.abroadCertificates', path: '/ausland/nachweise' }] : []),
      ...(GUTSCHEIN_IM_ANGEBOT ? [{ labelKey: 'nav.voucher', path: '/gutschein' }] : []),
    ],
  },
  { labelKey: 'nav.costs', path: '/kosten' },
  { labelKey: 'nav.business', path: '/unternehmen' },
  { labelKey: 'nav.team', path: '/team' },
  { labelKey: 'nav.contact', path: '/kontakt' },
];

/**
 * Footer-Spalte „Information" — kuratierte Sekundärlinks (inkl. FAQ, das bewusst
 * nicht in der Hauptnavigation steht, um die Kopfzeile schlank zu halten).
 * Risikogebiete erscheint im Footer bereits über die Krankheitsbilder-Kinder.
 */
export const footerInfoNav: NavItem[] = [
  { labelKey: 'nav.process', path: '/ablauf' },
  { labelKey: 'nav.abroad', path: '/ausland' },
  ...(GUTSCHEIN_IM_ANGEBOT ? [{ labelKey: 'nav.voucher', path: '/gutschein' }] : []),
  { labelKey: 'nav.destinations', path: '/reiseziele' },
  { labelKey: 'nav.guides', path: '/ratgeber' },
  { labelKey: 'nav.travelTips', path: '/reisetipps' },
  { labelKey: 'nav.travelKit', path: '/reiseapotheke' },
  { labelKey: 'nav.costs', path: '/kosten' },
  { labelKey: 'nav.business', path: '/unternehmen' },
  { labelKey: 'nav.team', path: '/team' },
  { labelKey: 'nav.faq', path: '/faq' },
];

/** Pfade für den Footer (Rechtliches). */
export const legalNav: NavItem[] = [
  { labelKey: 'nav.imprint', path: '/impressum' },
  { labelKey: 'nav.privacy', path: '/datenschutz' },
];

/**
 * Menü der Themenwelt „Prävention" (eigene Kopfzeile unter /praevention und auf
 * Präventions-Ratgebern). Wie in der Reisemedizin steht „Leistungen“ vorn; darin
 * die Angebote und der Weg zu den Leistungen der Reisemedizin. Feste Pfade; Haare
 * erscheint erst, wenn das Angebot in den Daten steht.
 */
export function preventionNav(hatHaare: boolean): NavItem[] {
  return [
    {
      labelKey: 'nav.services',
      path: '/praevention',
      exact: true,
      children: [
        { labelKey: 'nav.pvBloodCheckup', path: '/praevention/blut-check-up' },
        { labelKey: 'nav.pvCheck', path: '/praevention/gesundheitscheck' },
        { labelKey: 'nav.pvLab', path: '/praevention/laborwerte-check' },
        { labelKey: 'nav.pvWeightLong', path: '/praevention/gewicht-und-stoffwechsel' },
        ...(hatHaare ? [{ labelKey: 'nav.pvHairLong', path: '/praevention/haare' }] : []),
        ...(sprechstundeSichtbar ? [{ labelKey: 'nav.pvConsult' as const, path: '/praevention/sprechstunde' }] : []),
        { labelKey: 'nav.servicesTravel', path: '/leistungen', tone: 'reise' as const },
      ],
    },
    {
      labelKey: 'nav.pvKnowledge',
      path: '/ratgeber/blutwerte-erklaert',
      children: [
        { labelKey: 'nav.pvBloodDraw', path: '/ratgeber/blut-abnehmen-lassen' },
        { labelKey: 'nav.pvBloodValues', path: '/ratgeber/blutwerte-erklaert' },
        ...(laborprofileSichtbar ? [{ labelKey: 'nav.pvBloodTopics', path: '/bluttest' }] : []),
        { labelKey: 'nav.pvBloodCount', path: '/ratgeber/grosses-blutbild-kosten' },
        { labelKey: 'nav.pvVitaminD', path: '/ratgeber/vitamin-d-test-beim-arzt' },
        { labelKey: 'nav.pvLpa', path: '/ratgeber/lipoprotein-a' },
        ...(hatHaare
          ? [
              { labelKey: 'nav.pvHairWhatToDo', path: '/ratgeber/haarausfall-was-tun' },
              { labelKey: 'nav.pvHairCauses', path: '/ratgeber/haarausfall-ursachen' },
              { labelKey: 'nav.pvHairDoctor', path: '/ratgeber/haarausfall-welcher-arzt' },
            ]
          : []),
      ],
    },
    { labelKey: 'nav.costs', path: '/praevention/kosten' },
    { labelKey: 'nav.team', path: '/team' },
    { labelKey: 'nav.contact', path: '/kontakt' },
  ];
}

/** Buchungs-Route (CTA). */
export const BOOKING_PATH = '/termin';

/**
 * Blut-Check-up (seit 26.12.2026): Die Praxissoftware führt ihn nicht als Terminart mit `art=`,
 * sondern auf einer eigenen Buchungsseite (/buchung/check-up: Paket, Zusätze, Morgentermin).
 * Auf der Website steht dafür diese Kennung an der Stelle der Terminart; `bookingHref` macht
 * daraus die Adresse der Buchungsseite.
 */
export const CHECKUP_ART = 'check-up';
/** Pfad der Buchungsseite des Blut-Check-ups in der Praxissoftware. */
export const CHECKUP_BUCHUNGSPFAD = '/buchung/check-up';

/**
 * Adresse eines Buchungsknopfs. Mit fester Buchungs-URL geht jeder Knopf direkt in die
 * Online-Buchung, im selben Tab (Agentur-Prüfung 05.12.2026, W1: höchstens zwei Tipper bis
 * zum Kalender): `bereich=praevention` öffnet dort die Prävention, `art=` wählt die Terminart
 * vor und springt zum Kalender. Ohne feste URL (Vorschau-Builds) bleibt es bei der
 * Terminseite; /termin und /praevention/termin bleiben für die Suche und für Anrufe.
 */
export function bookingHref(terminPfad: string, bookingType?: string, embedUrl = '', bereich?: 'praevention'): string {
  if (bookingType === CHECKUP_ART) {
    // Eigene Buchungsseite; ohne feste Buchungs-URL (Vorschau-Builds) die Terminseite ohne Vorwahl.
    try {
      return embedUrl ? `${new URL(embedUrl).origin}${CHECKUP_BUCHUNGSPFAD}` : terminPfad;
    } catch {
      return terminPfad;
    }
  }
  if (embedUrl) {
    try {
      const query = [bereich ? `bereich=${bereich}` : '', bookingType ? `art=${encodeURIComponent(bookingType)}` : ''].filter(Boolean).join('&');
      return `${new URL(embedUrl).origin}/buchung${query ? `?${query}` : ''}`;
    } catch {
      // ungültige URL im Build: Terminseite nehmen
    }
  }
  return terminPfad + (bookingType ? `?art=${bookingType}` : '');
}

/**
 * Terminart für Reise-Seiten ohne eigene Terminart (W1): Länder-, Krankheits- und
 * Reise-Ratgeberseiten führen in die Reiseberatung, alles rund um Gelbfieber in die
 * Gelbfieberimpfung. Andere Seiten öffnen die Buchung ohne Vorwahl.
 */
export function reiseStandardTerminart(logischerPfad: string): string | undefined {
  const pfad = logischerPfad.replace(/\/+$/, '');
  const hub = pfad.split('/')[1] ?? '';
  if (!['reiseziele', 'krankheitsbilder', 'ratgeber'].includes(hub) || pfad === `/${hub}`) return undefined;
  return pfad.includes('gelbfieber') ? 'gelbfieber' : 'vollberatung';
}
