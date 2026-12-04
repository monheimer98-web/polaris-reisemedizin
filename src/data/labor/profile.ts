/**
 * Laborprofile („Bluttest & Labor“): Seitenstruktur, noch OHNE Werte und Preise.
 *
 * Nicki, 04.12.2026 (über die Leitsitzung): Laborprofile, die man online ansehen
 * und auswählen kann, um dann direkt eine Blutabnahme zu buchen (Montag bis
 * Freitag 8 bis 9 Uhr), dazu der Weg „erst besprechen, was sinnvoll ist“.
 * Leitgedanke: Wir stellen Leistungen individuell zusammen – man lässt sich
 * beraten, welches Profil passt, oder wählt selbst.
 *
 * Arbeitsteilung:
 * - Welche Profile es gibt, welche Werte dazugehören und was sie kosten,
 *   kommt aus dem Preiskonzept. Bis dahin sind `werte` leer und `kosten`
 *   nicht gesetzt; die Profile unten sind Vorschläge aus dem Suchbefund.
 * - Die Buchung (Profilwahl, eigene Blutabnahme-Zeiten) baut die Leitsitzung
 *   in der Praxissoftware; hier steht nur `blutabnahmeTerminart`.
 * - Diese Datei liefert die Struktur: Übersicht `/bluttest/` und je Profil
 *   eine Seite `/bluttest/<slug>/`. Ein neues Profil ist ein weiterer Eintrag
 *   in `laborProfile`, mehr nicht.
 *
 * Die Seiten werden erst gebaut, wenn `PUBLIC_LABORPROFILE=an` gesetzt ist
 * (Vorschau: `PUBLIC_LABORPROFILE=an npm run build`). Ohne den Schalter
 * entsteht keine Seite, kein Link und kein Sitemap-Eintrag. Solange einem
 * Profil Werte fehlen, tragen die Seiten zusätzlich „noindex“.
 *
 * Suchbefund 04.12.2026 (Google-Vorschläge): Gesucht wird „bluttest“ (mit
 * Düsseldorf, Kosten, Vitamine), „blutuntersuchung“ (Düsseldorf, Kosten,
 * Vitamine, Schilddrüse), „blutwerte testen lassen“ (Labor, Kosten),
 * „blutcheck“ (Kosten, Vitamine, wie oft), „bluttest selbstzahler“ und „labor
 * selbstzahler“ (mit Städten). „Laborprofil“ und „Laborkontrolle“ sind
 * Fachwörter: „laborkontrolle“ ergänzt Google nur mit Medikamenten. Deshalb
 * heißt der Bereich „Bluttest & Labor“ und nicht „Laborprofile“.
 */
import type { Localized } from '../types';
import { site } from '../../config/site';
import { bookingHref } from '../../config/nav';
import { preventionOffers } from '../praevention';

export const LABOR_PFAD = '/bluttest';

/** Name des Bereichs in Navigation, Brotkrumen und Überschriften. */
export const laborBereich: Localized = { de: 'Bluttest & Labor', en: 'Blood tests & lab' };

/** Schalter: Seiten erst bauen, wenn das Preiskonzept Werte und Preise geliefert hat. */
export const laborprofileSichtbar = import.meta.env.PUBLIC_LABORPROFILE === 'an';

/**
 * Terminart der Praxissoftware für die Blutabnahme zu einem gewählten Profil
 * (Montag bis Freitag 8 bis 9 Uhr, je 10 Minuten). Legt die Leitsitzung an;
 * solange leer, zeigen die Seiten nur den Weg „Erst beraten lassen“.
 */
export const blutabnahmeTerminart: string | undefined = undefined;

/** Terminart für „erst besprechen, was sinnvoll ist“: der Ersttermin des Laborwerte-Checks. */
export const beratungTerminart = preventionOffers.find((o) => o.slug === 'laborwerte-check')?.bookingType;

/**
 * Abschnitt der GOÄ, zu dem ein Laborwert gehört. Nicki, 04.12.2026: „Preise müssen
 * unternehmerisch Sinn machen und so zusammengestellt sein, dass wir auch verdienen“ –
 * verdient wird nur an Werten aus M II (Basislabor über die Laborgemeinschaft, steht auf
 * der Praxisrechnung), nicht an M III (Speziallabor, das Labor rechnet selbst ab).
 * Deshalb trägt jeder Wert seinen Abschnitt; `anteilEigenlabor` zeigt je Profil, wie viel
 * davon bei der Praxis bleibt. Laborgebühren selbst sind fest und lassen sich nicht
 * aufschlagen; der zweite Ertrag ist das ärztliche Honorar.
 */
export type LaborAbschnitt = 'M I' | 'M II' | 'M III';

export interface LaborWert {
  name: Localized;
  /** GOÄ-Abschnitt: 'M I' (z. B. BSG, Urin) und 'M II' = eigene Praxisrechnung, 'M III' = Fremdlabor. */
  abschnitt: LaborAbschnitt;
  /** Ein Satz: was der Wert zeigt. */
  wofuer: Localized;
  /** Laborkosten des Werts als interner Richtwert (`praevention/preise.ts`, `laborwert`); öffentlich nicht angezeigt. */
  kosten?: number;
  /** Braucht dieser Wert Nüchternheit? */
  nuechtern?: boolean;
  /** Ratgeberseite zu diesem Wert, z. B. `/ratgeber/vitamin-d-test-beim-arzt`. */
  ratgeber?: string;
}

export interface LaborProfil {
  /** Pfadsegment unter /bluttest/ (Deutsch und Englisch gleich). */
  slug: string;
  name: Localized;
  /** Ein Satz Nutzen für die Karte der Übersicht. */
  kurz: Localized;
  /** Für wen das Profil gedacht ist. */
  fuerWen: Localized;
  /** Werte des Profils – kommen aus dem Preiskonzept. */
  werte: LaborWert[];
  /** Richtwerte aus `praevention/preise.ts`: ärztliches Honorar und Labor getrennt. */
  /** Öffentlich nur das Honorar; `labor` bleibt intern (Nicki 04.12.2026: „zzgl. Laborkosten“ ohne Betrag). */
  kosten?: { honorar: number; labor?: number };
  /** Passende Ratgeberseiten. */
  ratgeber: { label: Localized; path: string }[];
  /** Suchbefund, auf den sich das Profil stützt (nur intern, wird nicht angezeigt). */
  suche: string[];
}

/**
 * Vorschläge für Profile, abgeleitet aus dem, was gesucht wird. Reihenfolge =
 * Reihenfolge der Übersicht. Weitere Kandidaten aus dem Suchbefund, über die das
 * Preiskonzept entscheidet: getrennte Profile für Frauen und Männer („blutbild
 * frauen hormone“, „großes blutbild männer“), Hormone („hormone testen lassen
 * kosten“, sehr häufig), Sport („blutwerte sportler“), Leber („leberwerte testen
 * lassen kosten“).
 */
export const laborProfile: LaborProfil[] = [
  {
    slug: 'basis',
    name: { de: 'Basis-Check Blut', en: 'Basic blood check' },
    kurz: { de: 'Der schnelle Überblick über Ihre wichtigsten Blutwerte.', en: 'A quick overview of your most important blood values.' },
    fuerWen: {
      de: 'Für alle, die wissen möchten, wo sie stehen, zum Beispiel vor einem neuen Lebensabschnitt oder weil der letzte Bluttest lange her ist.',
      en: 'For anyone who wants to know where they stand, for example before a new phase of life or because the last blood test was a long time ago.',
    },
    werte: [],
    ratgeber: [
      { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
      { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
    ],
    suche: ['großes blutbild kosten', 'blutbild machen lassen', 'blutcheck kosten', 'bluttest kosten'],
  },
  {
    slug: 'vitamine-mineralstoffe',
    name: { de: 'Vitamine, Eisen und Mineralstoffe', en: 'Vitamins, iron and minerals' },
    kurz: { de: 'Vitamin D, Vitamin B12, Eisenspeicher und Mineralstoffe auf einen Blick.', en: 'Vitamin D, vitamin B12, iron stores and minerals at a glance.' },
    fuerWen: {
      de: 'Für alle, die ihre Versorgung kennen möchten, zum Beispiel im Winter, bei besonderer Ernährung oder vor der Einnahme von Präparaten.',
      en: 'For anyone who wants to know how well supplied they are, for example in winter, with a special diet or before taking supplements.',
    },
    werte: [],
    ratgeber: [
      { label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
      { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
    ],
    suche: ['vitamin d testen lassen kosten', 'bluttest vitamine', 'blutwerte vitamine und mineralstoffe kosten', 'eisenmangel testen lassen'],
  },
  {
    slug: 'schilddruese',
    name: { de: 'Schilddrüse', en: 'Thyroid' },
    kurz: { de: 'Der Schilddrüsenwert, wenn Sie Klarheit möchten.', en: 'The thyroid value, when you want clarity.' },
    fuerWen: {
      de: 'Für alle, die ihren Schilddrüsenwert kennen möchten, zum Beispiel bei anhaltender Müdigkeit, Haarausfall oder Kinderwunsch.',
      en: 'For anyone who wants to know their thyroid value, for example with persistent tiredness, hair loss or when trying to conceive.',
    },
    werte: [],
    ratgeber: [{ label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' }],
    suche: ['schilddrüse testen lassen kosten', 'blutuntersuchung schilddrüse'],
  },
  {
    slug: 'herz-blutfette',
    name: { de: 'Herz und Blutfette', en: 'Heart and blood lipids' },
    kurz: { de: 'Cholesterin, Blutzucker und einmal im Leben Lipoprotein(a).', en: 'Cholesterol, blood sugar and, once in a lifetime, lipoprotein(a).' },
    fuerWen: {
      de: 'Für alle, die ihr Risiko für Herz und Gefäße kennen möchten, besonders bei Herzinfarkt oder Schlaganfall in der Familie.',
      en: 'For anyone who wants to know their cardiovascular risk, especially with heart attacks or strokes in the family.',
    },
    werte: [],
    ratgeber: [
      { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
      { label: { de: 'Lipoprotein(a)', en: 'Lipoprotein(a)' }, path: '/ratgeber/lipoprotein-a' },
      { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
      { label: { de: 'Gesundheitscheck mit Untersuchung', en: 'Health check-up with examination' }, path: '/praevention/gesundheitscheck' },
    ],
    suche: ['cholesterin testen lassen', 'lipoprotein a testen lassen kosten', 'bluttest herzinfarkt'],
  },
  {
    slug: 'muedigkeit',
    name: { de: 'Müdigkeit und Erschöpfung', en: 'Tiredness and exhaustion' },
    kurz: { de: 'Die Blutwerte, die bei anhaltender Müdigkeit weiterhelfen.', en: 'The blood values that help with persistent tiredness.' },
    fuerWen: {
      de: 'Für alle, die seit Wochen müde sind und wissen möchten, ob ein Blutwert dahintersteckt.',
      en: 'For anyone who has been tired for weeks and wants to know whether a blood value is behind it.',
    },
    werte: [],
    ratgeber: [{ label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' }],
    suche: ['blutwerte müdigkeit', 'welche blutwerte müdigkeit', 'blutwerte bei ständiger müdigkeit'],
  },
  {
    slug: 'haarausfall',
    name: { de: 'Haarausfall', en: 'Hair loss' },
    kurz: { de: 'Eisenspeicher, Blutbild und Schilddrüse: die Blutwerte bei Haarausfall.', en: 'Iron stores, blood count and thyroid: the blood values for hair loss.' },
    fuerWen: {
      de: 'Für alle, deren Haar dünner wird und die zuerst die Blutwerte klären möchten.',
      en: 'For anyone whose hair is getting thinner and who wants to clarify the blood values first.',
    },
    werte: [],
    ratgeber: [
      { label: { de: 'Haarausfall: Was tun?', en: 'Hair loss: what to do?' }, path: '/ratgeber/haarausfall-was-tun' },
      { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
    ],
    suche: ['laborprofil haarausfall', 'haarausfall welche blutwerte', 'haarausfall blutwerte kosten'],
  },
];

export function laborProfilPfad(slug: string): string {
  return `${LABOR_PFAD}/${slug}`;
}

/**
 * Wie viel der Laborkosten eines Profils auf Werte aus M II entfällt (0 bis 1).
 * Hilft beim Zusammenstellen: Ein Profil nur aus M-III-Werten bringt der Praxis
 * außer dem Honorar nichts. Werte ohne Kostenangabe zählen nicht mit.
 */
export function anteilEigenlabor(p: LaborProfil): number | undefined {
  const mitKosten = p.werte.filter((w) => typeof w.kosten === 'number');
  const gesamt = mitKosten.reduce((s, w) => s + (w.kosten ?? 0), 0);
  if (!gesamt) return undefined;
  return mitKosten.filter((w) => w.abschnitt !== 'M III').reduce((s, w) => s + (w.kosten ?? 0), 0) / gesamt;
}

/** Ein Profil ist fertig, sobald Werte und Kosten aus dem Preiskonzept eingetragen sind. */
export function profilFertig(p: LaborProfil): boolean {
  return p.werte.length > 0 && Boolean(p.kosten);
}

/**
 * Adresse des Knopfs „Blutabnahme buchen“ für ein Profil. Der Parameter `profil`
 * muss zu dem passen, was die Praxissoftware erwartet (Leitsitzung).
 */
export function profilBuchungsHref(terminPfad: string, slug: string): string | undefined {
  if (!blutabnahmeTerminart) return undefined;
  const href = bookingHref(terminPfad, blutabnahmeTerminart, site.booking.embedUrl, 'praevention');
  return `${href}${href.includes('?') ? '&' : '?'}profil=${encodeURIComponent(slug)}`;
}

/** Adresse des Knopfs „Erst beraten lassen“. */
export function beratungHref(terminPfad: string): string {
  return bookingHref(terminPfad, beratungTerminart, site.booking.embedUrl, 'praevention');
}

/** Texte der Übersicht /bluttest/. */
export const laborHub = {
  meta: {
    title: {
      de: 'Bluttest in Langenfeld: Profil wählen, Blutabnahme buchen',
      en: 'Blood tests in Langenfeld: choose a profile, book your blood draw',
    },
    description: {
      de: 'Bluttest ohne Überweisung in Langenfeld: Profil selbst wählen und Blutabnahme direkt buchen oder erst beraten lassen. Ergebnis schriftlich, Kosten vorab.',
      en: 'Blood tests without a referral in Langenfeld: choose a profile and book your blood draw directly, or get advice first. Results in writing, costs in advance.',
    },
    eyebrow: laborBereich,
    lead: {
      de: 'Sie entscheiden, wie Sie starten. Wählen Sie ein Profil und buchen Sie direkt Ihre Blutabnahme. Oder lassen Sie sich erst beraten, welche Werte zu Ihrer Frage passen. Wir stellen Ihre Blutuntersuchung individuell zusammen, ohne Überweisung.',
      en: 'You decide how to start. Choose a profile and book your blood draw directly. Or get advice first on which values fit your question. We put your blood tests together individually, with no referral needed.',
    },
  },
  wegeTitle: { de: 'Zwei Wege zu Ihren Blutwerten', en: 'Two ways to your blood values' },
  wege: {
    selbst: {
      title: { de: 'Profil selbst wählen', en: 'Choose a profile yourself' },
      text: {
        de: 'Sie wissen schon, was Sie wissen möchten? Wählen Sie ein Profil und buchen Sie die Blutabnahme, Montag bis Freitag von 8 bis 9 Uhr. Der Termin dauert etwa zehn Minuten.',
        en: 'Already know what you want to find out? Choose a profile and book your blood draw, Monday to Friday from 8 to 9 am. The appointment takes about ten minutes.',
      },
      knopf: { de: 'Blutabnahme buchen', en: 'Book a blood draw' },
    },
    beraten: {
      title: { de: 'Erst beraten lassen', en: 'Get advice first' },
      text: {
        de: 'Sie sind unsicher, welche Werte zu Ihnen passen? Im Ersttermin besprechen wir Ihre Frage, stellen die Werte für Sie zusammen und nehmen direkt Blut ab, auch am Abend und am Samstag.',
        en: 'Not sure which values suit you? In the first appointment we discuss your question, put the values together for you and take blood straight away, also in the evening and on Saturdays.',
      },
      knopf: { de: 'Beratung mit Blutabnahme buchen', en: 'Book advice with blood draw' },
    },
  },
  profileTitle: { de: 'Unsere Profile', en: 'Our profiles' },
  profileLead: {
    de: 'Jedes Profil beantwortet eine Frage. Sie können Profile kombinieren oder einzelne Werte ergänzen.',
    en: 'Each profile answers one question. You can combine profiles or add single values.',
  },
  ablaufTitle: { de: 'So läuft es ab', en: 'How it works' },
  ablauf: {
    de: [
      'Profil wählen und Termin buchen, online oder am Telefon.',
      'Blutabnahme in der Praxis. Wir bereiten Ihre Probe auf und lagern sie gekühlt, bis das Labor sie abholt.',
      'Ergebnis: Sie erhalten Ihre Werte schriftlich, mit ärztlicher Einordnung. Auf Wunsch besprechen wir sie mit Ihnen, in der Praxis oder am Telefon.',
    ],
    en: [
      'Choose a profile and book an appointment, online or by phone.',
      'Blood draw at the practice. We prepare your sample and keep it refrigerated until the laboratory collects it.',
      'Result: you receive your values in writing, with a medical explanation. On request we discuss them with you, at the practice or by phone.',
    ],
  },
  nuechternTitle: { de: 'Nüchtern oder nicht?', en: 'Fasting or not?' },
  nuechtern: {
    de: 'Nicht alle Werte brauchen eine Blutabnahme auf nüchternen Magen. Wo es nötig ist, steht es beim Profil. Für alle anderen Werte nehmen wir nach Absprache auch am Abend oder am Samstag Blut ab.',
    en: 'Not all values need a fasting blood sample. Where it is needed, the profile says so. For all other values we also take blood in the evening or on Saturdays by arrangement.',
  },
  faq: [
    {
      q: { de: 'Brauche ich eine Überweisung?', en: 'Do I need a referral?' },
      a: {
        de: 'Nein. Sie buchen direkt, auch wenn Sie gesetzlich versichert sind. Sie kommen dann als Selbstzahlerin oder Selbstzahler.',
        en: 'No. You book directly, even if you have statutory health insurance. You then come as a self-paying patient.',
      },
    },
    {
      q: { de: 'Kann ich ein Profil um einzelne Werte ergänzen?', en: 'Can I add single values to a profile?' },
      a: {
        de: 'Ja. Wir stellen Ihre Blutuntersuchung individuell zusammen. Sagen Sie uns bei der Buchung oder im Termin, welche Werte Sie zusätzlich möchten.',
        en: 'Yes. We put your blood tests together individually. Tell us when booking or at the appointment which additional values you would like.',
      },
    },
    {
      q: { de: 'Wie bekomme ich mein Ergebnis?', en: 'How do I get my result?' },
      a: {
        de: 'Schriftlich, mit einer ärztlichen Einordnung jedes Werts. Das Blutbild liegt meist am selben oder am nächsten Werktag vor, einzelne andere Werte nach ein bis zwei Werktagen.',
        en: 'In writing, with a medical explanation of each value. The blood count is usually available the same or the next working day, some other values after one to two working days.',
      },
    },
  ],
};
