/**
 * Datenmodell des Bereichs „Prävention & Lebensstil". Jedes Angebot ist eine
 * normale `ClinicalPage` (Abschnitte, Quellen, FAQ, Prüfdatum) plus die
 * Bausteine, die nur der Präventionsbereich zeigt: Steckbrief, Ablauf in
 * Schritten und Kosten-Absatz.
 */
import type { ClinicalPage, Localized } from '../types';

/** Zeichen im Kurzablauf (Bildfolge), siehe components/q/KurzAblauf.astro. */
export type KurzAblaufSymbol = 'kalender' | 'telefon' | 'tropfen' | 'bericht' | 'gespraech';

/** Gruppen der Bereichsseite (Kacheln) und der Bereichsnavigation. */
export type PreventionGroup = 'checks' | 'begleitung' | 'einordnen';

export interface PreventionStep {
  title: Localized;
  text: Localized;
  /** Weiterführender Link unter dem Schritt, z. B. zu Bögen zum Ausdrucken (optional). */
  link?: { label: Localized; path: string; hash?: string };
}

export interface PreventionOffer {
  /** Pfadsegment unter /praevention/ (Deutsch und Englisch gleich). */
  slug: string;
  /**
   * Terminart-ID der praxis-app (neutral `pv-…`, damit Kalender, Erinnerung
   * und Storno-Seite kein Thema verraten). Die Präventions-Terminarten legt erst das
   * App-Update an; bis dahin ignoriert das Buchungsformular die Vorbelegung.
   */
  bookingType: string;
  /** Eigene Beschriftung des Buchungsknopfs (sonst „Termin buchen“). */
  bookingLabel?: Localized;
  /** Zweiter Buchungsknopf im Kopf der Seite, z. B. PRP neben der Haarsprechstunde. */
  secondaryBooking?: { type: string; label: Localized };
  group: PreventionGroup;
  /**
   * Startstufe: 1 = jetzt buchbar (Seite, Navigation, Kachel); 2 = fertig
   * vorbereitet, geht erst nach Fortbildung/Startbedingung online (ab 01/2027).
   */
  stage: 1 | 2;
  /** Kurzname für Bereichsnavigation und Kacheln. */
  shortName: Localized;
  /** Ein Satz für die Kachel auf der Bereichsseite. */
  teaser: Localized;
  /** Steckbrief oben auf der Angebotsseite. */
  facts: {
    forWhom: Localized;
    appointments: Localized;
    fee: Localized;
    lab: Localized;
  };
  /** „So läuft es ab" in 3–5 Schritten (ausführlich, weiter unten auf der Seite). */
  steps: PreventionStep[];
  /**
   * Kurzer Block „So läuft es ab“ direkt unter dem Kopf, auf allen Leistungsseiten gleich aufgebaut
   * (07.12.2026): je ein Satz zu „Termin wählen“, „Zu uns kommen“ und „Ergebnis besprechen“, dazu der Knopf.
   */
  /** Überschrift des Kurzablaufs; ohne Angabe „So läuft es ab“. Trägt die frühere, genauere Ablauf-Überschrift weiter (Suche). */
  /** Anzeigen-Zielseite: ruhige Preiszeile (Richtpreis der Terminart) unter dem ersten Knopf, mit Verweis auf „Kosten“. */
  preisImKopf?: boolean;
  kurzAblaufTitel?: Localized;
  kurzAblauf?: [Localized, Localized, Localized];
  /** Eigene Namen der drei Schritte, wenn „Termin wählen, Zu uns kommen, Ergebnis besprechen“ nicht passt. */
  kurzAblaufNamen?: [Localized, Localized, Localized];
  /** Zeichen der drei Schritte: Damit erscheint der Kurzablauf als Bildfolge „So einfach geht’s“ (28.12.2026). */
  kurzAblaufSymbole?: [KurzAblaufSymbol, KurzAblaufSymbol, KurzAblaufSymbol];
  /** Block „Wir schauen uns Ihre Werte gemeinsam an“ mit Beispielbericht ganz oben im Lesetext (08.12.2026). */
  werteBesprechen?: boolean;
  /** Abschnitt „Was buche ich?“ ganz oben im Lesetext, mit einem Knopf je Weg (Blutwerte, 07.12.2026). */
  wasBuchen?: {
    titel: Localized;
    lead?: Localized;
    wege: {
      titel: Localized;
      text: Localized;
      knopf?: { art: string; label: Localized };
      link?: { label: Localized; path: string };
      /** Leiser zweiter Weg unter dem Knopf, z. B. das Erstgespräch (nur mit Schalter). */
      zusatz?: Localized;
      zweit?: { art: string; label: Localized };
    }[];
  };
  /**
   * Buchungskachel mit Betrag im Lesetext (Blut-Check-up, 27.12.2026): die Möglichkeiten mit ihrem
   * Betrag, ein Satz dazu, was enthalten ist, und der Knopf direkt in die Buchung. Steht nach dem
   * Abschnitt `nachAbschnitt`, damit erst der Inhalt kommt und dann der Preis.
   */
  buchungsKachel?: {
    nachAbschnitt: string;
    titel: Localized;
    lead?: Localized;
    wege: { name: Localized; preis: Localized; text: Localized }[];
    hinweis: Localized;
    knopf: Localized;
  };
  /** Kosten-Absätze (Richtwerte nach GOÄ, Regelsatz). */
  costs: Localized<string[]>;
  page: ClinicalPage;
  /**
   * Ruhige Seitenvorlage (12/2026, LeistungLayout). Angebote mit diesem Feld
   * bekommen den neuen Aufbau mit Foto und „Auf einen Blick“; alle anderen
   * laufen bis zum Umbau weiter über ContentLayout.
   */
  ruhig?: {
    /** Kleine Zeile über der Überschrift. */
    kicker: Localized;
    /** Kurzer Name für die Brotkrumen. */
    kurz: Localized;
    /** Foto im Kopf (…-1600.webp, daneben …-800.webp; Nachweis in public/images/CREDITS.md). */
    bild: { src: string; width: number; height: number; alt: Localized; position?: string };
    /** Zeile unter dem Knopf im Kopf; ohne Angabe „Termine auch abends und samstags.“ */
    terminHinweis?: Localized;
    /** „Auf einen Blick“: Begriff und Angabe. */
    fakten: { label: Localized; value: Localized }[];
    /** Überschrift und Einstieg des Abschnitts „So läuft es ab“. */
    ablaufTitel?: Localized;
    /** Weiterführende Seiten in Gruppen (ersetzt die lange Liste „Weiterführend“). */
    weiter: { titel: Localized; links: { label: Localized; path: string }[] }[];
    /** Abschlussband. */
    abschluss: { title: Localized; lead: Localized };
  };
}
