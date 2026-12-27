/**
 * Seite „Beispielkosten Prävention" (/praevention/kosten). Ersetzt die festen
 * Beträge auf Karten und Buchungsseite (Nickis Vorgabe vom 04.11.2026: kein
 * Lockpreis, „Kosten je nachdem, was benötigt wird"). Alle Beträge kommen aus
 * `preise.ts`; Regeln nach team-2026-11-04/kosten-goae.md 4.2: kein „ab",
 * kein „nur", kein Kurztermin-Betrag als Aufmacher, nie „inklusive Labor".
 * Stufe-2-Angebote (Schlaf, Muskel) erscheinen erst, wenn sie online gehen.
 */
import type { Localized } from '../types';
import { haarPreis, honorar, laborCa, termin, weg, zweiTermine, zweiTermineWeg, euroDe, euroEn, caDe, caEn, prpPreis, zzglLaborDe, zzglLaborEn, laborCaAus, laborwert, erstgespraechPraevention, sprechstundePreis, blutCheckup } from './preise';
import { CHECKUP_ART } from '../../config/nav';
import { blutCheckupBetrag, blutCheckupName, blutCheckupWerteImSatz } from './angebote/blut-check-up';
import { SPRECHSTUNDE_ART, sprechstundeSichtbar, sprechstundeName, geraeteSatz } from './sprechstunde';
import { laborprofileSichtbar } from '../labor/schalter';
import { erstgespraechSichtbar } from './erstgespraech';


export interface BeispielPosten {
  label: Localized;
  betrag: number;
  /** Anzeige statt des genauen Betrags, zum Beispiel „ca. 75 €“ beim festen Paket Blut-Check-up. */
  text?: Localized;
}

export interface Beispielrechnung {
  /** Slug des Angebots (Link auf die Angebotsseite). */
  slug: string;
  title: Localized;
  posten: BeispielPosten[];
  /** Ärztliches Honorar aller Posten zusammen. */
  praxis: number;
  /** Eigene Summenzeile (Beschriftung und Anzeige), wenn die Summe mehr als das ärztliche Honorar enthält. */
  summe?: { label: Localized; text: Localized };
  labor: Localized;
  typisch: Localized;
  hinweis?: Localized;
}

/** Ganze Euro, abgerundet wie `caDe` (Nicki 05.12.2026: höchstens 1 € unter dem Betrag). */
const ganz = (b: number) => Math.floor(b);

const dreischritt: BeispielPosten[] = [
  { label: { de: 'Kurztermin: welche Werte sinnvoll sind', en: 'Short appointment: which tests make sense' }, betrag: termin.kurz },
  { label: { de: 'Blutabnahme am Morgen', en: 'Blood sample in the morning' }, betrag: termin.blutabnahme },
  {
    label: { de: 'Befundtermin: Untersuchung, Beratung, schriftlicher Plan', en: 'Results appointment: examination, advice, written plan' },
    betrag: termin.befundCheck,
  },
];

export const beispielrechnungen: Beispielrechnung[] = [
  // Blut-Check-up (27.12.2026): festes Paket, Beträge gerundet wie die Buchungskarte; die Laborwerte des Pakets sind enthalten.
  {
    slug: 'blut-check-up',
    title: blutCheckupName,
    posten: [
      {
        label: { de: 'Blutabnahme am Morgen, alle Laborwerte des Pakets und schriftlicher Befundbericht', en: 'Blood sample in the morning, all lab values of the panel and written report' },
        betrag: blutCheckup.bericht,
        text: blutCheckupBetrag.bericht,
      },
      {
        label: { de: 'Auf Wunsch: Befundbesprechung, etwa 15 Minuten, in der Praxis oder am Telefon', en: 'If you wish: results discussion, about 15 minutes, at the practice or by phone' },
        betrag: blutCheckup.besprechung,
        text: { de: caDe(blutCheckup.besprechung), en: caEn(blutCheckup.besprechung) },
      },
    ],
    praxis: blutCheckup.mitBesprechung,
    summe: { label: { de: 'Mit Befundbesprechung zusammen', en: 'Together with results discussion' }, text: blutCheckupBetrag.mitBesprechung },
    labor: {
      de: `im Betrag enthalten: ${blutCheckupWerteImSatz.de}. Zusätze, die Sie dazuwählen, berechnet das Labor mit eigener Rechnung: ${blutCheckupBetrag.zusaetze.de}.`,
      en: `included in the amount: ${blutCheckupWerteImSatz.en}. Add-ons you choose are billed by the laboratory with its own invoice: ${blutCheckupBetrag.zusaetze.en}.`,
    },
    typisch: {
      de: `${blutCheckupBetrag.bericht.de} inklusive Laborwerte, mit Befundbesprechung ${blutCheckupBetrag.mitBesprechung.de}`,
      en: `${blutCheckupBetrag.bericht.en} including lab values, with a results discussion ${blutCheckupBetrag.mitBesprechung.en}`,
    },
    hinweis: {
      de: 'Ein festes Paket ohne Gespräch vorab: Sie buchen online und kommen direkt zur Blutabnahme.',
      en: 'A fixed panel without a conversation beforehand: you book online and come straight to the blood sample.',
    },
  },
  {
    slug: 'gesundheitscheck',
    title: { de: 'Gesundheitscheck', en: 'Health check-up' },
    posten: [
      { label: { de: 'Termin 1: Gesundheitsuntersuchung mit Gespräch, Untersuchung, Messungen und Blutabnahme', en: 'Appointment 1: health examination with consultation, examination, measurements and blood sample' }, betrag: zweiTermine.checkErst },
      {
        label: { de: 'Termin 2: Besprechung aller Werte, mit schriftlichem Befundbericht', en: 'Appointment 2: discussion of all results, with written report' },
        betrag: zweiTermine.checkBefund,
      },
    ],
    praxis: zweiTermineWeg.check,
    labor: {
      de: 'kommt zum Honorar dazu: Blutbild, Blutfette, Langzeitzucker, Nierenwert, Harnsäure und ein Leberwert, beim ersten Check auf Wunsch einmalig Lp(a); die Werte legen wir im Termin gemeinsam fest und nennen Ihnen den Betrag vorher',
      en: 'added to the medical fee: blood count, blood lipids, long-term blood sugar, kidney value, uric acid and a liver value, at the first check-up a one-off Lp(a) test if you wish; we decide together at the appointment which values, and tell you the amount beforehand',
    },
    typisch: {
      de: `ca. ${ganz(zweiTermineWeg.check)} € für beide Termine, ${zzglLaborDe(laborCa.check)}`,
      en: `approx. €${ganz(zweiTermineWeg.check)} for both appointments, ${zzglLaborEn(laborCa.check)}`,
    },
    hinweis: {
      de: `Gesundheitscheck mit Ruhe-EKG und großem Labor: Im ersten Termin kommt das Ruhe-EKG dazu (${euroDe(zweiTermine.ekg)}), der zweite Termin ist eine ausführliche Besprechung (${euroDe(zweiTermine.checkBefundEingehend)}). Zusammen ca. ${ganz(zweiTermineWeg.checkMitEkg)} € für beide Termine, ${zzglLaborDe(laborCa.checkMitEkg)}; das große Labor bestimmt zusätzlich Blutzucker, weitere Leberwerte, Kalium und Calcium.`,
      en: `Health check-up with resting ECG and extended lab panel: the first appointment includes the resting ECG (${euroEn(zweiTermine.ekg)}), the second is a detailed discussion (${euroEn(zweiTermine.checkBefundEingehend)}). Together approx. €${ganz(zweiTermineWeg.checkMitEkg)} for both appointments, ${zzglLaborEn(laborCa.checkMitEkg)}; the extended panel adds blood sugar, further liver values, potassium and calcium.`,
    },
  },
  {
    slug: 'laborwerte-check',
    title: { de: 'Blutabnahme & Blutwerte (Laborwerte-Check)', en: 'Blood tests (lab value check)' },
    posten: [
      { label: { de: 'Kurzes Telefonat: welche Werte (wir rufen Sie an)', en: 'Short phone call: which values (we call you)' }, betrag: zweiTermine.werteTelefonat },
      { label: { de: 'Blutabnahme, über Ihren persönlichen Link gebucht', en: 'Blood sample, booked via your personal link' }, betrag: termin.blutabnahme },
      { label: { de: 'Befundtermin: eingehende Besprechung mit schriftlichem Befundbericht', en: 'Results appointment: detailed discussion with written report' }, betrag: zweiTermine.befund },
    ],
    praxis: zweiTermineWeg.werte,
    labor: {
      de: `kommt zum Honorar dazu, je nach Wert, z. B. großes Blutbild, Vitamin D oder Eisenspeicher${laborprofileSichtbar ? '; Richtwerte je Thema unten unter „Laborkosten“' : ''}`,
      en: `added to the medical fee depending on the value, e.g. full blood count, vitamin D or iron stores${laborprofileSichtbar ? '; guide values by topic below under “Lab costs”' : ''}`,
    },
    typisch: {
      de: `ca. ${ganz(zweiTermineWeg.werte)} € für alle Termine, ${zzglLaborDe()}`,
      en: `approx. €${ganz(zweiTermineWeg.werte)} for all appointments, ${zzglLaborEn()}`,
    },
    // Für alle, die noch nicht wissen, welche Werte sie möchten: mit Schalter PUBLIC_SPRECHSTUNDE die
    // Privatärztliche Sprechstunde (löst das Erstgespräch ab), sonst das Erstgespräch (PUBLIC_ERSTGESPRAECH).
    ...(sprechstundeSichtbar
      ? {
          hinweis: {
            de: `Laborwerte-Check mit Beratung: Wenn Sie noch nicht wissen, welche Werte Sie möchten, suchen wir sie in einem ausführlichen Telefonat mit Ihnen aus (${euroDe(zweiTermine.werteTelefonatBeratung)} statt ${euroDe(zweiTermine.werteTelefonat)}); zusammen ${caDe(zweiTermineWeg.werteMitBeratung)} für alle Termine, ${zzglLaborDe()}. Oder Sie beginnen mit der Privatärztlichen Sprechstunde: 15 Minuten, nur Gespräch, ${caDe(sprechstundePreis.gespraech)}.`,
            en: `Lab value check with advice: if you do not know yet which values you want, we choose them with you in a detailed phone call (${euroEn(zweiTermine.werteTelefonatBeratung)} instead of ${euroEn(zweiTermine.werteTelefonat)}); together ${caEn(zweiTermineWeg.werteMitBeratung)} for all appointments, ${zzglLaborEn()}. Or you start with the private medical consultation: 15 minutes, conversation only, ${caEn(sprechstundePreis.gespraech)}.`,
          },
        }
      : erstgespraechSichtbar
        ? {
            hinweis: {
              de: `Wenn Sie noch nicht wissen, welche Werte Sie möchten, können Sie mit dem Erstgespräch beginnen: 15 Minuten, nur Gespräch, ${caDe(erstgespraechPraevention)}.`,
              en: `If you do not know yet which values you want, you can start with the first conversation: 15 minutes, conversation only, ${caEn(erstgespraechPraevention)}.`,
            },
          }
        : {}),
  },
  {
    slug: 'gewicht-und-stoffwechsel',
    title: { de: 'Ernährung, Gewicht und Stoffwechsel, Start', en: 'Nutrition, weight and metabolism, start' },
    posten: [
      { label: { de: 'Ersttermin: Gespräch, Messung, Untersuchung, Blutabnahme', en: 'First appointment: consultation, measurements, examination, blood sample' }, betrag: zweiTermine.gewichtErst },
      { label: { de: 'Befund und Plan: eingehende Besprechung, schriftlicher Befundbericht und persönlicher Ernährungsplan', en: 'Results and plan: detailed discussion, written report and personal nutrition plan' }, betrag: zweiTermine.gewichtBefund },
    ],
    praxis: zweiTermineWeg.gewicht,
    labor: {
      de: 'kommt zum Honorar dazu: Blutfette, Langzeitzucker, Nieren- und Leberwerte, kleines Blutbild, ab einem BMI von 30 mit Schilddrüsenwert',
      en: 'added to the medical fee: blood lipids, long-term blood sugar, kidney and liver values, basic blood count, from a BMI of 30 with thyroid test',
    },
    typisch: {
      de: `ca. ${ganz(zweiTermineWeg.gewicht)} € für den Start, ${zzglLaborDe(laborCa.gewicht)}`,
      en: `approx. €${ganz(zweiTermineWeg.gewicht)} for the start, ${zzglLaborEn(laborCa.gewicht)}`,
    },
    hinweis: {
      de: `Weitere Termine zur Begleitung vereinbaren wir nur, wenn Sie das möchten; jeder wird einzeln abgerechnet. Ein Verlaufstermin kostet ${caDe(honorar.verlauf)}, mit Blutabnahme und Besprechung der neuen Werte ${caDe(weg.verlaufMitBefund)}, ${zzglLaborDe()}.`,
      en: `Further follow-up appointments only if you wish; each is billed individually. A follow-up costs ${caEn(honorar.verlauf)}, with a blood sample and discussion of the new values ${caEn(weg.verlaufMitBefund)}, ${zzglLaborEn()}.`,
    },
  },
  {
    slug: 'haare',
    title: { de: 'Haarsprechstunde', en: 'Hair consultation' },
    posten: [
      { label: { de: 'Haarsprechstunde: Gespräch, Untersuchung, Mikroskopie, Fotos, Blutabnahme', en: 'Hair consultation: consultation, examination, microscopy, photos, blood sample' }, betrag: haarPreis.sprechstunde },
      { label: { de: 'Befund und schriftlicher Behandlungsplan', en: 'Results and written treatment plan' }, betrag: haarPreis.befund },
    ],
    praxis: zweiTermineWeg.haare,
    labor: {
      de: 'kommt zum Honorar dazu: Ferritin, kleines Blutbild und TSH',
      en: 'added to the medical fee: ferritin, basic blood count and TSH',
    },
    typisch: {
      de: `ca. ${ganz(zweiTermineWeg.haare)} € für beide Termine, ${zzglLaborDe(laborCa.haare)}`,
      en: `approx. €${ganz(zweiTermineWeg.haare)} for both appointments, ${zzglLaborEn(laborCa.haare)}`,
    },
    hinweis: {
      de: `Ein späterer Verlaufstermin mit Auflichtmikroskop und Fotovergleich kostet ${caDe(haarPreis.verlauf)}. PRP kostet ${caDe(prpPreis.sitzung)} je Sitzung, die Röhrchen eingeschlossen. Abrechnung nach GOÄ mit schriftlicher Honorarvereinbarung, die Sie vor der Behandlung erhalten.`,
      en: `A later follow-up with microscopy and photo comparison costs ${caEn(haarPreis.verlauf)}. PRP costs ${caEn(prpPreis.sitzung)} per session, including the tubes. Billed under the GOÄ with a written fee agreement, which you receive before the treatment.`,
    },
  },
  // Privatärztliche Sprechstunde (Schalter PUBLIC_SPRECHSTUNDE; erscheint nur, wenn das Angebot Stufe 1 ist).
  // Text nach Formulierung B der Vorlage vom 07.12.2026 (sachlich, für die Kostenseite).
  {
    slug: 'sprechstunde',
    title: sprechstundeName,
    posten: [
      { label: { de: 'Gespräch zu Ihrer Gesundheitsfrage, etwa 15 Minuten, in der Praxis oder am Telefon', en: 'Conversation about your health question, about 15 minutes, at the practice or by phone' }, betrag: sprechstundePreis.gespraech },
      { label: { de: 'Körperliche Untersuchung, wenn nötig (vorher angesagt)', en: 'Physical examination, if needed (announced beforehand)' }, betrag: sprechstundePreis.mitUntersuchung - sprechstundePreis.gespraech },
    ],
    praxis: sprechstundePreis.mitUntersuchung,
    labor: {
      de: 'keine; sind Blutwerte sinnvoll, bestimmen wir sie im Laborwerte-Check',
      en: 'none; if blood values make sense, we measure them in the blood test check',
    },
    typisch: {
      de: `Gespräch in der Praxis oder am Telefon ${caDe(sprechstundePreis.gespraech)}, mit körperlicher Untersuchung in der Praxis ${caDe(sprechstundePreis.mitUntersuchung)}`,
      en: `Conversation at the practice or by phone ${caEn(sprechstundePreis.gespraech)}, with physical examination at the practice ${caEn(sprechstundePreis.mitUntersuchung)}`,
    },
    hinweis: {
      de: `Für Ihre Fragen zur Gesundheit, für Privatversicherte und Selbstzahler, abgerechnet nach der GOÄ zum Regelsatz. ${geraeteSatz.de}`,
      en: `For your questions about your health, for privately insured and self-paying patients, billed under the GOÄ at the standard rate. ${geraeteSatz.en}`,
    },
  },
  {
    slug: 'maenner-check-up',
    title: { de: 'Check-up Männer 40+', en: 'Men’s check-up 40+' },
    posten: dreischritt,
    praxis: weg.check,
    labor: {
      de: 'kommt zum Honorar dazu, mit einmaliger Lp(a)-Bestimmung; weitere Werte nur nach gemeinsamer Beratung',
      en: 'added to the medical fee, including a one-off Lp(a) test; further tests only after joint advice',
    },
    typisch: {
      de: `ca. ${ganz(weg.check)} € für alle drei Termine, zzgl. Laborkosten`,
      en: `approx. €${ganz(weg.check)} for all three appointments, plus lab costs`,
    },
    hinweis: {
      de: `Braucht ein Wert eine zweite Blutabnahme, kostet sie ${euroDe(termin.blutabnahme)}.`,
      en: `If a test needs a second blood sample, it costs ${euroEn(termin.blutabnahme)}.`,
    },
  },
  {
    slug: 'check-up-60-plus',
    title: { de: 'Check-up 60+', en: 'Check-up 60+' },
    posten: dreischritt,
    praxis: weg.check,
    labor: {
      de: 'kommt zum Honorar dazu: Basislabor, auf Wunsch mit einmaliger Lp(a)-Bestimmung; weitere Werte nur bei Anlass',
      en: 'added to the medical fee: basic panel, with a one-off Lp(a) test if you wish; further tests only if there is a reason',
    },
    typisch: {
      de: `ca. ${ganz(weg.check)} € für alle drei Termine, zzgl. Laborkosten, ohne Impfungen`,
      en: `approx. €${ganz(weg.check)} for all three appointments, plus lab costs, without vaccinations`,
    },
    hinweis: {
      de: `Impfung im Befundtermin ${euroDe(honorar.impfung)}, jede weitere ${euroDe(honorar.weitereImpfung)}, zuzüglich Impfstoff.`,
      en: `Vaccination in the results appointment ${euroEn(honorar.impfung)}, each further one ${euroEn(honorar.weitereImpfung)}, plus vaccine.`,
    },
  },
  {
    slug: 'wechseljahre',
    title: { de: 'Sprechstunde Wechseljahre, erstes Jahr', en: 'Menopause consultation, first year' },
    posten: [
      { label: { de: 'Erstgespräch mit Untersuchung', en: 'First consultation with examination' }, betrag: honorar.erstgespraech },
      { label: { de: 'Plantermin mit schriftlichem Plan', en: 'Plan appointment with written plan' }, betrag: honorar.planTermin },
      { label: { de: 'Verlaufstermin nach 8–12 Wochen', en: 'Follow-up after 8–12 weeks' }, betrag: honorar.verlauf },
      { label: { de: 'Verlaufstermin nach 6 Monaten', en: 'Follow-up after 6 months' }, betrag: honorar.verlauf },
    ],
    praxis: weg.wechseljahreJahr,
    labor: {
      de: `meist keins; wenn für Ihre Frage nötig, kommen Laborkosten und ${euroDe(termin.blutabnahme)} für die Blutabnahme dazu`,
      en: `usually none; if needed for your question, lab costs and ${euroEn(termin.blutabnahme)} for the blood sample are added`,
    },
    typisch: {
      de: `ca. ${ganz(weg.wechseljahreJahr)} € im ersten Jahr, bei Bedarf zzgl. Blutabnahme und Laborkosten`,
      en: `approx. €${ganz(weg.wechseljahreJahr)} in the first year, plus blood sample and lab costs if needed`,
    },
  },
  {
    slug: 'blutwerte-besprechen',
    title: { de: 'Blutwerte besprechen', en: 'Discuss your blood results' },
    posten: [{ label: { de: 'Gespräch mit schriftlichem Werte-Bogen', en: 'Consultation with written results sheet' }, betrag: honorar.planTermin }],
    praxis: honorar.planTermin,
    labor: {
      de: 'meist keins; Sie bringen Ihre Werte mit',
      en: 'usually none; you bring your results with you',
    },
    typisch: {
      de: `ca. ${ganz(honorar.planTermin)} €, mit befundbezogener Untersuchung ca. ${ganz(honorar.bilanz)} €`,
      en: `approx. €${ganz(honorar.planTermin)}, with a related examination approx. €${ganz(honorar.bilanz)}`,
    },
    hinweis: {
      de: `Befundbezogene Untersuchung heißt zum Beispiel Blutdruck messen nach einem Hinweis Ihrer Uhr; dann ${euroDe(honorar.bilanz)} statt ${euroDe(honorar.planTermin)}.`,
      en: `A related examination means, for example, measuring blood pressure after an alert from your watch; then ${euroEn(honorar.bilanz)} instead of ${euroEn(honorar.planTermin)}.`,
    },
  },
];

export const beispielkostenSeite = {
  meta: {
    title: { de: 'Was kostet Prävention bei Polaris? Beispielkosten nach GOÄ', en: 'What does preventive care cost at Polaris? Example fees under the GOÄ' },
    description: {
      de: 'Kosten je nachdem, was Sie brauchen: Beispielrechnungen nach GOÄ für Blut-Check-up, Gesundheitscheck, Laborwerte-Check, Gewicht und Haarsprechstunde.',
      en: 'Costs depend on what you need: example bills under the GOÄ for the blood check-up, health check-up, lab value check, weight and hair consultation.',
    },
    eyebrow: { de: 'Prävention', en: 'Prevention' },
    lead: {
      de: 'Was es kostet, hängt davon ab, was Sie brauchen. Damit Sie planen können, zeigen wir hier typische Beispiele. Der Blut-Check-up ist ein festes Paket: Seinen Betrag sehen Sie schon bei der Buchung.',
      en: 'What it costs depends on what you need. So that you can plan, we show typical examples here. The blood check-up is a fixed panel: you see its amount when you book.',
    },
  },
  warumTitle: { de: 'Warum es keinen Festpreis gibt', en: 'Why there is no fixed price' },
  warum: {
    de: [
      'Ärztliche Leistungen rechnen wir nach der Gebührenordnung für Ärzte (GOÄ) ab, und zwar je Termin und nur für das, was stattfindet. Pauschalpreise erlaubt die GOÄ nicht.',
      'Die meisten Angebote haben zwei Termine. Im Ersttermin legen wir gemeinsam fest, welche Werte bei Ihnen etwas aussagen, und nehmen Blut ab. Im zweiten Termin besprechen wir die Ergebnisse. Die voraussichtlichen Kosten erhalten Sie vorher schriftlich.',
      'Der Laborwerte-Check beginnt mit einem kurzen Telefonat; die Blutabnahme und die Befundbesprechung buchen Sie danach über Ihren persönlichen Link. Der Blut-Check-up ist ein festes Paket mit immer denselben Werten. Deshalb können wir seinen Betrag schon bei der Buchung nennen; abgerechnet wird auch er nach der GOÄ.',
      'Sie erhalten für jeden Termin eine eigene Rechnung, die Sie bei Ihrer Versicherung einreichen können.',
    ],
    en: [
      'We bill medical services under the German fee schedule for doctors (GOÄ), per appointment and only for what takes place. The GOÄ does not allow flat-rate prices.',
      'Most services have two appointments. In the first we decide together which tests tell us something in your case and take a blood sample. In the second we discuss the results. You receive the expected costs in writing beforehand.',
      'The lab value check starts with a short phone call; you then book the blood sample and the results discussion via your personal link. The blood check-up is a fixed panel with the same values every time. That is why we can state its amount when you book; it, too, is billed under the GOÄ.',
      'You receive a separate invoice for each appointment, which you can submit to your insurer.',
    ],
  },
  beispieleTitle: { de: 'Beispiele', en: 'Examples' },
  laborTitle: { de: 'Laborkosten', en: 'Lab costs' },
  laborText: {
    de: [
      'Die Blutwerte bestimmt ein ärztliches Labor. Die Laborkosten kommen zum ärztlichen Honorar dazu. Sie richten sich nach der Gebührenordnung für Ärzte (GOÄ) und danach, welche Werte wir gemeinsam auswählen; die voraussichtlichen Kosten erhalten Sie vor der Blutabnahme schriftlich. Beim Blut-Check-up sind die Laborwerte des Pakets schon im Betrag enthalten.',
      'Einfache Werte wie Blutfette, Blutzucker-Langzeitwert, Nierenwert oder kleines Blutbild rechnen wir über unsere Laborgemeinschaft auf unserer Rechnung ab. Für die übrigen Werte stellt Ihnen das Labor seine Rechnung selbst. Wir bestimmen gezielt die Werte, die für Ihre Frage etwas aussagen.',
    ],
    en: [
      'Blood tests are carried out by a medical laboratory. Lab costs are added to the medical fee. They follow the German fee schedule for doctors (GOÄ) and depend on which tests we choose together; you receive the expected costs in writing before the blood sample. With the blood check-up the lab values of the panel are already included in the amount.',
      'Simple values such as blood lipids, long-term blood sugar, kidney value or basic blood count appear on our invoice via our laboratory association. For the other values the laboratory sends you its own invoice. We measure precisely the values that tell us something about your question.',
    ],
  },
  erstattungTitle: { de: 'Was die Versicherung erstattet', en: 'What your insurance reimburses' },
  erstattung: {
    de: [
      'Private Krankenversicherung und Beihilfe erstatten je nach Tarif. Vorsorge außerhalb der gesetzlichen Programme übernehmen viele Tarife nur teilweise. Leistungen, die Sie ohne medizinischen Anlass wünschen, kennzeichnen wir auf der Rechnung; sie werden meist nicht erstattet.',
      'Gesetzlich Versicherte zahlen bei uns selbst. Die Gesundheitsuntersuchung der Krankenkasse und die von der STIKO empfohlenen Impfungen erhalten Sie in Ihrer Hausarztpraxis in der Regel ohne Zuzahlung.',
    ],
    en: [
      'Private health insurance and Beihilfe reimburse depending on the tariff. Many tariffs only partly cover prevention outside the statutory programmes. We mark services you request without a medical reason on the invoice; they are usually not reimbursed.',
      'People with statutory insurance pay themselves. The health check offered by statutory insurers and STIKO-recommended vaccinations are usually available from your GP without co-payment.',
    ],
  },
  fussnote: {
    de: 'Beispiele zum Regelsatz der GOÄ, Stand Dezember 2026, ausgenommen PRP (schriftliche Honorarvereinbarung). Berechnet wird nur, was stattfindet; weniger Termine oder Werte kosten weniger. Für Termine am Samstag sieht die GOÄ einen Zuschlag von ca. 6 € vor, an Sonn- und Feiertagen von ca. 13 €. Laborkosten kommen jeweils dazu, außer beim Blut-Check-up; einfache Werte stehen auf unserer Rechnung, die übrigen berechnet das Labor selbst. Keine Umsatzsteuer.',
    en: 'Examples at the standard GOÄ rate, as of December 2026, except PRP (written fee agreement). You only pay for what takes place; fewer appointments or tests cost less. For appointments on a Saturday, the GOÄ provides for a surcharge of approx. €6, on Sundays and public holidays of approx. €13. Lab costs are added in each case, except for the blood check-up; simple values appear on our invoice, the laboratory invoices the others itself. No VAT.',
  },
  faq: [
    {
      q: { de: 'Was kostet ein Check-up als Selbstzahler?', en: 'What does a self-pay check-up cost?' },
      a: {
        de: `Der Blut-Check-up, ein festes Paket wichtiger Blutwerte, kostet ${blutCheckupBetrag.bericht.de} inklusive Laborwerte, mit Befundbesprechung ${blutCheckupBetrag.mitBesprechung.de}. Für den Gesundheitscheck in zwei Terminen sind es typisch ca. ${ganz(zweiTermineWeg.check)} € ärztliches Honorar nach GOÄ, ${zzglLaborDe(laborCa.check)}; mit Ruhe-EKG und großem Labor ca. ${ganz(zweiTermineWeg.checkMitEkg)} €, ${zzglLaborDe(laborCa.checkMitEkg)}. Wie viel es dort bei Ihnen wird, hängt davon ab, welche Werte wir gemeinsam für sinnvoll halten.`,
        en: `The blood check-up, a fixed panel of important blood values, costs ${blutCheckupBetrag.bericht.en} including lab values, with a results discussion ${blutCheckupBetrag.mitBesprechung.en}. For the health check-up in two appointments it is typically approx. €${ganz(zweiTermineWeg.check)} in medical fees under the GOÄ, ${zzglLaborEn(laborCa.check)}; with a resting ECG and extended lab panel approx. €${ganz(zweiTermineWeg.checkMitEkg)}, ${zzglLaborEn(laborCa.checkMitEkg)}. How much it is for you there depends on which tests we agree make sense.`,
      },
    },
    {
      q: { de: 'Was kostet die Bestimmung von Lipoprotein(a)?', en: 'What does a lipoprotein(a) test cost?' },
      a: {
        de: 'Die Bestimmung kommt als Laborkosten zum ärztlichen Honorar dazu; die voraussichtlichen Kosten erhalten Sie vorher schriftlich. Der Wert ist weitgehend erblich und muss in der Regel nur einmal bestimmt werden. Ob er für Sie sinnvoll ist, besprechen wir im Ersttermin.',
        en: 'The test is added to the medical fee as lab costs; you receive the expected costs in writing beforehand. The value is largely inherited and usually only needs to be measured once. Whether it makes sense for you is something we discuss in the first appointment.',
      },
    },
    {
      q: { de: 'Was kostet ein Vitamin-D-Test beim Arzt?', en: 'What does a vitamin D test at the doctor cost?' },
      a: {
        de: `Das ärztliche Honorar für alle Termine des Laborwerte-Checks beträgt ca. ${ganz(zweiTermineWeg.werte)} €, zzgl. Laborkosten für den Vitamin-D-Wert (ca. ${laborCaAus(laborwert.vitaminD).von} €). Ob die Messung für Sie etwas ändert, klären wir vorher im Gespräch; mehr dazu in unserem Ratgeber zu Vitamin D, B12 und Eisen. Im Blut-Check-up können Sie Vitamin D zum Paket dazuwählen, für ca. ${blutCheckup.zusatz.vitaminD} € zusätzlich.`,
        en: `The medical fee for all appointments of the lab value check is approx. €${ganz(zweiTermineWeg.werte)}, plus lab costs for the vitamin D value (approx. €${laborCaAus(laborwert.vitaminD).von}). Whether testing makes a difference for you is something we clarify beforehand; see our guide on vitamin D, B12 and iron. In the blood check-up you can add vitamin D to the panel for an additional approx. €${blutCheckup.zusatz.vitaminD}.`,
      },
    },
    {
      q: { de: 'Was kostet ein großes Blutbild?', en: 'What does a full blood count cost?' },
      a: {
        de: `Im Blut-Check-up ist das große Blutbild enthalten: ${blutCheckupBetrag.bericht.de} inklusive Laborwerte. Als einzelner Wert im Laborwerte-Check beträgt das ärztliche Honorar für alle Termine ca. ${ganz(zweiTermineWeg.werte)} €, zzgl. Laborkosten. Blutfette, Zucker, Leber- und Nierenwerte gehören nicht zum Blutbild und kommen nur dazu, wenn Sie sie bestimmen lassen.`,
        en: `The full blood count is included in the blood check-up: ${blutCheckupBetrag.bericht.en} including lab values. As a single value in the lab value check, the medical fee for all appointments is approx. €${ganz(zweiTermineWeg.werte)}, plus lab costs. Blood lipids, sugar, liver and kidney values are not part of the blood count and are only added if you have them measured.`,
      },
    },
    {
      q: { de: 'Warum nennen Sie keinen Festpreis?', en: 'Why do you not quote a fixed price?' },
      a: {
        de: 'Weil die GOÄ je Leistung abrechnet und Pauschalen nicht erlaubt. Und weil nicht jeder dieselben Werte braucht. So zahlen Sie nur, was bei Ihnen stattfindet, und kennen die voraussichtlichen Kosten vor der Blutabnahme. Beim Blut-Check-up stehen die Werte fest; deshalb nennen wir seinen Betrag schon bei der Buchung.',
        en: 'Because the GOÄ bills per service and does not allow flat rates. And because not everyone needs the same tests. That way you only pay for what takes place, and you know the expected costs before any blood is taken. With the blood check-up the values are fixed; that is why we state its amount when you book.',
      },
    },
    {
      q: { de: 'Wer berechnet die Laborwerte, und was erstattet die private Krankenversicherung?', en: 'Who bills the lab tests, and what does private health insurance reimburse?' },
      a: {
        de: 'Einfache Werte rechnen wir über unsere Laborgemeinschaft auf unserer Rechnung ab, die übrigen berechnet das Labor direkt. Private Krankenversicherung und Beihilfe erstatten je nach Tarif; fragen Sie im Zweifel vorher dort nach. Unsere Rechnungen und die Kosteninformation helfen Ihnen dabei.',
        en: 'Simple values appear on our invoice via our laboratory association; the laboratory bills the others directly. Private health insurance and Beihilfe reimburse depending on the tariff; if in doubt, ask them beforehand. Our invoices and cost information help you with this.',
      },
    },
    {
      q: { de: 'Muss ich vorher bezahlen?', en: 'Do I have to pay in advance?' },
      a: {
        de: 'In der Regel nicht. Sie bekommen nach jedem Termin eine eigene Rechnung. Vereinbaren wir für Nüchternwerte einen eigenen Termin zur Blutabnahme, zahlen Sie die Blutabnahme und die Laborwerte, die wir selbst abrechnen, im ersten Termin an. Die Anzahlung wird auf der Rechnung vom Tag der Blutabnahme angerechnet.',
        en: 'Usually not. You receive a separate invoice after each appointment. If we arrange a separate appointment to take blood for fasting values, you pay a deposit for the blood sample and the lab tests we bill ourselves at the first appointment. The deposit is credited on the invoice from the day of the blood sample.',
      },
    },
  ],
};

/**
 * Ungefährer Preis je Terminart für Karten, den Kopf der Angebotsseiten, die
 * Terminübersicht und /leistungen. Nicki 20./21.11.2026: „ungefähre Preise müssen
 * bei Prävention überall stehen“. Wie bei der Reisemedizin („ca. 38 € + Impfstoff“):
 * ärztliches Honorar zum Regelsatz für beide Termine, abgerundet; dahinter das Labor
 * (Nicki 05.12.2026): bei festen Paketen „zzgl. Laborkosten (ca. X €)“, auf 5 € aufgerundet,
 * bei freier Auswahl „je nach Auswahl, Betrag vorab auf Anfrage“ (`zzglLaborDe` in preise.ts).
 * Gleiche Zahlen wie die Beispielrechnungen oben; kein „ab“, kein „nur“, nie „inklusive Labor“.
 * Schlüssel ist die Terminart (`bookingType`), damit Seiten mit Buchungsknopf den Preis finden.
 */
export interface Richtpreis {
  /** Name der Terminart, wenn zwei Preise nebeneinander stehen */
  name: Localized;
  /** Kurz für Karten: „ca. 83 € zzgl. Laborkosten“ */
  kurz: Localized;
  /** Ausführlich für Kopf der Seite und Terminübersicht */
  lang: Localized;
}

const r = ganz;

export const richtpreise: Record<string, Richtpreis> = {
  // Blut-Check-up: Zeile wie die Buchungskarte („inklusive Laborwerte“, kaufmännisch gerundet).
  [CHECKUP_ART]: {
    name: blutCheckupName,
    kurz: { de: `${blutCheckupBetrag.bericht.de} inklusive Laborwerte`, en: `${blutCheckupBetrag.bericht.en} including lab values` },
    lang: blutCheckupBetrag.zeile,
  },
  'pv-v1': {
    name: { de: 'Gesundheitscheck', en: 'Health check-up' },
    kurz: { de: `ca. ${r(zweiTermineWeg.check)} € ${zzglLaborDe(laborCa.check)}`, en: `approx. €${r(zweiTermineWeg.check)} ${zzglLaborEn(laborCa.check)}` },
    lang: {
      de: `ca. ${r(zweiTermineWeg.check)} € für beide Termine, ${zzglLaborDe(laborCa.check)}`,
      en: `approx. €${r(zweiTermineWeg.check)} for both appointments, ${zzglLaborEn(laborCa.check)}`,
    },
  },
  // Zweite Stufe (Nicki 05.12.2026): eigener Buchungsknopf auf der Check-Seite.
  'pv-v1-ekg': {
    name: { de: 'Gesundheitscheck mit Ruhe-EKG', en: 'Health check-up with resting ECG' },
    kurz: { de: `ca. ${r(zweiTermineWeg.checkMitEkg)} € ${zzglLaborDe(laborCa.checkMitEkg)}`, en: `approx. €${r(zweiTermineWeg.checkMitEkg)} ${zzglLaborEn(laborCa.checkMitEkg)}` },
    lang: {
      de: `ca. ${r(zweiTermineWeg.checkMitEkg)} € für beide Termine, ${zzglLaborDe(laborCa.checkMitEkg)}`,
      en: `approx. €${r(zweiTermineWeg.checkMitEkg)} for both appointments, ${zzglLaborEn(laborCa.checkMitEkg)}`,
    },
  },
  'pv-e2': {
    name: { de: 'Blutabnahme & Blutwerte', en: 'Blood tests' },
    kurz: { de: `ca. ${r(zweiTermineWeg.werte)} € ${zzglLaborDe()}`, en: `approx. €${r(zweiTermineWeg.werte)} ${zzglLaborEn()}` },
    lang: {
      de: `ca. ${r(zweiTermineWeg.werte)} € für alle Termine, mit Beratung ca. ${r(zweiTermineWeg.werteMitBeratung)} €, ${zzglLaborDe()}`,
      en: `approx. €${r(zweiTermineWeg.werte)} for all appointments, with advice approx. €${r(zweiTermineWeg.werteMitBeratung)}, ${zzglLaborEn()}`,
    },
  },
  // Laborwerte-Check mit Beratung (seit 26.12.2026): ausführliches Telefonat zur Auswahl der Werte.
  'pv-e2-beratung': {
    name: { de: 'Laborwerte-Check mit Beratung', en: 'Lab value check with advice' },
    kurz: { de: `ca. ${r(zweiTermineWeg.werteMitBeratung)} € ${zzglLaborDe()}`, en: `approx. €${r(zweiTermineWeg.werteMitBeratung)} ${zzglLaborEn()}` },
    lang: {
      de: `ca. ${r(zweiTermineWeg.werteMitBeratung)} € für alle Termine, ${zzglLaborDe()}`,
      en: `approx. €${r(zweiTermineWeg.werteMitBeratung)} for all appointments, ${zzglLaborEn()}`,
    },
  },
  'pv-v4': {
    name: { de: 'Ernährung, Gewicht und Stoffwechsel', en: 'Nutrition, weight and metabolism' },
    kurz: { de: `ca. ${r(zweiTermineWeg.gewicht)} € ${zzglLaborDe(laborCa.gewicht)}`, en: `approx. €${r(zweiTermineWeg.gewicht)} ${zzglLaborEn(laborCa.gewicht)}` },
    lang: {
      de: `ca. ${r(zweiTermineWeg.gewicht)} € für beide Termine, ${zzglLaborDe(laborCa.gewicht)}`,
      en: `approx. €${r(zweiTermineWeg.gewicht)} for both appointments, ${zzglLaborEn(laborCa.gewicht)}`,
    },
  },
  // Privatärztliche Sprechstunde (Terminart pv-erst): nur mit Schalter PUBLIC_SPRECHSTUNDE, sonst
  // hängt sich der Betrag über die Zweitbuchung des Erstgesprächs an die Preiszeile des Laborwerte-Checks.
  ...(sprechstundeSichtbar
    ? {
        [SPRECHSTUNDE_ART]: {
          name: sprechstundeName,
          kurz: { de: `${caDe(sprechstundePreis.gespraech)}, mit Untersuchung ${caDe(sprechstundePreis.mitUntersuchung)}`, en: `${caEn(sprechstundePreis.gespraech)}, with examination ${caEn(sprechstundePreis.mitUntersuchung)}` },
          // Seit 26.12.2026 wählbar: in der Praxis oder am Telefon (Buchungskarte: „15 Minuten · in der Praxis oder am Telefon · mit Untersuchung ca. 41 €“).
          lang: {
            de: `Gespräch in der Praxis oder am Telefon ${caDe(sprechstundePreis.gespraech)} · mit Untersuchung in der Praxis ${caDe(sprechstundePreis.mitUntersuchung)}`,
            en: `Conversation at the practice or by phone ${caEn(sprechstundePreis.gespraech)} · with examination at the practice ${caEn(sprechstundePreis.mitUntersuchung)}`,
          },
        },
      }
    : {}),
  'pv-haare-erst': {
    name: { de: 'Erstgespräch Haarausfall', en: 'First consultation on hair loss' },
    kurz: { de: caDe(haarPreis.erstgespraech), en: caEn(haarPreis.erstgespraech) },
    lang: { de: `${caDe(haarPreis.erstgespraech)}, nur das Gespräch`, en: `${caEn(haarPreis.erstgespraech)}, conversation only` },
  },
  'pv-haare': {
    name: { de: 'Haarsprechstunde', en: 'Hair consultation' },
    kurz: { de: `ca. ${r(zweiTermineWeg.haare)} € ${zzglLaborDe(laborCa.haare)}`, en: `approx. €${r(zweiTermineWeg.haare)} ${zzglLaborEn(laborCa.haare)}` },
    lang: {
      de: `ca. ${r(zweiTermineWeg.haare)} € für beide Termine, ${zzglLaborDe(laborCa.haare)}`,
      en: `approx. €${r(zweiTermineWeg.haare)} for both appointments, ${zzglLaborEn(laborCa.haare)}`,
    },
  },
  'pv-prp-erst': {
    name: { de: 'PRP', en: 'PRP' },
    kurz: { de: `${caDe(prpPreis.sitzung)} je Sitzung`, en: `${caEn(prpPreis.sitzung)} per session` },
    lang: { de: `${caDe(prpPreis.sitzung)} je Sitzung, Röhrchen eingeschlossen`, en: `${caEn(prpPreis.sitzung)} per session, tubes included` },
  },
};
