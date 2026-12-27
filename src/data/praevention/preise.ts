/**
 * Ärztliches Honorar der Präventionsangebote nach GOÄ zum Regelsatz
 * (ärztliche Leistungen 2,3; Blutentnahme Nr. 250 1,8), ohne Steigerung und
 * ohne Honorarvereinbarung (Ausnahme PRP, siehe prpPreis). Eine Stelle für alle Beträge der Präventionsseiten,
 * damit Website, Beispielkosten, App-Schnellwahl und Preisliste gleich bleiben.
 * Labor rechnet das Labor direkt ab; Laborbeträge sind gerundete Richtwerte
 * (Faktor 1,15).
 *
 * Stand 04.11.2026: Ablauf bei Angeboten mit Blutwerten „Kurztermin →
 * Blutabnahme → Befundtermin“ (team-2026-11-04/kosten-goae.md). Nr. 3 steht
 * nur allein oder neben Untersuchungsziffern (Legende Nr. 3), deshalb im
 * Befundtermin Nr. 1 oder Nr. 29 neben Nr. 75. Entwurf, vor Veröffentlichung
 * mit der Abrechnungsstelle abgleichen.
 */

/** Summe auf den Cent gerundet (Gleitkomma). */
function summe(...betraege: number[]): number {
  return Math.round(betraege.reduce((s, b) => s + b, 0) * 100) / 100;
}

/** Einzelne Termine im Ablauf mit Blutwerten. */
export const termin = {
  /** Nr. 3 – Kurztermin ab 10 Minuten: welche Werte, warum, was sie kosten */
  kurz: 20.11,
  /** Nr. 3 + 5 – Kurztermin mit gezielter Messung (Gewicht, Taille, Blutdruck) */
  kurzMitMessung: 30.83,
  /** Nr. 1 + 250 – Kurztermin mit Blutabnahme in derselben Sitzung (Option bei weitem Weg) */
  kurzMitBlut: 14.92,
  /** Nr. 250 – Blutabnahme im Laborfenster */
  blutabnahme: 4.2,
  /** Nr. 29 + 75 – Befundtermin: Gesundheitsuntersuchung und schriftlicher Plan */
  befundCheck: 76.42,
  /** Nr. 1 + 8 + 75 – Gewicht: Befund- und Starttermin mit Ganzkörperstatus und Plan */
  befundGewicht: 63.01,
  /** Nr. 1 + 76 – Gewicht: individueller Ernährungsplan */
  ernaehrungsplan: 20.1,
} as const;

/**
 * Stand 20.11.2026: Ablauf in zwei Terminen (Nickis Vorgabe). Ersttermin mit
 * Gespräch, Untersuchung und Blutabnahme, danach Befundbesprechung mit
 * schriftlichem Befundbericht (Nr. 75). Beträge zum Regelsatz; ob und in
 * welcher Höhe eine Vereinbarung nach § 2 GOÄ dazukommt, steht in
 * `vereinbarung` (wird nach Nickis Entscheidung gesetzt).
 */
export const zweiTermine = {
  /**
   * Gesundheitscheck nach Nickis Ablauf vom 20.11.2026 (ca. 18:50):
   * Termin 1 Nr. 29 (2,3) 58,99 € + Nr. 250 (1,8) 4,20 € – Gesundheitsuntersuchung
   * mit Anamnese, Untersuchung von Kopf bis Fuß, Messungen und Blutabnahme.
   * Neben Nr. 29 keine Nr. 1 bis 8 am selben Tag.
   */
  checkErst: 63.19,
  /** Termin 2 Nr. 1 + 75 – Befundbesprechung mit schriftlichem Befundbericht (Nicki 05.12.2026 nachmittags:
   *  der Gesundheitscheck soll ohne Laborkosten unter 100 € bleiben, immer normaler Faktor) */
  checkBefund: 28.15,
  /** Nr. 3 + 75 – eingehende Befundbesprechung, Stufe mit Ruhe-EKG (Nicki 05.12.2026, Preiskonzept Fassung 3) */
  checkBefundEingehend: 37.54,
  /** Nr. 651 (1,8) – Ruhe-EKG im Termin 1 der Stufe „Gesundheitscheck mit Ruhe-EKG“ (Gerät in der Praxis vorhanden) */
  ekg: 26.54,
  /** Nr. 3 + 75 – eingehende Befundbesprechung mit schriftlichem Befundbericht (Laborwerte-Check; Nicki 05.12.2026) */
  befund: 37.54,
  /** Nr. 3 + 75 + 76 – eingehende Besprechung mit Befundbericht und persönlichem Ernährungsplan (Gewicht; Nicki 05.12.2026) */
  gewichtBefund: 46.92,
  /**
   * Nr. 1 + 250 – Laborwerte-Check: kurzes Telefonat (Nr. 1, 10,72 €) und Blutabnahme (Nr. 250, 4,20 €).
   * Seit 26.12.2026 an zwei Tagen: Die Praxis ruft an, die Blutabnahme bucht man danach über den
   * persönlichen Link. Die Summe bleibt 14,92 €.
   */
  werteErst: 14.92,
  /** Nr. 1 – Laborwerte-Check: kurzes Telefonat, die Praxis ruft an (seit 26.12.2026) */
  werteTelefonat: 10.72,
  /** Nr. 3 – Laborwerte-Check mit Beratung: ausführliches Telefonat zur Auswahl der Werte (Terminart pv-e2-beratung) */
  werteTelefonatBeratung: 20.11,
  /** Nr. 1 + 8 + 250 – Gewicht und Stoffwechsel, Ersttermin mit Ganzkörperstatus und Blutabnahme */
  gewichtErst: 49.78,
} as const;

/**
 * Haarsprechstunde zum Regelsatz (haare-seitentexte.md der Sitzung „PRP und
 * Haarsprechstunde“, Variante ohne Auflichtgerät, [OFFEN: 1]).
 */
export const haarPreis = {
  /** Nr. 3 – Erstgespräch Haarausfall, nur Gespräch (Nicki 04.12.2026) */
  erstgespraech: 20.11,
  /** Nr. 1 + 7 + 750 + 250 – Haarsprechstunde mit Untersuchung, Mikroskopie und Blutabnahme (Nicki 04.12.2026: 30 Minuten; Preiskonzept folgt) */
  sprechstunde: 52.46,
  /**
   * Nr. 3 + 75 – Befund und schriftlicher Behandlungsplan im Befundtermin in der Praxis. Nicki 04./05.12.2026: beide
   * Termine zusammen rund 90 bis 100 €, immer zum normalen Faktor: 52,46 € + 37,54 € = 90,00 €.
   */
  befund: 37.54,
  /** Nr. 1 + 5 + 750 – Verlaufskontrolle mit Auflichtmikroskopie und Fotovergleich, nach 3 und 6 Monaten (Nicki 05.12.2026) */
  verlauf: 37.53,
  /** Labor: Ferritin, kleines Blutbild, TSH (Richtwert; M II über die Laborgemeinschaft auf der Praxisrechnung, Rest vom Labor) */
  labor: 38,
} as const;

/**
 * PRP je Sitzung, PRP-Röhrchen eingeschlossen. Nicki 20.11.2026 abends: „Ich wollte
 * 260 €. Finde ich gut.“ Technisch Honorarvereinbarung nach § 2 GOÄ, Faktor 3,1 auf
 * Nr. 284 und 252 bei 30 Einstichen (233,16 €) plus Röhrchen 27,10 € = 260,26 €.
 * Seit 21.11.2026 ohne Haarsprechstunde am ersten Termin (Nickis Vorgabe).
 */
export const prpPreis = {
  sitzung: 260.26,
  /** Drei Sitzungen = 780,78 €; auf der Website gerundet „ca. 780 €“ */
  dreiSitzungenRund: 780,
} as const;

/** Ganze Wege in zwei Terminen (Praxis, ohne Labor), Regelsatz. */
export const zweiTermineWeg = {
  check: summe(zweiTermine.checkErst, zweiTermine.checkBefund),
  /** Zweite Stufe (Nicki 05.12.2026): Termin 1 mit Ruhe-EKG, Termin 2 als eingehende Besprechung = 127,27 € */
  checkMitEkg: summe(zweiTermine.checkErst, zweiTermine.ekg, zweiTermine.checkBefundEingehend),
  werte: summe(zweiTermine.werteErst, zweiTermine.befund),
  /** Laborwerte-Check mit Beratung (Nicki 26.12.2026): Telefonat als Nr. 3, dazu Blutabnahme und Befund = 61,85 € */
  werteMitBeratung: summe(zweiTermine.werteTelefonatBeratung, termin.blutabnahme, zweiTermine.befund),
  gewicht: summe(zweiTermine.gewichtErst, zweiTermine.gewichtBefund),
  haare: summe(haarPreis.sprechstunde, haarPreis.befund),
} as const;

/** Beträge einzelner Termine außerhalb des Ablaufs mit Blutwerten. */
export const honorar = {
  /** Nr. 250 – Blutentnahme */
  blutentnahme: termin.blutabnahme,
  /** Nr. 3 – Befund- oder Folgegespräch ab 10 Minuten, im Befundtermin in der Praxis */
  gespraech: 20.11,
  /** Nr. 1 – kurzes Befundgespräch unter 10 Minuten, im Befundtermin in der Praxis */
  kurzgespraech: 10.72,
  /** Nr. 375 – Impfung im selben Termin */
  impfung: 10.72,
  /** Nr. 377 – jede weitere Impfung im selben Termin */
  weitereImpfung: 6.7,
  /** Nr. 3 + 7 – Erstgespräch mit Untersuchung (Wechseljahre, Jahresgespräch) */
  erstgespraech: 41.56,
  /** Nr. 1 + 75 – Gespräch mit schriftlichem Plan bzw. Werte-Bogen */
  planTermin: 28.15,
  /** Nr. 3 + 5 – Verlaufstermin mit Untersuchung */
  verlauf: 30.83,
  /** Nr. 1 + 5 + 250 – Verlaufstermin mit Blutabnahme für Kontrollwerte (Nr. 3 geht neben Nr. 250 nicht; Nicki 05.12.2026) */
  verlaufMitBlut: 25.64,
  /** Nr. 1 + 5 + 75 – Termin mit Untersuchung und schriftlichem Bericht */
  bilanz: 38.87,
  /** Nr. 1 + 7 + 75 – Muskel-Kompass */
  muskel: 49.6,
  /** Nr. 1 + 7 + 250 – Abklärung Müdigkeit mit Untersuchung und Blutentnahme */
  abklaerung: 36.37,
} as const;

/** Ganze Wege, wie sie die Beispielkosten zeigen (Praxis, ohne Labor). */
export const weg = {
  /** Check, Männer 40+, 60+: Kurztermin, Blutabnahme, Befundtermin */
  check: summe(termin.kurz, termin.blutabnahme, termin.befundCheck),
  /** Gewicht, erster Monat: Kurztermin mit Messung, Blutabnahme, Befund und Start */
  gewichtStart: summe(termin.kurzMitMessung, termin.blutabnahme, termin.befundGewicht),
  /** Gewicht, erster Monat mit Ernährungsplan */
  gewichtMonat1: summe(termin.kurzMitMessung, termin.blutabnahme, termin.befundGewicht, termin.ernaehrungsplan),
  /** Gewicht, typisches erstes Jahr (kosten-goae.md 2.2) */
  gewichtJahr: 336.99,
  /** Wechseljahre, erstes Jahr: Erstgespräch, Plantermin, zwei Verläufe */
  wechseljahreJahr: summe(honorar.erstgespraech, honorar.planTermin, honorar.verlauf, honorar.verlauf),
  /** Einzelne Blutwerte auf Wunsch: Gespräch mit Blutabnahme, später kurzes Befundgespräch */
  einzelwerteKurz: summe(termin.kurzMitBlut, honorar.kurzgespraech),
  /** Einzelne Blutwerte auf Wunsch: Gespräch mit Blutabnahme, später Befundgespräch ab 10 Minuten */
  einzelwerte: summe(termin.kurzMitBlut, honorar.gespraech),
  /**
   * Verlauf mit Blutwerten (Nicki 05.12.2026): Verlaufstermin mit Blutabnahme (Nr. 1 + 5 + 250) und danach die
   * Besprechung der neuen Werte mit Befundbericht (Nr. 3 + 75) = 63,18 €. In der Praxissoftware die Terminarten
   * „Verlaufstermin mit Blutabnahme“ und „Verlauf: Befundbesprechung“.
   */
  verlaufMitBefund: summe(honorar.verlaufMitBlut, zweiTermine.befund),
} as const;

/*
 * LABORKOSTEN AUF DER WEBSITE (Nicki, 05.12.2026; ersetzt die Regel vom 04.12. „nur zzgl. Laborkosten“):
 * Bei festen Paketen steht der Betrag wieder da, als „zzgl. Laborkosten (ca. X €)“, auf volle 5 €
 * aufgerundet, weil sich Laborpreise ändern können. Bei freier Auswahl steht „zzgl. Laborkosten je nach
 * Auswahl, Betrag vorab auf Anfrage“. Öffentlich kommen die Zahlen nur aus `laborCa` (siehe unten).
 * Die genauen Beträge in `labor`, `laborwert` und `haarPreis.labor` bleiben interne Richtwerte (dieselben
 * Zahlen wie in der Praxissoftware unter Verwaltung → „Labor und Untersuchungen“) und werden auf
 * öffentlichen Seiten nicht ausgegeben.
 */

/**
 * Laborkosten auf der Website (Nicki, 05.12.2026): bei festen Paketen „(ca. X €)“, auf volle 5 € aufgerundet,
 * weil sich Laborpreise ändern können; bei freier Auswahl „Betrag vorab auf Anfrage“. Werte wie die
 * Buchungskarten der Praxissoftware (PRAEVENTION_PREISZAHLEN).
 *   Gesundheitscheck 37,53 € („Kleiner Check“: Blutbild, HbA1c, Blutfette, Kreatinin, Harnsäure, GPT)
 *   mit Ruhe-EKG 52,94 € („Großer Check“: dazu Glukose, GOT, GGT, AP, Kalium, Calcium; Glukose nüchtern, Patienten
 *   kommen aber nicht eigens nüchtern: sonst eigener Abnahmetermin oder ohne)
 *   (Nicki 07.12.2026; vorher 26,81 € und 63,00 €, auf der Website ca. 30 € und ca. 65 €)
 *   Gewicht 36,19 € ohne, 52,95 € mit Schilddrüsenwert · Haare 37,54 €
 */
export const laborCa = {
  check: { von: 40 },
  checkMitEkg: { von: 55 },
  gewicht: { von: 40, bis: 55 },
  haare: { von: 40 },
} as const;

export function zzglLaborDe(l?: { von: number; bis?: number }): string {
  if (!l) return 'zzgl. Laborkosten je nach Auswahl, Betrag vorab auf Anfrage';
  return `zzgl. Laborkosten (ca. ${l.bis ? `${l.von} bis ${l.bis}` : l.von} €)`;
}
export function zzglLaborEn(l?: { von: number; bis?: number }): string {
  if (!l) return 'plus lab costs depending on your selection, amount on request in advance';
  return `plus lab costs (approx. €${l.bis ? `${l.von}–${l.bis}` : l.von})`;
}

/** Richtwerte Labor (Faktor 1,15), gerundet (medizin-labor.md 4). M II rechnet die Praxis über die Laborgemeinschaft ab, M III das Labor. */
export const labor = {
  /** „Kleiner Check“ des Gesundheitschecks (Nicki 07.12.2026): Blutbild, HbA1c, Blutfette, Kreatinin, Harnsäure, GPT = 37,53 € */
  check: 38,
  /** dazu einmal im Leben Lp(a) */
  checkMitLpa: 58,
  /** Männer 40+ mit einmaligem Lp(a) */
  maenner: 47,
  /** Männer mit allen Zusatzwerten nach Beratung (zweimal Testosteron, PSA) */
  maennerMax: 140,
  /** Gewicht: Blutfette, HbA1c, Kreatinin, Leberwerte, kleines Blutbild */
  gewichtStart: 36,
  /** dasselbe ab BMI 30 mit TSH; Laborpaket 52,95 € (medizin-labor.md 4.4, ohne GGT; Stand 22.11.2026) */
  gewichtStartMitTsh: 53,
  /** erstes Jahr: Start, nach 3 und nach 12 Monaten */
  gewichtJahrVon: 92,
  gewichtJahrBis: 109,
  /** Abklärung Müdigkeit nach DEGAM, mit Differenzierung und Leberwert */
  muedigkeit: 52,
  /** Wechseljahre: meist keins, bei Anlass bis ca. */
  wechseljahreBis: 82,
} as const;

/**
 * Einzelne Laborwerte (Faktor 1,15; M II über die Laborgemeinschaft, M III vom Labor; medizin-labor.md 5),
 * auf den Cent wie in der Laborliste. Für die Ratgeber zu Blutbild und
 * Vitamin D, B12, Eisen; vor Veröffentlichung mit dem Labor abgleichen.
 */
export const laborwert = {
  /** Nr. 3550 – kleines Blutbild */
  kleinesBlutbild: 4.02,
  /** Nr. 3550 + 3551 – großes Blutbild (kleines Blutbild und Differenzierung) */
  grossesBlutbild: 5.36,
  /** Blutfette, HbA1c, Kreatinin (bis 07.12.2026 der Standard des Gesundheitschecks) */
  checkBasis: 26.81,
  /** ALT, AST, GGT */
  leberwerte: 8.04,
  /** Nr. 4138 – 25-OH-Vitamin D */
  vitaminD: 32.17,
  /** Nr. 4140 – Vitamin B12 */
  vitaminB12: 16.76,
  /** Nr. 3742 + 3550 – Ferritin mit kleinem Blutbild */
  ferritinMitBlutbild: 20.78,
  /** Nr. 3562.H1 bis 3565.H1 – Blutfette: Gesamtcholesterin, HDL, LDL, Triglyzeride (medizin-labor.md 5; Ratgeber Cholesterin, 04.12.2026) */
  blutfette: 10.72,
  /** Nr. 3561 – Langzeitzucker HbA1c */
  hba1c: 13.41,
  /** Nr. 4030 – Schilddrüsenwert TSH */
  tsh: 16.76,
  /** Nr. 3730 – Lipoprotein(a), einmal im Leben */
  lpa: 20.11,
  /*
   * Weitere Einzelwerte für die Themen unter /bluttest (07.12.2026). Beträge wie die Bausteine der
   * Praxissoftware (Verwaltung → „Labor und Untersuchungen“, Migration 66; Punkte × 5,82873 Ct × 1,15).
   */
  /** Nr. 3560 – Blutzucker (Glukose) */
  glukose: 2.68,
  /** Nr. 3585 – Kreatinin mit eGFR */
  kreatinin: 2.68,
  /** Nr. 3583 – Harnsäure */
  harnsaeure: 2.68,
  /** Nr. 3594 bzw. 3595 bzw. 3592 – je ein Leberwert (GOT, GPT, Gamma-GT) */
  leberEinzel: 2.68,
  /** Nr. 3587 – alkalische Phosphatase */
  ap: 2.68,
  /** Nr. 3581 – Bilirubin */
  bilirubin: 2.68,
  /** Nr. 4023 – fT4 */
  ft4: 16.76,
  /** Nr. 3742 – Ferritin allein */
  ferritin: 16.76,
  /** Nr. 3741 – CRP aus dem Labor */
  crp: 13.41,
  /** Nr. 3620 + 3575 – Eisen und Transferrin */
  eisenTransferrin: 9.38,
  /** Nr. 3558 + 3557 – Natrium und Kalium */
  natriumKalium: 4.02,
  /** Nr. 3555 – Calcium */
  calcium: 2.68,
  /** Nr. 3621 – Magnesium */
  magnesium: 2.68,
  /** Nr. 4135 – Zink */
  zink: 6.03,
} as const;

/**
 * Laborkosten eines Themas unter /bluttest (Leitsitzung 07.12.2026, ersetzt „ohne Laborbeträge je Thema“):
 * Summe der Richtwerte, auf volle 5 € aufgerundet, Ausgabe über `zzglLaborDe`/`zzglLaborEn`.
 */
export function laborCaAus(...betraege: number[]): { von: number } {
  return { von: Math.ceil(summe(...betraege) / 5) * 5 };
}

/**
 * Blut-Check-up (Nicki 26.12.2026; in der Buchung unter /buchung/check-up, Praxissoftware `src/lib/checkup.ts`):
 * festes Paket, online gebucht, ohne Gespräch vorab. Nr. 250 Blutabnahme (4,20 €) + Laborwerte des Pakets
 * („Großer Check“, 52,94 €, auf unserer Rechnung) + Nr. 75 schriftlicher Befundbericht (17,43 €) = 74,57 €;
 * mit Befundbesprechung (Nr. 3, 20,11 €, in der Praxis oder am Telefon) = 94,68 €. Die Buchung zeigt
 * „ca. 75 € inklusive Laborwerte · mit Befundbesprechung ca. 95 €“ (kaufmännisch gerundet). Damit Website
 * und Buchung dieselbe Zahl nennen, gilt hier `rundDe`/`rundEn` und nicht `caDe` (das rundet ab).
 * Zusätze bestimmt und berechnet das Labor selbst, mit eigener Rechnung; Beträge wie in der Buchung
 * (Hausregel: auf 5 € aufgerundet).
 */
export const blutCheckup = {
  /** Nr. 250 + Laborwerte des Pakets + Nr. 75 */
  bericht: summe(termin.blutabnahme, 52.94, 17.43),
  /** dazu Nr. 3 – Befundbesprechung, etwa 15 Minuten */
  mitBesprechung: summe(termin.blutabnahme, 52.94, 17.43, honorar.gespraech),
  /** Nr. 3 – Befundbesprechung allein, wenn sie später dazugebucht wird */
  besprechung: honorar.gespraech,
  /** Zusätze, vom Labor berechnet (ca., wie in der Buchung) */
  zusatz: { ferritin: 20, b12Folsaeure: 20, vitaminD: 35, tsh: 20 },
} as const;

/**
 * Zuschlag D der GOÄ neben Beratung oder Untersuchung (seit 26.12.2026 bei jedem Termin, auch am Telefon):
 * samstags einfach (6,41 €), an Sonn- und Feiertagen doppelt (12,82 €). Öffentlich wie in der Buchung:
 * „samstags ca. 6 €, an Sonn- und Feiertagen ca. 13 €“. Eine Blutabnahme allein trägt keinen Zuschlag.
 */
export const zuschlagWochenende: { de: string; en: string } = {
  de: 'Nach GOÄ kommt samstags ein Zuschlag von ca. 6 € hinzu, an Sonn- und Feiertagen von ca. 13 €.',
  en: 'Under the GOÄ, a surcharge of approx. €6 is added on Saturdays and approx. €13 on Sundays and public holidays.',
};

/**
 * Erstgespräch Prävention (Terminart `pv-erst`, 15 Minuten, nur Gespräch, Nr. 3): für Menschen, die noch
 * nicht wissen, welche Blutwerte oder welche Untersuchung zu ihnen passt (Leitsitzung 07.12.2026).
 * Sichtbar erst mit dem Schalter `PUBLIC_ERSTGESPRAECH=an` (siehe erstgespraech.ts).
 */
export const erstgespraechPraevention = 20.11;

/**
 * Privatärztliche Sprechstunde (Schalter `PUBLIC_SPRECHSTUNDE=an`, siehe sprechstunde.ts), Regelsatz,
 * aus den vorhandenen Werten: Gespräch Nr. 3 = Erstgespräch Prävention (20,11 €); mit körperlicher
 * Untersuchung Nr. 3 + Nr. 7 = `honorar.erstgespraech` (41,56 €). Nr. 3 nicht neben einer Blutabnahme
 * am selben Tag (dafür der Laborwerte-Check) und nicht neben Ruhe-EKG (651) oder Dermatoskop (750):
 * diese Beträge nennen wir vorher.
 */
export const sprechstundePreis = { gespraech: erstgespraechPraevention, mitUntersuchung: honorar.erstgespraech };

/** „80,62 €" */
export function euroDe(betrag: number): string {
  const ganz = Number.isInteger(betrag);
  return `${betrag.toLocaleString('de-DE', { minimumFractionDigits: ganz ? 0 : 2, maximumFractionDigits: 2 })} €`;
}

/** „€80.62" */
export function euroEn(betrag: number): string {
  const ganz = Number.isInteger(betrag);
  return `€${betrag.toLocaleString('en-GB', { minimumFractionDigits: ganz ? 0 : 2, maximumFractionDigits: 2 })}`;
}

/**
 * Ganze Euro für „ca."-Angaben beim Honorar: „ca. 91 €". Abgerundet, höchstens 1 € unter dem Betrag
 * (Nicki 05.12.2026). Für Laborkosten gilt `zzglLaborDe` (aufgerundet auf 5 €).
 */
export function caDe(betrag: number): string {
  return `ca. ${Math.floor(betrag)} €`;
}

/** „approx. €91", abgerundet wie `caDe` */
export function caEn(betrag: number): string {
  return `approx. €${Math.floor(betrag)}`;
}

/** „ca. 75 €“, kaufmännisch gerundet wie die Buchungskarte des Blut-Check-ups. */
export function rundDe(betrag: number): string {
  return `ca. ${Math.round(betrag)} €`;
}

/** „approx. €75“, gerundet wie `rundDe` */
export function rundEn(betrag: number): string {
  return `approx. €${Math.round(betrag)}`;
}
