/**
 * „Bluttest & Labor“: welche Blutwerte bei welchem Thema sinnvoll sein können.
 * Reine Informationsseiten, keine eigene Buchung.
 *
 * Nicki, 05.12.2026 (Preiskonzept, `14-auftrag-laborprofile-stufe1.md`, Fassung 3):
 * „wir machen nicht, dass man die Werte selbst zusammenstellt“. Die Werte wählen
 * Ärztin und Patientin oder Patient im Laborwerte-Check gemeinsam aus, in der
 * Praxissoftware über die Pakete der Karte „Labor und Untersuchungen“. Online
 * buchen oder zusammenstellen kann man nichts. Die Website informiert nur, der
 * Knopf führt zum Laborwerte-Check (`beratungTerminart`). Seit 07.12.2026 (Leitsitzung,
 * Nickis Wunsch nach mehr Klarheit für Anzeigen-Besucher) steht je Thema der Laborbetrag
 * „zzgl. Laborkosten (ca. X €)“, Summe der Werte oben auf 5 € aufgerundet (`profilLaborCa`),
 * immer zusammen mit dem ärztlichen Honorar des Laborwerte-Checks.
 *
 * Werte und „Wofür“-Sätze stammen aus `02-medizin-labor-menues.md` Teil 6 und den
 * Themen-Paketen aus Auftrag 14 (P1). „Je nach Frage dazu“ nennt nur Werte, die
 * es in der Praxissoftware als Baustein gibt. Nicki liest die Texte vor dem
 * Livegang einmal.
 *
 * Die Seiten werden erst gebaut, wenn `PUBLIC_LABORPROFILE=an` gesetzt ist
 * (Vorschau: `PUBLIC_LABORPROFILE=an npm run build`). Ohne den Schalter
 * entsteht keine Seite, kein Link und kein Sitemap-Eintrag.
 *
 * Suchbefund 04.12.2026 (Google-Vorschläge): Gesucht wird „bluttest“ (mit
 * Düsseldorf, Kosten, Vitamine), „blutuntersuchung“ (Düsseldorf, Kosten,
 * Vitamine, Schilddrüse), „blutwerte testen lassen“ (Labor, Kosten),
 * „blutcheck“ (Kosten, Vitamine, wie oft), „bluttest selbstzahler“ und „labor
 * selbstzahler“ (mit Städten), „leberwerte testen lassen kosten“. „Laborprofil“
 * ist ein Fachwort, deshalb heißt der Bereich „Bluttest & Labor“ und die
 * Einträge heißen öffentlich „Themen“, nicht „Profile“ oder „Pakete“.
 */
import type { Localized } from '../types';
import { site } from '../../config/site';
import { bookingHref } from '../../config/nav';
import { preventionOffers } from '../praevention';
import { caDe, caEn, laborCaAus, laborwert, zweiTermineWeg, zzglLaborDe, zzglLaborEn } from '../praevention/preise';

export const LABOR_PFAD = '/bluttest';

/** Name des Bereichs in Navigation, Brotkrumen und Überschriften. */
export const laborBereich: Localized = { de: 'Bluttest & Labor', en: 'Blood tests & lab' };

/** Schalter: Seiten erst bauen, wenn die Leitsitzung freischaltet (steht in `schalter.ts`). */
export { laborprofileSichtbar } from './schalter';

/** Das Angebot, über das man zu den Blutwerten kommt: der Laborwerte-Check. */
export const beratungAngebot = preventionOffers.find((o) => o.slug === 'laborwerte-check');

/** Terminart des Knopfs: der Ersttermin des Laborwerte-Checks. */
export const beratungTerminart = beratungAngebot?.bookingType;

/**
 * Abschnitt der GOÄ, zu dem ein Laborwert gehört (nur intern, wird nicht angezeigt).
 * Nicki, 04.12.2026: verdient wird nur an M I und M II (Basislabor, steht auf der
 * Praxisrechnung), nicht an M III (Speziallabor, das Labor rechnet selbst ab).
 * Themen mit viel Basislabor (Basis-Check, Stoffwechsel, Leber) bringen der Praxis
 * mehr als Themen aus reinem M III (Vitamin D, Schilddrüse).
 */
export type LaborAbschnitt = 'M I' | 'M II' | 'M III';

export interface LaborWert {
  name: Localized;
  /** GOÄ-Abschnitt, nur intern. */
  abschnitt: LaborAbschnitt;
  /** Laborrichtwert in Euro (Faktor 1,15) aus `laborwert` in preise.ts; öffentlich nur als Summe je Thema, „ca.“ auf 5 € aufgerundet. */
  richtpreis: number;
  /** Ein Satz: was der Wert zeigt. */
  wofuer: Localized;
  /** Braucht dieser Wert Nüchternheit (auch „empfohlen“)? */
  nuechtern?: boolean;
  /** Ratgeberseite zu diesem Wert, z. B. `/ratgeber/vitamin-d-test-beim-arzt`. */
  ratgeber?: string;
}

/** Ein Wert, der je nach Frage dazukommen kann. */
export interface LaborZusatz {
  name: Localized;
  /** Wann der Wert sinnvoll ist. */
  wann: Localized;
}

export interface LaborProfil {
  /** Pfadsegment unter /bluttest/ (Deutsch und Englisch gleich). */
  slug: string;
  name: Localized;
  /** Seitentitel für Suchmaschinen (ohne Markenname, der kommt im SEO-Baustein dazu). */
  titel: Localized;
  /** Ein Satz Nutzen für die Karte der Übersicht. */
  kurz: Localized;
  /** Für wen das Thema gedacht ist. */
  fuerWen: Localized;
  /** Werte, die bei diesem Thema sinnvoll sein können. */
  werte: LaborWert[];
  /** Nüchtern oder nicht, mit Vorbereitung. */
  nuechtern: Localized;
  /** Was Sie danach wissen. */
  danach: Localized;
  /** Werte, die je nach Frage dazukommen können. */
  zusatz: LaborZusatz[];
  /** Ein zusätzlicher Satz, z. B. wann ein anderes Angebot der bessere erste Schritt ist. */
  hinweis?: Localized;
  /** Slug eines Präventionsangebots, das zum Thema passt (mit Untersuchung oder Plan). */
  angebot?: string;
  /** Passende Ratgeberseiten. */
  ratgeber: { label: Localized; path: string }[];
  /** Suchbefund, auf den sich das Thema stützt (nur intern, wird nicht angezeigt). */
  suche: string[];
}

/* ------------------------------------------------------------------ */
/* Die einzelnen Werte, einmal beschrieben und in den Themen verwendet */
/* ------------------------------------------------------------------ */

const kleinesBlutbild: LaborWert = {
  name: { de: 'Kleines Blutbild', en: 'Small blood count' },
  abschnitt: 'M II',
  richtpreis: laborwert.kleinesBlutbild,
  wofuer: {
    de: 'Zeigt, ob rote und weiße Blutkörperchen, Blutplättchen und roter Blutfarbstoff im Normbereich liegen, zum Beispiel bei Blutarmut.',
    en: 'Shows whether red and white blood cells, platelets and haemoglobin are within the normal range, for example in anaemia.',
  },
};

const grossesBlutbild: LaborWert = {
  name: { de: 'Großes Blutbild', en: 'Full blood count' },
  abschnitt: 'M II',
  richtpreis: laborwert.grossesBlutbild,
  wofuer: {
    de: 'Das kleine Blutbild und dazu die Unterscheidung der weißen Blutkörperchen.',
    en: 'The small blood count plus the differentiation of the white blood cells.',
  },
  ratgeber: '/ratgeber/grosses-blutbild-kosten',
};

const blutfette: LaborWert = {
  name: { de: 'Blutfette: Gesamtcholesterin, HDL, LDL und Triglyzeride', en: 'Blood lipids: total cholesterol, HDL, LDL and triglycerides' },
  abschnitt: 'M II',
  richtpreis: laborwert.blutfette,
  wofuer: {
    de: 'Grundlage für die Einschätzung des Risikos für Herz und Gefäße.',
    en: 'The basis for assessing the risk to the heart and blood vessels.',
  },
  ratgeber: '/ratgeber/cholesterin-blutfette',
};

const gesamtcholesterin: LaborWert = {
  name: { de: 'Gesamtcholesterin', en: 'Total cholesterol' },
  abschnitt: 'M II',
  richtpreis: laborwert.blutfette / 4,
  wofuer: {
    de: 'Gesamtmenge des Cholesterins; Grundlage für die Einschätzung des Risikos für Herz und Gefäße.',
    en: 'The total amount of cholesterol; the basis for assessing the risk to the heart and blood vessels.',
  },
};

const hdl: LaborWert = {
  name: { de: 'HDL-Cholesterin', en: 'HDL cholesterol' },
  abschnitt: 'M II',
  richtpreis: laborwert.blutfette / 4,
  wofuer: {
    de: 'Der Anteil des Cholesterins, der aus den Gefäßen abtransportiert wird.',
    en: 'The share of cholesterol that is carried away from the vessels.',
  },
};

const ldl: LaborWert = {
  name: { de: 'LDL-Cholesterin', en: 'LDL cholesterol' },
  abschnitt: 'M II',
  richtpreis: laborwert.blutfette / 4,
  wofuer: {
    de: 'Der Anteil, der sich am ehesten in den Gefäßwänden ablagert; nach ihm richten sich die meisten Empfehlungen.',
    en: 'The share most likely to build up in the vessel walls; most recommendations are based on it.',
  },
  ratgeber: '/ratgeber/cholesterin-blutfette',
};

const triglyzeride: LaborWert = {
  name: { de: 'Triglyzeride', en: 'Triglycerides' },
  abschnitt: 'M II',
  richtpreis: laborwert.blutfette / 4,
  wofuer: {
    de: 'Blutfette, die deutlich auf Zucker, Alkohol und Bewegung reagieren.',
    en: 'Blood fats that respond clearly to sugar, alcohol and exercise.',
  },
};

const blutzucker: LaborWert = {
  name: { de: 'Blutzucker nüchtern', en: 'Fasting blood sugar' },
  abschnitt: 'M II',
  richtpreis: laborwert.glukose,
  wofuer: {
    de: 'Momentaufnahme des Blutzuckers; nüchtern zeigt er, wie gut der Körper den Zucker über Nacht regelt.',
    en: 'A snapshot of blood sugar; when fasting it shows how well the body regulates sugar overnight.',
  },
  nuechtern: true,
};

const hba1c: LaborWert = {
  name: { de: 'Langzeitzucker (HbA1c)', en: 'Long-term blood sugar (HbA1c)' },
  abschnitt: 'M II',
  richtpreis: laborwert.hba1c,
  wofuer: {
    de: 'Zeigt den durchschnittlichen Blutzucker der letzten zwei bis drei Monate.',
    en: 'Shows the average blood sugar over the last two to three months.',
  },
  ratgeber: '/ratgeber/langzeitzucker-hba1c',
};

const kreatinin: LaborWert = {
  name: { de: 'Kreatinin mit Nierenfilterleistung', en: 'Creatinine with kidney filtration rate' },
  abschnitt: 'M II',
  richtpreis: laborwert.kreatinin,
  wofuer: {
    de: 'Daraus wird berechnet, wie gut die Nieren filtern.',
    en: 'Used to calculate how well the kidneys filter.',
  },
};

const harnsaeure: LaborWert = {
  name: { de: 'Harnsäure', en: 'Uric acid' },
  abschnitt: 'M II',
  richtpreis: laborwert.harnsaeure,
  wofuer: {
    de: 'Wichtig bei Gicht oder Nierensteinen; häufig erhöht bei Übergewicht.',
    en: 'Important in gout or kidney stones; often raised with excess weight.',
  },
};

const leberwerte: LaborWert = {
  name: { de: 'Leberwerte GOT, GPT und Gamma-GT', en: 'Liver values AST, ALT and gamma-GT' },
  abschnitt: 'M II',
  richtpreis: laborwert.leberwerte,
  wofuer: {
    de: 'Zeigen, ob die Leber belastet ist, zum Beispiel durch Fett, Alkohol oder Medikamente.',
    en: 'Show whether the liver is under strain, for example from fat, alcohol or medication.',
  },
};

const got: LaborWert = {
  name: { de: 'Leberwert GOT', en: 'Liver value AST (GOT)' },
  abschnitt: 'M II',
  richtpreis: laborwert.leberEinzel,
  wofuer: {
    de: 'Leberwert, der auch aus Muskeln stammt; zusammen mit GPT aussagekräftig.',
    en: 'A liver value that also comes from muscle; meaningful together with ALT.',
  },
};

const gpt: LaborWert = {
  name: { de: 'Leberwert GPT', en: 'Liver value ALT (GPT)' },
  abschnitt: 'M II',
  richtpreis: laborwert.leberEinzel,
  wofuer: {
    de: 'Der Leberwert, der am genauesten zeigt, ob Leberzellen belastet sind.',
    en: 'The liver value that shows most precisely whether liver cells are under strain.',
  },
};

const ggt: LaborWert = {
  name: { de: 'Leberwert Gamma-GT', en: 'Liver value gamma-GT' },
  abschnitt: 'M II',
  richtpreis: laborwert.leberEinzel,
  wofuer: {
    de: 'Reagiert empfindlich auf Alkohol, Medikamente und Fett in der Leber.',
    en: 'Reacts sensitively to alcohol, medication and fat in the liver.',
  },
};

const gotGpt: LaborWert = {
  name: { de: 'Leberwerte GOT und GPT', en: 'Liver values AST and ALT' },
  abschnitt: 'M II',
  richtpreis: 2 * laborwert.leberEinzel,
  wofuer: {
    de: 'Zeigen, ob die Leber belastet ist; zusammen mit den Blutplättchen ergibt sich ein Hinweis auf eine Fettleber mit Vernarbung (FIB-4-Wert).',
    en: 'Show whether the liver is under strain; together with the platelets they give an indication of fatty liver with scarring (FIB-4 score).',
  },
};

const gptGgt: LaborWert = {
  name: { de: 'Leberwerte GPT und Gamma-GT', en: 'Liver values ALT and gamma-GT' },
  abschnitt: 'M II',
  richtpreis: 2 * laborwert.leberEinzel,
  wofuer: {
    de: 'Zeigen, ob die Leber belastet ist, zum Beispiel durch Fett oder Alkohol.',
    en: 'Show whether the liver is under strain, for example from fat or alcohol.',
  },
};

const ap: LaborWert = {
  name: { de: 'Alkalische Phosphatase', en: 'Alkaline phosphatase' },
  abschnitt: 'M II',
  richtpreis: laborwert.ap,
  wofuer: {
    de: 'Hinweis auf Gallenwege und Knochenstoffwechsel.',
    en: 'An indicator for the bile ducts and bone metabolism.',
  },
};

const bilirubin: LaborWert = {
  name: { de: 'Bilirubin', en: 'Bilirubin' },
  abschnitt: 'M II',
  richtpreis: laborwert.bilirubin,
  wofuer: {
    de: 'Abbauprodukt des roten Blutfarbstoffs; zeigt, wie Leber und Galle es ausscheiden.',
    en: 'A breakdown product of haemoglobin; shows how the liver and bile excrete it.',
  },
};

const tsh: LaborWert = {
  name: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' },
  abschnitt: 'M III',
  richtpreis: laborwert.tsh,
  wofuer: {
    de: 'Der Leitwert, um zu prüfen, ob die Schilddrüse den Körper ausreichend versorgt.',
    en: 'The key value to check whether the thyroid supplies the body adequately.',
  },
  ratgeber: '/ratgeber/schilddruesenwert-tsh',
};

const ft4: LaborWert = {
  name: { de: 'Schilddrüsenhormon fT4', en: 'Thyroid hormone fT4' },
  abschnitt: 'M III',
  richtpreis: laborwert.ft4,
  wofuer: {
    de: 'Zeigt, wie viel Schilddrüsenhormon tatsächlich im Blut ist.',
    en: 'Shows how much thyroid hormone is actually in the blood.',
  },
};

const ferritin: LaborWert = {
  name: { de: 'Ferritin (Eisenspeicher)', en: 'Ferritin (iron stores)' },
  abschnitt: 'M III',
  richtpreis: laborwert.ferritin,
  wofuer: {
    de: 'Zeigt, wie gut die Eisenspeicher gefüllt sind.',
    en: 'Shows how well the iron stores are filled.',
  },
  ratgeber: '/ratgeber/ferritin-eisenmangel',
};

const crp: LaborWert = {
  name: { de: 'Entzündungswert CRP', en: 'Inflammation marker CRP' },
  abschnitt: 'M III',
  richtpreis: laborwert.crp,
  wofuer: {
    de: 'Steigt bei Entzündungen im Körper.',
    en: 'Rises with inflammation in the body.',
  },
};

const lpa: LaborWert = {
  name: { de: 'Lipoprotein(a)', en: 'Lipoprotein(a)' },
  abschnitt: 'M III',
  richtpreis: laborwert.lpa,
  wofuer: {
    de: 'Vererbter Risikowert für Herz und Gefäße, der sich im Leben kaum ändert; einmal messen genügt.',
    en: 'An inherited risk value for the heart and vessels that hardly changes over a lifetime; measuring it once is enough.',
  },
  ratgeber: '/ratgeber/lipoprotein-a',
};

const vitaminD: LaborWert = {
  name: { de: 'Vitamin D', en: 'Vitamin D' },
  abschnitt: 'M III',
  richtpreis: laborwert.vitaminD,
  wofuer: {
    de: 'Zeigt die Versorgung mit Vitamin D, das Knochen und Muskeln brauchen.',
    en: 'Shows the supply of vitamin D, which bones and muscles need.',
  },
  ratgeber: '/ratgeber/vitamin-d-test-beim-arzt',
};

const b12: LaborWert = {
  name: { de: 'Vitamin B12 und Folsäure', en: 'Vitamin B12 and folic acid' },
  abschnitt: 'M III',
  richtpreis: laborwert.vitaminB12,
  wofuer: {
    de: 'Vitamin B12 und Folsäure braucht der Körper für Blutbildung und Nerven.',
    en: 'The body needs vitamin B12 and folic acid for blood formation and the nerves.',
  },
};

const eisenTransferrin: LaborWert = {
  name: { de: 'Eisen und Transferrin', en: 'Iron and transferrin' },
  abschnitt: 'M II',
  richtpreis: laborwert.eisenTransferrin,
  wofuer: {
    de: 'Zeigen zusammen mit dem Ferritin, wie viel Eisen gerade verfügbar ist (Transferrinsättigung).',
    en: 'Together with ferritin they show how much iron is currently available (transferrin saturation).',
  },
  nuechtern: true,
};

const natriumKalium: LaborWert = {
  name: { de: 'Natrium und Kalium', en: 'Sodium and potassium' },
  abschnitt: 'M II',
  richtpreis: laborwert.natriumKalium,
  wofuer: {
    de: 'Blutsalze; zeigen den Wasser- und Salzhaushalt und sind wichtig für Herz und Muskeln.',
    en: 'Blood salts; they show the water and salt balance and are important for the heart and muscles.',
  },
};

const calcium: LaborWert = {
  name: { de: 'Calcium', en: 'Calcium' },
  abschnitt: 'M II',
  richtpreis: laborwert.calcium,
  wofuer: {
    de: 'Wichtig für Knochen, Muskeln und Nerven.',
    en: 'Important for bones, muscles and nerves.',
  },
};

const magnesium: LaborWert = {
  name: { de: 'Magnesium', en: 'Magnesium' },
  abschnitt: 'M II',
  richtpreis: laborwert.magnesium,
  wofuer: {
    de: 'Wichtig für Muskeln und Nerven; ein niedriger Wert ist aussagekräftig.',
    en: 'Important for muscles and nerves; a low value is meaningful.',
  },
};

const zink: LaborWert = {
  name: { de: 'Zink', en: 'Zinc' },
  abschnitt: 'M III',
  richtpreis: laborwert.zink,
  wofuer: {
    de: 'Spurenelement, das Haut, Haare und Abwehr brauchen; der Wert schwankt mit Tageszeit und Mahlzeiten.',
    en: 'A trace element needed by the skin, hair and immune system; the value varies with the time of day and meals.',
  },
  nuechtern: true,
};

/** Wiederkehrende Sätze zur Vorbereitung. */
const nuechternJa: Localized = {
  de: 'Bitte kommen Sie dafür nüchtern: mindestens acht Stunden ohne Essen. Wasser dürfen Sie trinken; Getränke mit Zucker oder Milch zählen wie Essen. Für die Blutabnahme vereinbaren wir einen eigenen kurzen Termin am Morgen.',
  en: 'Please come fasting for this: at least eight hours without food. You may drink water; drinks with sugar or milk count as food. We arrange a separate short appointment in the morning for the blood draw.',
};

/** Biotin-Hinweis im Wortlaut des Ratgebers „Blutabnahme nüchtern“. */
export const biotinVorher: Localized = {
  de: 'Bitte nennen Sie uns Ihre Nahrungsergänzung. Präparate mit Biotin, wie sie in vielen Mitteln für Haare und Nägel stecken, können einige Messungen stören, zum Beispiel Schilddrüsenwerte. Lassen Sie Biotin drei Tage vor der Blutabnahme weg.',
  en: 'Please tell us about your supplements. Products containing biotin, found in many hair and nail products, can interfere with some tests, for example thyroid values. Leave out biotin for three days before the blood draw.',
};

/* ------------------------------------------------------------------ */
/* Die Themen. Reihenfolge = Reihenfolge der Übersicht.               */
/* ------------------------------------------------------------------ */

export const laborProfile: LaborProfil[] = [
  {
    slug: 'basis',
    name: { de: 'Basis-Check Blut', en: 'Basic blood check' },
    titel: { de: 'Basis-Check Blut: Bluttest in Langenfeld', en: 'Basic blood check: blood test in Langenfeld' },
    kurz: { de: 'Der Überblick über zentrale Blutwerte in einem Schritt.', en: 'An overview of key blood values in one step.' },
    fuerWen: {
      de: 'Für Erwachsene, die zentrale Organ- und Stoffwechselwerte in einem Schritt sehen möchten, zum Beispiel weil der letzte Bluttest lange her ist.',
      en: 'For adults who want to see key organ and metabolic values in one step, for example because their last blood test was a long time ago.',
    },
    werte: [grossesBlutbild, blutfette, blutzucker, hba1c, kreatinin, harnsaeure, leberwerte],
    nuechtern: {
      de: `${nuechternJa.de} Grund ist der Nüchternzucker. Die Blutfette brauchen meist keine Nüchternheit; sind die Triglyzeride sehr hoch, wiederholen wir die Messung nüchtern.`,
      en: `${nuechternJa.en} The reason is fasting blood sugar. Blood lipids usually do not need fasting; if the triglycerides are very high, we repeat the measurement while fasting.`,
    },
    danach: {
      de: 'Ob Blutbild, Blutfette, Blutzucker, Nieren- und Leberwerte im Normbereich liegen.',
      en: 'Whether your blood count, blood lipids, blood sugar, kidney and liver values are within the normal range.',
    },
    zusatz: [
      { name: tsh.name, wann: { de: 'wenn Sie auch die Schilddrüse sehen möchten', en: 'if you would also like to check your thyroid' } },
      { name: ferritin.name, wann: { de: 'bei Müdigkeit, Haarausfall oder starker Regelblutung', en: 'with tiredness, hair loss or heavy periods' } },
      { name: lpa.name, wann: { de: 'einmal im Leben, besonders bei Herzinfarkt oder Schlaganfall in der Familie', en: 'once in a lifetime, especially with heart attacks or strokes in the family' } },
      { name: vitaminD.name, wann: { de: 'auf Wunsch, zum Beispiel am Ende des Winters', en: 'on request, for example at the end of winter' } },
    ],
    angebot: 'gesundheitscheck',
    ratgeber: [
      { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
      { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
    ],
    suche: ['großes blutbild kosten', 'blutbild machen lassen', 'blutcheck kosten', 'bluttest kosten'],
  },
  {
    slug: 'herz-blutfette',
    name: { de: 'Herz und Blutfette', en: 'Heart and blood lipids' },
    titel: { de: 'Cholesterin und Lp(a) testen lassen in Langenfeld', en: 'Cholesterol and Lp(a) blood test in Langenfeld' },
    kurz: { de: 'Cholesterin, Langzeitzucker und einmal im Leben Lipoprotein(a).', en: 'Cholesterol, long-term blood sugar and, once in a lifetime, lipoprotein(a).' },
    fuerWen: {
      de: 'Ab etwa 35 Jahren, früher bei Herzinfarkt oder Schlaganfall in der Familie, bei Rauchen, Bluthochdruck oder Übergewicht.',
      en: 'From about 35, earlier with heart attacks or strokes in the family, if you smoke, have high blood pressure or excess weight.',
    },
    werte: [gesamtcholesterin, hdl, ldl, triglyzeride, hba1c, kreatinin, lpa],
    nuechtern: {
      de: 'Nicht nötig. Sind die Triglyzeride sehr hoch, wiederholen wir die Messung nüchtern.',
      en: 'Not necessary. If the triglycerides are very high, we repeat the measurement while fasting.',
    },
    danach: {
      de: 'Ihre Blutfette, Ihren Langzeitzucker, Ihre Nierenfunktion und den vererbten Wert Lipoprotein(a). Zusammen mit Blutdruck und Rauchen lässt sich daraus Ihr Risiko für Herz und Gefäße in den nächsten zehn Jahren einschätzen.',
      en: 'Your blood lipids, your long-term blood sugar, your kidney function and the inherited value lipoprotein(a). Together with blood pressure and smoking, this allows an estimate of your risk to the heart and vessels over the next ten years.',
    },
    zusatz: [
      { name: crp.name, wann: { de: 'als hochempfindlicher Wert, wenn das Bild genauer sein soll', en: 'as a high-sensitivity value if you want a more detailed picture' } },
      { name: blutzucker.name, wann: { de: 'wenn Sie ohnehin nüchtern kommen', en: 'if you are coming fasting anyway' } },
    ],
    hinweis: {
      de: 'Wer Lipoprotein(a) schon einmal bestimmt hat, braucht es nicht noch einmal.',
      en: 'If you have had lipoprotein(a) measured before, you do not need it again.',
    },
    angebot: 'gesundheitscheck',
    ratgeber: [
      { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
      { label: { de: 'Lipoprotein(a)', en: 'Lipoprotein(a)' }, path: '/ratgeber/lipoprotein-a' },
      { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
    ],
    suche: ['cholesterin testen lassen', 'lipoprotein a testen lassen kosten', 'bluttest herzinfarkt'],
  },
  {
    slug: 'stoffwechsel-gewicht',
    name: { de: 'Stoffwechsel und Gewicht', en: 'Metabolism and weight' },
    titel: { de: 'Stoffwechsel und Gewicht: Blutwerte in Langenfeld', en: 'Metabolism and weight: blood tests in Langenfeld' },
    kurz: { de: 'Zucker, Blutfette, Harnsäure, Leber und Schilddrüse auf einen Blick.', en: 'Sugar, blood lipids, uric acid, liver and thyroid at a glance.' },
    fuerWen: {
      de: 'Bei Übergewicht oder größerem Bauchumfang, vor einer Gewichtsabnahme oder wenn Diabetes in der Familie vorkommt.',
      en: 'With excess weight or a larger waist, before losing weight or if diabetes runs in the family.',
    },
    werte: [blutfette, blutzucker, hba1c, kreatinin, harnsaeure, gotGpt, kleinesBlutbild, tsh],
    nuechtern: {
      de: `${nuechternJa.de} Grund ist der Nüchternzucker.`,
      en: `${nuechternJa.en} The reason is fasting blood sugar.`,
    },
    danach: {
      de: 'Wie Zucker- und Fettstoffwechsel, Harnsäure, Nieren und Schilddrüse stehen und ob die Leberwerte auf eine Fettleber hinweisen.',
      en: 'How your sugar and fat metabolism, uric acid, kidneys and thyroid are doing and whether the liver values point to a fatty liver.',
    },
    zusatz: [{ name: ggt.name, wann: { de: 'wenn Alkohol oder Medikamente die Leber belasten können', en: 'if alcohol or medication may be straining the liver' } }],
    angebot: 'gewicht-und-stoffwechsel',
    ratgeber: [
      { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
      { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
    ],
    suche: ['blutwerte übergewicht', 'stoffwechsel testen lassen', 'blutzucker testen lassen'],
  },
  {
    slug: 'leber',
    name: { de: 'Leber', en: 'Liver' },
    titel: { de: 'Leberwerte testen lassen in Langenfeld', en: 'Liver function blood test in Langenfeld' },
    kurz: { de: 'Alle wichtigen Leberwerte und ein Hinweis auf eine Fettleber.', en: 'All important liver values and an indication of fatty liver.' },
    fuerWen: {
      de: 'Für alle, die ihre Leberwerte kennen möchten, zum Beispiel bei Übergewicht, regelmäßigem Alkohol oder Dauermedikamenten.',
      en: 'For anyone who wants to know their liver values, for example with excess weight, regular alcohol or long-term medication.',
    },
    werte: [got, gpt, ggt, ap, bilirubin, kleinesBlutbild],
    nuechtern: {
      de: 'Nicht nötig. Bitte 24 bis 48 Stunden vorher keinen intensiven Sport, denn GOT stammt auch aus den Muskeln.',
      en: 'Not necessary. Please avoid intense exercise for 24 to 48 hours beforehand, because AST also comes from muscle.',
    },
    danach: {
      de: 'Ob die Leberwerte erhöht sind und, berechnet aus GOT, GPT, Blutplättchen und Alter, wie hoch das Risiko einer Vernarbung der Leber ist (FIB-4-Wert).',
      en: 'Whether your liver values are raised and, calculated from AST, ALT, platelets and age, how high the risk of liver scarring is (FIB-4 score).',
    },
    zusatz: [
      { name: blutfette.name, wann: { de: 'weil Fettleber, Blutfette und Zucker oft zusammenhängen', en: 'because fatty liver, blood lipids and sugar are often linked' } },
      { name: hba1c.name, wann: { de: 'aus demselben Grund', en: 'for the same reason' } },
    ],
    angebot: 'gewicht-und-stoffwechsel',
    ratgeber: [{ label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' }],
    suche: ['leberwerte testen lassen kosten', 'leberwerte bestimmen lassen', 'fettleber blutwerte'],
  },
  {
    slug: 'schilddruese',
    name: { de: 'Schilddrüse', en: 'Thyroid' },
    titel: { de: 'Schilddrüsenwerte testen lassen in Langenfeld', en: 'Thyroid blood test in Langenfeld' },
    kurz: { de: 'Der Schilddrüsenwert TSH und das freie Schilddrüsenhormon.', en: 'The thyroid value TSH and free thyroid hormone.' },
    fuerWen: {
      de: 'Bei Fragen zur Schilddrüse, zum Beispiel bei anhaltender Müdigkeit, Haarausfall oder Kinderwunsch, bei Schilddrüsenerkrankungen in der Familie oder zur Kontrolle bekannter Werte.',
      en: 'With questions about the thyroid, for example with persistent tiredness, hair loss or when trying to conceive, with thyroid disease in the family or to check known values.',
    },
    werte: [tsh, ft4],
    nuechtern: {
      de: 'Nicht nötig. Lassen Sie Biotin drei Tage vor der Blutabnahme weg, weil es Schilddrüsenwerte stören kann. Schilddrüsentabletten nehmen Sie an diesem Tag erst nach der Blutabnahme, alle anderen Medikamente wie gewohnt.',
      en: 'Not necessary. Leave out biotin for three days before the blood draw, because it can interfere with thyroid values. On that day take thyroid tablets only after the blood draw, all other medication as usual.',
    },
    danach: {
      de: 'Ob Ihre Schilddrüse den Körper normal versorgt oder eine Über- oder Unterfunktion vorliegt.',
      en: 'Whether your thyroid supplies the body normally or whether it is overactive or underactive.',
    },
    zusatz: [
      {
        name: { de: 'Schilddrüsenhormon fT3', en: 'Thyroid hormone fT3' },
        wann: { de: 'vor allem bei Verdacht auf eine Überfunktion', en: 'especially if an overactive thyroid is suspected' },
      },
    ],
    hinweis: {
      de: 'Als erster Schritt genügt oft das TSH allein. Was in Ihrem Fall sinnvoll ist, besprechen wir im Termin.',
      en: 'As a first step, TSH alone is often enough. We discuss what makes sense in your case at the appointment.',
    },
    ratgeber: [{ label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' }],
    suche: ['schilddrüse testen lassen kosten', 'blutuntersuchung schilddrüse'],
  },
  {
    slug: 'muedigkeit',
    name: { de: 'Müdigkeit und Erschöpfung', en: 'Tiredness and exhaustion' },
    titel: { de: 'Blutwerte bei Müdigkeit: Bluttest in Langenfeld', en: 'Blood tests for tiredness in Langenfeld' },
    kurz: { de: 'Die Blutwerte, die bei anhaltender Müdigkeit weiterhelfen.', en: 'The blood values that help with persistent tiredness.' },
    fuerWen: {
      de: 'Für alle, die seit Wochen ungewöhnlich müde sind und wissen möchten, ob ein Blutwert dahintersteckt.',
      en: 'For anyone who has been unusually tired for weeks and wants to know whether a blood value is behind it.',
    },
    werte: [blutzucker, grossesBlutbild, gptGgt, crp, tsh, ferritin],
    nuechtern: {
      de: `${nuechternJa.de} Grund ist der Nüchternzucker.`,
      en: `${nuechternJa.en} The reason is fasting blood sugar.`,
    },
    danach: {
      de: 'Ob Blutarmut, Eisenmangel, eine Entzündung, der Blutzucker, die Leber oder die Schilddrüse als Ursache in Frage kommen. Sind alle Werte unauffällig, besprechen wir mit Ihnen die nächsten Schritte.',
      en: 'Whether anaemia, iron deficiency, inflammation, blood sugar, the liver or the thyroid could be the cause. If all values are normal, we discuss the next steps with you.',
    },
    zusatz: [
      { name: b12.name, wann: { de: 'bei pflanzlicher Ernährung oder im höheren Alter', en: 'with a plant-based diet or at an older age' } },
      { name: vitaminD.name, wann: { de: 'auf Wunsch', en: 'on request' } },
    ],
    ratgeber: [
      { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
      { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
      { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
    ],
    suche: ['blutwerte müdigkeit', 'welche blutwerte müdigkeit', 'blutwerte bei ständiger müdigkeit'],
  },
  {
    slug: 'haarausfall',
    name: { de: 'Haarausfall', en: 'Hair loss' },
    titel: { de: 'Blutwerte bei Haarausfall in Langenfeld', en: 'Blood tests for hair loss in Langenfeld' },
    kurz: { de: 'Eisenspeicher, Blutbild und Schilddrüse: die Blutwerte bei Haarausfall, für Frauen und Männer.', en: 'Iron stores, blood count and thyroid: the blood values for hair loss, for women and men.' },
    fuerWen: {
      de: 'Für Frauen und Männer, deren Haar dünner wird oder vermehrt ausfällt und die zuerst die Blutwerte klären möchten.',
      en: 'For women and men whose hair is getting thinner or falling out more and who want to clarify the blood values first.',
    },
    werte: [ferritin, kleinesBlutbild, tsh],
    nuechtern: {
      de: 'Nicht nötig. Lassen Sie Biotin, wie es in vielen Mitteln für Haare und Nägel steckt, drei Tage vor der Blutabnahme weg, weil es einige Laborwerte stören kann.',
      en: 'Not necessary. Leave out biotin, found in many hair and nail products, for three days before the blood draw, because it can interfere with some lab values.',
    },
    danach: {
      de: 'Ob Eisenmangel, Blutarmut oder die Schilddrüse am Haarausfall beteiligt sein können.',
      en: 'Whether iron deficiency, anaemia or the thyroid may play a part in the hair loss.',
    },
    zusatz: [
      {
        name: crp.name,
        wann: { de: 'bei einem Infekt oder Verdacht auf eine Entzündung, damit sich der Eisenspeicher richtig lesen lässt', en: 'with an infection or suspected inflammation, so that the iron stores can be read correctly' },
      },
      {
        name: b12.name,
        wann: { de: 'bei veganer Ernährung, Magen- oder Darmerkrankungen oder bestimmten Dauermedikamenten', en: 'with a vegan diet, stomach or bowel conditions or certain long-term medication' },
      },
      {
        name: { de: 'Hormone bei Frauen (Testosteron, SHBG, DHEA-S und Prolaktin)', en: 'Hormones in women (testosterone, SHBG, DHEA-S and prolactin)' },
        wann: {
          de: 'bei Akne, vermehrter Körperbehaarung oder Zyklusstörungen; am besten morgens an Zyklustag 2 bis 5, unter der Pille kaum aussagekräftig',
          en: 'with acne, increased body hair or cycle disorders; ideally in the morning on cycle day 2 to 5, hardly meaningful while on the pill',
        },
      },
      { name: { de: 'Zink und Vitamin D', en: 'Zinc and vitamin D' }, wann: { de: 'auf ausdrücklichen Wunsch', en: 'at your express request' } },
    ],
    hinweis: {
      de: 'Männer mit dem typischen Muster aus Geheimratsecken und lichter werdendem Hinterkopf brauchen meist keine Blutwerte. Für sie ist die Haarsprechstunde der passende erste Schritt.',
      en: 'Men with the typical pattern of a receding hairline and thinning at the crown usually do not need blood tests. For them, the hair consultation is the right first step.',
    },
    angebot: 'haare',
    ratgeber: [
      { label: { de: 'Haarausfall: Was tun?', en: 'Hair loss: what to do?' }, path: '/ratgeber/haarausfall-was-tun' },
      { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
    ],
    suche: ['laborprofil haarausfall', 'haarausfall welche blutwerte', 'haarausfall blutwerte kosten'],
  },
  {
    slug: 'vitamin-d',
    name: { de: 'Vitamin D', en: 'Vitamin D' },
    titel: { de: 'Vitamin-D-Spiegel bestimmen lassen in Langenfeld', en: 'Vitamin D level blood test in Langenfeld' },
    kurz: { de: 'Ihr Vitamin-D-Spiegel, eingeordnet und erklärt.', en: 'Your vitamin D level, assessed and explained.' },
    fuerWen: {
      de: 'Für alle, die ihren Vitamin-D-Spiegel kennen möchten, zum Beispiel am Ende des Winters oder nach einigen Monaten Einnahme.',
      en: 'For anyone who wants to know their vitamin D level, for example at the end of winter or after a few months of taking it.',
    },
    werte: [vitaminD],
    nuechtern: { de: 'Nicht nötig.', en: 'Not necessary.' },
    danach: {
      de: 'Ob Ihr Spiegel im Mangel-, Grau- oder Zielbereich liegt und ob eine Einnahme sinnvoll ist.',
      en: 'Whether your level is in the deficient, borderline or target range and whether taking vitamin D makes sense.',
    },
    zusatz: [
      { name: calcium.name, wann: { de: 'wenn Sie hohe Dosen einnehmen', en: 'if you take high doses' } },
      { name: { de: 'Vitamin B12, Eisen und Mineralstoffe', en: 'Vitamin B12, iron and minerals' }, wann: { de: 'wenn Sie Ihre Versorgung insgesamt kennen möchten', en: 'if you want to know your overall supply' } },
    ],
    ratgeber: [{ label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' }],
    suche: ['vitamin d testen lassen kosten', 'vitamin d spiegel bestimmen lassen'],
  },
  {
    slug: 'vitamine-mineralstoffe',
    name: { de: 'Vitamine, Eisen und Mineralstoffe', en: 'Vitamins, iron and minerals' },
    titel: { de: 'Bluttest Vitamine und Mineralstoffe in Langenfeld', en: 'Vitamin and mineral blood test in Langenfeld' },
    kurz: { de: 'Vitamin B12, Folsäure, Eisen und Mineralstoffe auf einen Blick.', en: 'Vitamin B12, folic acid, iron and minerals at a glance.' },
    fuerWen: {
      de: 'Bei pflanzlicher Ernährung, starker Regelblutung oder viel Sport und für alle, die ihre Versorgung kennen möchten, auch vor der Einnahme von Präparaten.',
      en: 'With a plant-based diet, heavy periods or a lot of sport, and for anyone who wants to know their supply, including before taking supplements.',
    },
    werte: [kleinesBlutbild, b12, ferritin, eisenTransferrin, natriumKalium, calcium, magnesium, zink],
    nuechtern: {
      de: 'Für Zink und Eisen empfohlen: mindestens acht Stunden ohne Essen, Wasser ist erlaubt. Dafür vereinbaren wir einen eigenen kurzen Termin am Morgen. Vitamin- und Mineralstoffpräparate nehmen Sie an diesem Tag erst nach der Blutabnahme.',
      en: 'Recommended for zinc and iron: at least eight hours without food, water is allowed. For this we arrange a separate short appointment in the morning. On that day take vitamin and mineral supplements only after the blood draw.',
    },
    danach: {
      de: 'Ob Vitamin B12, Folsäure und Eisen ausreichen, ob eine Blutarmut besteht und wie Blutsalze, Magnesium und Zink stehen.',
      en: 'Whether vitamin B12, folic acid and iron are sufficient, whether there is anaemia and how blood salts, magnesium and zinc are doing.',
    },
    zusatz: [{ name: vitaminD.name, wann: { de: 'auf Wunsch dazu, besonders im Winter', en: 'on request, especially in winter' } }],
    ratgeber: [
      { label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
      { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
    ],
    suche: ['bluttest vitamine', 'blutwerte vitamine und mineralstoffe kosten', 'eisenmangel testen lassen'],
  },
];

export function laborProfilPfad(slug: string): string {
  return `${LABOR_PFAD}/${slug}`;
}

/**
 * Laborkosten eines Themas (Leitsitzung 07.12.2026): Summe der Werte oben, auf volle 5 € aufgerundet. Werte,
 * die je nach Frage dazukommen, sind nicht enthalten; ihren Betrag nennen wir vorher schriftlich.
 */
export function profilLaborCa(p: LaborProfil): { von: number } {
  return laborCaAus(...p.werte.map((w) => w.richtpreis));
}

/** Kostenzeile eines Themas: Laborkosten mit Betrag und klar dazu das ärztliche Honorar des Laborwerte-Checks. */
export function profilKosten(p: LaborProfil): Localized {
  const labor = profilLaborCa(p);
  return {
    de: `Laborwerte-Check zu diesem Thema: ärztliches Honorar ${caDe(zweiTermineWeg.werte)} für beide Termine, ${zzglLaborDe(labor)} für die Werte oben. Kommen je nach Frage Werte dazu, nennen wir Ihnen den Betrag vorher schriftlich.`,
    en: `Blood test check for this topic: medical fee ${caEn(zweiTermineWeg.werte)} for both appointments, ${zzglLaborEn(labor)} for the values above. If further values are added for your question, we tell you the amount in writing beforehand.`,
  };
}

/** Kurze Kostenzeile für die Karten der Übersicht. */
export function profilKostenKurz(p: LaborProfil): Localized {
  const labor = profilLaborCa(p);
  return {
    de: `Honorar ${caDe(zweiTermineWeg.werte)}, ${zzglLaborDe(labor)}`,
    en: `Fee ${caEn(zweiTermineWeg.werte)}, ${zzglLaborEn(labor)}`,
  };
}

/** Ein Thema ist fertig, sobald seine Werte eingetragen sind. */
export function profilFertig(p: LaborProfil): boolean {
  return p.werte.length > 0;
}

/** Adresse des Knopfs zum Laborwerte-Check. */
export function beratungHref(terminPfad: string): string {
  return bookingHref(terminPfad, beratungTerminart, site.booking.embedUrl, 'praevention');
}

/** Spannweite der Laborkosten über alle Themen, z. B. „(ca. 20 bis 65 €)“. */
export function laborCaSpanne(): { von: number; bis: number } {
  const alle = laborProfile.filter(profilFertig).map((p) => profilLaborCa(p).von);
  return { von: Math.min(...alle), bis: Math.max(...alle) };
}

/** Kostenzeile der Übersicht: Honorar und Laborkosten je nach Thema. */
export function hubKosten(): Localized {
  const spanne = laborCaSpanne();
  return {
    de: `Laborwerte-Check: ärztliches Honorar ${caDe(zweiTermineWeg.werte)} für beide Termine, ${zzglLaborDe(spanne)} je nach Thema. Den Betrag für jedes Thema sehen Sie auf seiner Seite; die voraussichtlichen Kosten erhalten Sie vor der Blutabnahme schriftlich.`,
    en: `Blood test check: medical fee ${caEn(zweiTermineWeg.werte)} for both appointments, ${zzglLaborEn(spanne)} depending on the topic. You can see the amount for each topic on its page; you receive the expected costs in writing before any blood is taken.`,
  };
}

/** Texte der Übersicht /bluttest/. */
export const laborHub = {
  meta: {
    title: {
      de: 'Bluttest in Langenfeld: welche Blutwerte zu Ihrer Frage passen',
      en: 'Blood tests in Langenfeld: which blood values fit your question',
    },
    description: {
      de: 'Bluttest ohne Überweisung in Langenfeld: welche Blutwerte bei Herz, Leber, Schilddrüse, Müdigkeit, Haarausfall oder Vitaminen sinnvoll sind.',
      en: 'Blood tests without a referral in Langenfeld: which blood values make sense for heart, liver, thyroid, tiredness, hair loss or vitamins.',
    },
    eyebrow: laborBereich,
    lead: {
      de: 'Herz, Leber, Schilddrüse, Müdigkeit oder Haare: Hier sehen Sie, welche Blutwerte zu welcher Frage passen. Im Laborwerte-Check wählen wir die Werte gemeinsam mit Ihnen aus, nehmen Blut ab und erklären Ihnen jedes Ergebnis. Ohne Überweisung.',
      en: 'Heart, liver, thyroid, tiredness or hair: here you can see which blood values fit which question. In the blood test check we choose the values together with you, take your blood and explain every result. No referral needed.',
    },
  },
  themenTitle: { de: 'Welche Werte passen zu Ihrer Frage?', en: 'Which values fit your question?' },
  themenLead: {
    de: 'Zu jedem Thema finden Sie die Werte, die sinnvoll sein können, und wofür sie stehen. Im Termin stellen wir die Auswahl für Sie zusammen und ergänzen sie, wo es passt.',
    en: 'For each topic you will find the values that can make sense and what they stand for. At the appointment we put the selection together for you and add to it where it fits.',
  },
  ablaufTitle: { de: 'So kommen Sie zu Ihren Blutwerten', en: 'How to get your blood values' },
  ablauf: {
    de: [
      'Laborwerte-Check online buchen. Im ersten Termin besprechen wir Ihre Frage und wählen gemeinsam die passenden Werte aus.',
      'Blutabnahme, meist gleich im selben Termin. Sind Werte dabei, für die Sie nüchtern sein sollten, vereinbaren wir dafür einen Termin am Morgen.',
      'Befundbesprechung: Sie erhalten jedes Ergebnis schriftlich mit ärztlicher Einordnung und besprechen es mit uns.',
    ],
    en: [
      'Book the blood test check online. At the first appointment we discuss your question and choose the right values together.',
      'Blood draw, usually at the same appointment. If some values require fasting, we arrange a morning appointment for them.',
      'Results discussion: you receive every result in writing with a medical explanation and discuss it with us.',
    ],
  },
  nuechternTitle: { de: 'Nüchtern oder nicht?', en: 'Fasting or not?' },
  nuechtern: {
    de: 'Für die meisten Werte müssen Sie nicht nüchtern sein. Wo es nötig ist, steht es beim Thema; dafür vereinbaren wir einen eigenen kurzen Termin zur Blutabnahme. Für alle anderen Werte nehmen wir auch am Abend oder am Samstag Blut ab.',
    en: 'For most values you do not need to fast. Where it is needed, the topic says so; for this we arrange a separate short appointment for the blood draw. For all other values we also take blood in the evening or on Saturdays.',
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
      q: { de: 'Kann ich Werte aus mehreren Themen kombinieren?', en: 'Can I combine values from several topics?' },
      a: {
        de: 'Ja. Wir stellen Ihre Blutuntersuchung individuell zusammen. Jeder Wert wird nur einmal bestimmt, auch wenn er zu zwei Themen gehört.',
        en: 'Yes. We put your blood tests together individually. Each value is measured only once, even if it belongs to two topics.',
      },
    },
    {
      q: { de: 'Was kostet der Bluttest?', en: 'What does the blood test cost?' },
      a: {
        de: `Das ärztliche Honorar für beide Termine des Laborwerte-Checks beträgt ${caDe(zweiTermineWeg.werte)}. Dazu kommen die Laborkosten, je nach Thema ca. ${laborCaSpanne().von} bis ${laborCaSpanne().bis} €; den Betrag für jedes Thema sehen Sie auf seiner Seite. Die voraussichtlichen Kosten Ihrer Auswahl erhalten Sie vor der Blutabnahme schriftlich.`,
        en: `The medical fee for both appointments of the blood test check is ${caEn(zweiTermineWeg.werte)}. Lab costs come on top, depending on the topic approx. €${laborCaSpanne().von}–${laborCaSpanne().bis}; you can see the amount for each topic on its page. You receive the expected costs of your selection in writing before any blood is taken.`,
      },
    },
    {
      q: { de: 'Wie bekomme ich mein Ergebnis?', en: 'How do I get my result?' },
      a: {
        de: 'Schriftlich, mit einer ärztlichen Einordnung jedes Werts, und im Gespräch. Die meisten Werte liegen nach wenigen Tagen vor.',
        en: 'In writing, with a medical explanation of each value, and in a conversation. Most values are available after a few days.',
      },
    },
  ],
};
