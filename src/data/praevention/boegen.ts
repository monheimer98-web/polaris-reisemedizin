/**
 * Bögen zum Ausdrucken für die Sprechstunde Ernährung, Gewicht und Stoffwechsel
 * (Nicki 05.12.2026: „Sollen wir den Patienten noch irgendwas mitgeben? Irgendwas, womit die auch was
 * machen können?“ – „Ja, bau das“):
 *
 *   1. Fragebogen vor dem ersten Termin (2 Seiten)
 *   2. Ernährungsprotokoll über drei Tage (3 Seiten)
 *   3. Wochenbogen für die Zeit zwischen den Verlaufsterminen (1 Seite)
 *
 * Die Bögen werden zu Hause ausgedruckt, von Hand ausgefüllt und zum Termin mitgebracht. Die Seite
 * speichert und überträgt keine Angaben. Zweck: Im Termin bleibt mehr Zeit für Gespräch und Plan; die
 * Praxis hat keine MFA, jede Minute im Termin ist Inhaberzeit.
 *
 * Streng wie die Angebotsseite (§ 10 HWG, BGH I ZR 74/25): kein Arzneimittel, keine Wirkstoffgruppe,
 * keine Andeutung einer Behandlung mit Mitteln, keine Gewichtsversprechen. Gefragt wird nur neutral nach
 * „Medikamenten, die Sie regelmäßig nehmen“.
 *
 * Inhalt entspricht dem „Ablauf heute“ des Ersttermins in der Praxissoftware (Ziel und Geschichte, Alltag,
 * Vorgeschichte). Ärztliches Gegenlesen steht aus: siehe BOEGEN_GEPRUEFT.
 */
import type { Localized } from '../types';

/** Pfad der Seite mit den Bögen (Deutsch und Englisch gleich). */
export const BOEGEN_PFAD = '/praevention/gewicht-und-stoffwechsel/vorbereitung';

/** Auf true setzen, sobald Nicki oder Alex die Bögen gegengelesen haben (Stand 05.12.2026: offen). */
export const BOEGEN_GEPRUEFT = false;

export type BogenId = 'fragebogen' | 'protokoll' | 'wochenbogen';

export type BogenFeld =
  /** Frage mit einer Schreiblinie in derselben Zeile */
  | { art: 'zeile'; label: Localized }
  /** Frage mit mehreren Schreiblinien darunter */
  | { art: 'zeilen'; label: Localized; zeilen: number }
  /** Mehrere kurze Felder nebeneinander (Zahl mit Einheit) */
  | { art: 'kurz'; felder: { label: Localized; einheit?: Localized }[] }
  /** Kästchen zum Ankreuzen, auf Wunsch mit einer freien Zeile am Ende */
  | { art: 'auswahl'; label: Localized; optionen: Localized<string[]>; frei?: Localized };

export interface BogenAbschnitt {
  titel: Localized;
  felder: BogenFeld[];
}

export const boegenSeite = {
  meta: {
    title: {
      de: 'Ernährungsprotokoll und Fragebogen zum Ausdrucken',
      en: 'Food diary and questionnaire to print',
    },
    description: {
      de: 'Vorlagen zum Ausdrucken für Ihren Termin zu Ernährung, Gewicht und Stoffwechsel in Langenfeld: Fragebogen, Ernährungsprotokoll über drei Tage und Wochenbogen.',
      en: 'Printable templates for your appointment on nutrition, weight and metabolism in Langenfeld: questionnaire, three-day food diary and weekly sheet.',
    },
    eyebrow: { de: 'Prävention', en: 'Prevention' },
    lead: {
      de: 'Drei Bögen für Ihre Sprechstunde Ernährung, Gewicht und Stoffwechsel. Sie füllen sie zu Hause in Ruhe aus und bringen sie mit. So bleibt im Termin mehr Zeit für das Gespräch und für Ihren Plan.',
      en: 'Three sheets for your consultation on nutrition, weight and metabolism. You fill them in at home at your own pace and bring them along. That leaves more time in the appointment for the conversation and for your plan.',
    },
  },
  crumb: { de: 'Bögen zum Ausdrucken', en: 'Sheets to print' },
  soGehtEs: {
    titel: { de: 'So nutzen Sie die Bögen', en: 'How to use the sheets' },
    text: {
      de: [
        'Drucken Sie die Bögen aus und füllen Sie sie von Hand aus. Im Druckfenster können Sie statt eines Druckers auch „Als PDF sichern“ wählen.',
        'Diese Seite speichert und überträgt keine Angaben. Bringen Sie die ausgefüllten Bögen einfach zum Termin mit.',
      ],
      en: [
        'Print the sheets and fill them in by hand. In the print dialog you can also choose “Save as PDF” instead of a printer.',
        'This page does not store or transmit any information. Simply bring the completed sheets to your appointment.',
      ],
    },
    alle: { de: 'Alle drei Bögen drucken', en: 'Print all three sheets' },
  },
  /** Karten oben auf der Seite: wann welcher Bogen dran ist. */
  karten: [
    {
      id: 'fragebogen' as BogenId,
      titel: { de: 'Fragebogen', en: 'Questionnaire' },
      wann: { de: 'Vor dem ersten Termin', en: 'Before the first appointment' },
      text: {
        de: 'Ihr Ziel, Ihr Gewicht bisher, Essen und Trinken im Alltag, Bewegung, Schlaf und Ihre Gesundheit. Zwei Seiten, etwa 15 Minuten.',
        en: 'Your goal, your weight so far, everyday eating and drinking, physical activity, sleep and your health. Two pages, about 15 minutes.',
      },
      knopf: { de: 'Fragebogen drucken', en: 'Print the questionnaire' },
    },
    {
      id: 'protokoll' as BogenId,
      titel: { de: 'Ernährungsprotokoll', en: 'Food diary' },
      wann: { de: 'In den Tagen vor dem ersten Termin', en: 'In the days before the first appointment' },
      text: {
        de: 'Drei Tage lang schreiben Sie auf, was Sie essen und trinken. Drei Seiten, eine je Tag.',
        en: 'For three days you write down what you eat and drink. Three pages, one per day.',
      },
      knopf: { de: 'Ernährungsprotokoll drucken', en: 'Print the food diary' },
    },
    {
      id: 'wochenbogen' as BogenId,
      titel: { de: 'Wochenbogen', en: 'Weekly sheet' },
      wann: { de: 'Zwischen den Verlaufsterminen', en: 'Between follow-up appointments' },
      text: {
        de: 'Einmal pro Woche tragen Sie Gewicht, Taille und Bewegung ein und notieren, was gut lief. Eine Seite für vier Wochen.',
        en: 'Once a week you note weight, waist and activity and what went well. One page for four weeks.',
      },
      knopf: { de: 'Wochenbogen drucken', en: 'Print the weekly sheet' },
    },
  ],
  /** Kopf jedes gedruckten Blatts. */
  kopf: {
    name: { de: 'Name, Vorname', en: 'Surname, first name' },
    geburt: { de: 'Geburtsdatum', en: 'Date of birth' },
    datum: { de: 'Datum', en: 'Date' },
    praxis: { de: 'Sprechstunde Ernährung, Gewicht und Stoffwechsel', en: 'Consultation on nutrition, weight and metabolism' },
  },
};

// --- 1. Fragebogen ---------------------------------------------------------------------------------

export const fragebogen = {
  titel: { de: 'Fragebogen vor dem ersten Termin', en: 'Questionnaire before the first appointment' },
  hinweis: {
    de: 'Bitte füllen Sie den Bogen in Ruhe aus und bringen Sie ihn zum ersten Termin mit. Was Sie nicht wissen oder lieber im Gespräch sagen möchten, lassen Sie einfach frei.',
    en: 'Please take your time to fill in this sheet and bring it to your first appointment. Simply leave blank anything you do not know or would rather say in person.',
  },
  abschnitte: [
    {
      titel: { de: '1. Ihr Ziel', en: '1. Your goal' },
      felder: [
        { art: 'zeilen', label: { de: 'Was möchten Sie erreichen?', en: 'What would you like to achieve?' }, zeilen: 2 },
        {
          art: 'zeilen',
          label: {
            de: 'Woran würden Sie in drei Monaten merken, dass es sich gelohnt hat?',
            en: 'How would you notice in three months that it was worth it?',
          },
          zeilen: 1,
        },
      ],
    },
    {
      titel: { de: '2. Ihr Gewicht bisher', en: '2. Your weight so far' },
      felder: [
        {
          art: 'kurz',
          felder: [
            { label: { de: 'Größe', en: 'Height' }, einheit: { de: 'cm', en: 'cm' } },
            { label: { de: 'Gewicht heute', en: 'Weight today' }, einheit: { de: 'kg', en: 'kg' } },
            { label: { de: 'Gewicht vor einem Jahr', en: 'Weight a year ago' }, einheit: { de: 'kg', en: 'kg' } },
            { label: { de: 'Höchstes Gewicht als Erwachsene/r', en: 'Highest adult weight' }, einheit: { de: 'kg', en: 'kg' } },
          ],
        },
        { art: 'zeile', label: { de: 'Seit wann beschäftigt Sie Ihr Gewicht?', en: 'Since when has your weight been on your mind?' } },
        {
          art: 'auswahl',
          label: { de: 'Was haben Sie schon versucht?', en: 'What have you already tried?' },
          optionen: {
            de: [
              'Kalorien zählen, auch mit App',
              'weniger Kohlenhydrate oder weniger Fett',
              'Intervallfasten',
              'Kurs oder Programm',
              'Mahlzeitenersatz, zum Beispiel Shakes',
              'mehr Bewegung oder Sport',
            ],
            en: [
              'Counting calories, also with an app',
              'Fewer carbohydrates or less fat',
              'Intermittent fasting',
              'Course or programme',
              'Meal replacement, for example shakes',
              'More exercise or sport',
            ],
          },
          frei: { de: 'Anderes:', en: 'Other:' },
        },
        { art: 'zeilen', label: { de: 'Was hat geholfen, was nicht?', en: 'What helped, what did not?' }, zeilen: 2 },
      ],
    },
    {
      titel: { de: '3. Essen und Trinken im Alltag', en: '3. Everyday eating and drinking' },
      felder: [
        {
          art: 'kurz',
          felder: [
            { label: { de: 'Mahlzeiten am Tag', en: 'Meals per day' } },
            { label: { de: 'davon warm', en: 'of which hot meals' } },
            { label: { de: 'Essen außer Haus oder geliefert, pro Woche', en: 'Eating out or delivered, per week' } },
          ],
        },
        {
          art: 'auswahl',
          label: { de: 'Was trifft auf Sie zu?', en: 'What applies to you?' },
          optionen: {
            de: [
              'Ich frühstücke meistens.',
              'Ich esse oft zwischendurch.',
              'Ich esse spät abends oder nachts.',
              'Ich esse schnell oder nebenbei.',
              'Ich esse bei Stress, Ärger oder Langeweile.',
              'Ich habe oft Heißhunger.',
              'Ich koche meistens selbst.',
              'Jemand anderes kauft ein und kocht.',
            ],
            en: [
              'I usually have breakfast.',
              'I often snack between meals.',
              'I eat late in the evening or at night.',
              'I eat quickly or while doing something else.',
              'I eat when stressed, upset or bored.',
              'I often have cravings.',
              'I mostly cook myself.',
              'Someone else shops and cooks.',
            ],
          },
        },
        {
          art: 'auswahl',
          label: { de: 'Was trinken Sie an einem normalen Tag?', en: 'What do you drink on a normal day?' },
          optionen: {
            de: ['Wasser oder ungesüßten Tee', 'Kaffee', 'Limonade, Cola, Eistee oder Energydrinks', 'Saft oder Schorle', 'Milchgetränke'],
            en: ['Water or unsweetened tea', 'Coffee', 'Soft drinks, cola, iced tea or energy drinks', 'Juice or juice with water', 'Milk drinks'],
          },
          frei: { de: 'Alkohol, wie oft in der Woche und was:', en: 'Alcohol, how often per week and what:' },
        },
      ],
    },
    {
      titel: { de: '4. Bewegung', en: '4. Physical activity' },
      felder: [
        {
          art: 'auswahl',
          label: { de: 'Ihre Arbeit oder Ihr Alltag ist überwiegend', en: 'Your work or daily life is mostly' },
          optionen: {
            de: ['sitzend', 'stehend oder gehend', 'körperlich anstrengend', 'in Schichtarbeit'],
            en: ['sitting', 'standing or walking', 'physically demanding', 'shift work'],
          },
        },
        {
          art: 'zeile',
          label: { de: 'Sport oder Bewegung in der Freizeit (was, wie oft, wie lange):', en: 'Sport or activity in your free time (what, how often, how long):' },
        },
        {
          art: 'zeile',
          label: { de: 'Was hält Sie von mehr Bewegung ab (zum Beispiel Schmerzen, Luftnot, Zeit)?', en: 'What keeps you from being more active (for example pain, shortness of breath, time)?' },
        },
      ],
    },
    {
      titel: { de: '5. Schlaf und Belastung', en: '5. Sleep and stress' },
      felder: [
        { art: 'kurz', felder: [{ label: { de: 'Schlaf pro Nacht', en: 'Sleep per night' }, einheit: { de: 'Stunden', en: 'hours' } }] },
        {
          art: 'auswahl',
          label: { de: 'Was trifft auf Sie zu?', en: 'What applies to you?' },
          optionen: {
            de: [
              'Ich schlafe schlecht ein oder durch.',
              'Ich schnarche stark oder habe Atemaussetzer.',
              'Ich bin tagsüber oft sehr müde.',
              'Ich stehe zurzeit unter großer Belastung.',
            ],
            en: [
              'I have trouble falling or staying asleep.',
              'I snore heavily or have pauses in breathing.',
              'I am often very tired during the day.',
              'I am currently under a lot of strain.',
            ],
          },
        },
      ],
    },
    {
      titel: { de: '6. Ihre Gesundheit', en: '6. Your health' },
      felder: [
        {
          art: 'auswahl',
          label: { de: 'Ist bei Ihnen bekannt?', en: 'Have you been diagnosed with any of these?' },
          optionen: {
            de: [
              'Bluthochdruck',
              'Diabetes oder eine Vorstufe',
              'erhöhte Blutfette',
              'Schilddrüsenerkrankung',
              'Fettleber',
              'Gicht',
              'Schlafapnoe',
              'Gelenk- oder Rückenbeschwerden',
              'Herz- oder Gefäßerkrankung',
              'Depression oder Angsterkrankung',
              'Essstörung, früher oder heute',
            ],
            en: [
              'High blood pressure',
              'Diabetes or prediabetes',
              'Raised blood lipids',
              'Thyroid condition',
              'Fatty liver',
              'Gout',
              'Sleep apnoea',
              'Joint or back problems',
              'Heart or vascular disease',
              'Depression or anxiety disorder',
              'Eating disorder, past or present',
            ],
          },
          frei: { de: 'Anderes, auch Operationen:', en: 'Other, including operations:' },
        },
        {
          art: 'auswahl',
          label: { de: 'In Ihrer Familie (Eltern, Geschwister)', en: 'In your family (parents, siblings)' },
          optionen: {
            de: ['Diabetes', 'Herzinfarkt oder Schlaganfall vor dem 60. Lebensjahr', 'starkes Übergewicht'],
            en: ['Diabetes', 'Heart attack or stroke before the age of 60', 'Severe overweight'],
          },
        },
        {
          art: 'zeilen',
          label: {
            de: 'Medikamente und Nahrungsergänzung, die Sie regelmäßig nehmen (Name und Dosis):',
            en: 'Medication and supplements you take regularly (name and dose):',
          },
          zeilen: 3,
        },
        {
          art: 'auswahl',
          label: { de: 'Rauchen Sie?', en: 'Do you smoke?' },
          optionen: { de: ['nein', 'ja', 'früher'], en: ['no', 'yes', 'in the past'] },
        },
        {
          art: 'auswahl',
          label: { de: 'Für Frauen', en: 'For women' },
          optionen: {
            de: ['Zyklus regelmäßig', 'Zyklus unregelmäßig', 'in den Wechseljahren', 'schwanger oder Kinderwunsch', 'Stillzeit'],
            en: ['Regular cycle', 'Irregular cycle', 'In menopause', 'Pregnant or planning a pregnancy', 'Breastfeeding'],
          },
        },
      ],
    },
    {
      titel: { de: '7. Was sollen wir noch wissen?', en: '7. What else should we know?' },
      felder: [{ art: 'zeilen', label: { de: '', en: '' }, zeilen: 3 }],
    },
  ] satisfies BogenAbschnitt[],
  mitbringen: {
    de: 'Bitte mitbringen: diesen Bogen, Ihr Ernährungsprotokoll, eine Liste Ihrer Medikamente und frühere Blutwerte, wenn Sie welche haben.',
    en: 'Please bring: this sheet, your food diary, a list of your medication and earlier blood results if you have any.',
  },
};

// --- 2. Ernährungsprotokoll ------------------------------------------------------------------------

export const protokoll = {
  titel: { de: 'Ernährungsprotokoll über drei Tage', en: 'Three-day food diary' },
  /** Tipps: stehen auf dem ersten Blatt über der Tabelle. */
  tipps: {
    de: [
      'Schreiben Sie drei Tage auf: zwei Arbeitstage und einen freien Tag.',
      'Notieren Sie alles gleich nach dem Essen oder Trinken, auch Kleinigkeiten, Getränke und Süßes.',
      'Essen Sie wie immer. Es geht um Ihren Alltag, so wie er ist.',
      'Mengen in Alltagsmaßen: Scheibe, Esslöffel, Tasse, Handvoll, Teller.',
    ],
    en: [
      'Write down three days: two working days and one day off.',
      'Note everything right after eating or drinking, including small things, drinks and sweets.',
      'Eat as you always do. This is about your everyday life as it is.',
      'Amounts in everyday measures: slice, tablespoon, cup, handful, plate.',
    ],
  },
  tag: { de: 'Tag', en: 'Day' },
  tagArt: { de: ['Arbeitstag', 'freier Tag'], en: ['Working day', 'Day off'] },
  spalten: {
    de: ['Uhrzeit', 'Was habe ich gegessen und getrunken?', 'Menge', 'Wo, mit wem, wie hungrig?'],
    en: ['Time', 'What did I eat and drink?', 'Amount', 'Where, with whom, how hungry?'],
  },
  /** Leere Zeilen je Tag: auf dem ersten Blatt weniger, weil dort die Tipps stehen. */
  zeilenErsterTag: 11,
  zeilen: 15,
  fuss: [
    { de: 'Bewegung heute (was, wie lange):', en: 'Activity today (what, how long):' },
    { de: 'Schlaf in der letzten Nacht (Stunden):', en: 'Sleep last night (hours):' },
    { de: 'War heute etwas anders als sonst?', en: 'Was anything different from usual today?' },
  ],
};

// --- 3. Wochenbogen --------------------------------------------------------------------------------

export const wochenbogen = {
  titel: { de: 'Wochenbogen für die Zeit zwischen den Terminen', en: 'Weekly sheet for the time between appointments' },
  hinweis: {
    de: 'Tragen Sie einmal pro Woche ein, am besten immer am selben Wochentag morgens. Bringen Sie den Bogen zum nächsten Verlaufstermin mit.',
    en: 'Fill this in once a week, ideally on the same weekday in the morning. Bring the sheet to your next follow-up appointment.',
  },
  woche: { de: 'Woche', en: 'Week' },
  wochen: 4,
  spalten: {
    de: ['Datum', 'Gewicht (kg)', 'Taille (cm)', 'Tage mit mindestens 30 Minuten Bewegung', 'Wie lief es mit Ihrem Plan?'],
    en: ['Date', 'Weight (kg)', 'Waist (cm)', 'Days with at least 30 minutes of activity', 'How did it go with your plan?'],
  },
  messen: {
    de: 'So messen Sie: Gewicht morgens nach dem Aufstehen, ohne Kleidung. Taille im Stehen, in der Mitte zwischen der untersten Rippe und dem Beckenknochen, nach dem Ausatmen.',
    en: 'How to measure: weight in the morning after getting up, without clothes. Waist while standing, midway between the lowest rib and the hip bone, after breathing out.',
  },
  fragen: [
    { de: 'Das hat gut geklappt:', en: 'This went well:' },
    { de: 'Das war schwierig:', en: 'This was difficult:' },
    { de: 'Meine Fragen für den nächsten Termin:', en: 'My questions for the next appointment:' },
  ],
  zeilenJeFrage: 3,
};
