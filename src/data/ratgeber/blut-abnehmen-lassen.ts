/**
 * Ratgeber „Blut abnehmen lassen in Langenfeld" (DE/EN), Bereich Prävention.
 *
 * Sichtbarkeit, 04.12.2026: Gesucht wird nicht „Laborwerte-Check", sondern
 * „blut abnehmen lassen", „blutabnahme" (mit „kosten", „privat", „selbstzahler",
 * „labor", „nüchtern", „ohne termin") und „blutbild machen lassen (ohne hausarzt)".
 * Google fragt dazu selbst: „Kann ich mir einfach so Blut abnehmen lassen?"
 * Bei „blutabnahme langenfeld" stand Polaris nicht auf Seite 1, weil das Wort
 * auf keiner Seite in Titel oder Überschrift vorkam. Diese Seite beantwortet die
 * praktischen Fragen (wo, wie, was kostet es, nüchtern?) und führt in den
 * Laborwerte-Check (`pv-e2`). Sie ist kein zweites Angebot:
 * Angebot bleibt /praevention/laborwerte-check.
 *
 * 27.12.2026: Der Blut-Check-up (festes Paket, direkt online gebucht) steht als erster
 * Weg im Text; der Laborwerte-Check beginnt seit 26.12. mit einem Telefonat, Blutabnahme
 * und Befundbesprechung bucht man danach über den persönlichen Link.
 *
 * Alle Beträge aus `praevention/preise.ts`; Sätze zu Kasse, Nüchternheit,
 * Ergebnisdauer und Biotin wie auf den bestehenden Seiten. Keine Marken, kein
 * Versprechen. Vor dem Veröffentlichen ärztlich gegenlesen (Abschnitt „Wo kann
 * man Blut abnehmen lassen?" ist neu formuliert).
 *
 * Leitsitzung, 04.12.2026: Preise werden neu gefasst (Sitzung „preiskonzept").
 * Deshalb stehen hier nur Beträge aus `preise.ts`, keine eigenen Summen, und
 * kein Satz, der gegen die Praxis spricht oder zu anderen Anbietern schickt.
 * Der Knopf führt auf die Terminart des Laborwerte-Checks; kommt eine eigene
 * Terminart „Blutabnahme", genügt die Zeile `bookingType` in `./index.ts`.
 */
import type { ClinicalPage, Localized } from '../types';
import { zweiTermineWeg, caDe, caEn } from '../praevention/preise';
import { blutCheckupBetrag } from '../praevention/angebote/blut-check-up';
import { biotinHinweis, erstattung, kostenVorab } from '../praevention/angebote/zwei-termine';
import { bluttestVerweis } from '../labor/schalter';

/** Kurzbeschreibung für die Ratgeber-Übersicht. */
export const blutAbnehmenSummary: Localized = {
  de: 'Blut abnehmen lassen ohne Überweisung: wo das geht, wie es bei uns abläuft, was es als Selbstzahler kostet und wann die Krankenkasse zahlt.',
  en: 'Having blood taken without a referral: where you can go, how it works with us, what it costs as a self-paying patient and when statutory insurance pays.',
};

export const blutAbnehmenGuide: ClinicalPage = {
  meta: {
    title: {
      de: 'Blut abnehmen lassen in Langenfeld: ohne Überweisung, als Selbstzahler',
      en: 'Having blood taken in Langenfeld: no referral, as a self-paying patient',
    },
    description: {
      de: 'Blutabnahme in Langenfeld ohne Überweisung: als Selbstzahler oder privat versichert, auch abends und samstags. Ablauf, Kosten nach GOÄ und was die Kasse zahlt.',
      en: 'Blood draw in Langenfeld near Düsseldorf without a referral: self-pay or privately insured, also evenings and Saturdays. How it works and what it costs.',
    },
    eyebrow: { de: 'Ratgeber Prävention', en: 'Prevention guide' },
    lead: {
      de: 'Sie möchten Blut abnehmen und Werte bestimmen lassen, ohne vorher zur Hausarztpraxis zu gehen? In unserer Privatpraxis in Langenfeld geht das ohne Überweisung, als Selbstzahlerin, Selbstzahler oder privat versichert, auch am Abend und am Samstag. Den Blut-Check-up, ein festes Paket Ihrer wichtigen Blutwerte mit Blutabnahme am Morgen, buchen Sie direkt online. Hier lesen Sie, wo man Blut abnehmen lassen kann, wie es bei uns abläuft und was es kostet.',
      en: 'Would you like to have blood taken and values measured without going to your GP first? At our private practice in Langenfeld you can do so without a referral, as a self-paying or privately insured patient, also in the evening and on Saturdays. For this you can book the blood check-up directly online, a fixed panel of your important blood values. Here you can read where blood can be taken, how it works with us and what it costs.',
    },
  },
  sections: [
    {
      id: 'einfach-so',
      heading: { de: 'Kann ich einfach so Blut abnehmen lassen?', en: 'Can I simply have blood taken?' },
      body: {
        de: [
          'Ja. Eine Blutabnahme mit Blutuntersuchung können Sie auf eigenen Wunsch machen lassen. Sie brauchen dafür keine Überweisung und keinen besonderen Anlass. Das gilt auch, wenn Sie gesetzlich versichert sind: Sie kommen dann als Selbstzahlerin oder Selbstzahler.',
          'Die gesetzliche Krankenkasse zahlt Blutwerte in zwei Fällen. Erstens bei Beschwerden, wenn die Werte zur Abklärung nötig sind. Zweitens bei der Gesundheitsuntersuchung, ab 35 Jahren alle drei Jahre; dazu gehören Blutzucker und Blutfette, ein Blutbild gehört nicht dazu. Für beides ist Ihre Hausarztpraxis die richtige Adresse.',
        ],
        en: [
          'Yes. You can have blood taken and tested at your own request. You need neither a referral nor a particular reason. This also applies if you have statutory health insurance: you then come as a self-paying patient.',
          'Statutory insurance pays for blood tests in two situations. First, if you have symptoms and the tests are needed to investigate them. Second, as part of the health check, every three years from the age of 35; it includes blood sugar and blood lipids, but not a blood count. For both, your GP is the right place.',
        ],
      },
    },
    {
      id: 'wo',
      heading: { de: 'Wo kann man Blut abnehmen lassen?', en: 'Where can you have blood taken?' },
      body: {
        de: ['Es gibt mehrere Wege. Welcher passt, hängt davon ab, ob Sie Beschwerden haben und ob Sie eine ärztliche Einordnung der Werte möchten.'],
        en: ['There are several options. Which one fits depends on whether you have symptoms and whether you want a doctor to explain the results.'],
      },
      list: {
        de: [
          'Privatpraxis wie unsere: Blutabnahme aus der Vene ohne Überweisung, mit der schriftlichen Einordnung der Werte danach. Bei uns als Blut-Check-up, ein festes Paket, das Sie direkt online buchen, oder mit einem kurzen ärztlichen Gespräch am Telefon davor, wenn Sie einzelne Werte möchten; dann je nach Woche auch am Abend oder am Samstag.',
          'Hausarztpraxis: bei Beschwerden die erste Adresse, die Krankenkasse zahlt dann die nötigen Werte. Blut wird dort meist am Morgen abgenommen. Werte auf eigenen Wunsch zahlen Sie auch dort selbst.',
          'Medizinisches Labor: Labore arbeiten in der Regel im Auftrag einer Arztpraxis. Eine ärztliche Einordnung der Werte gehört dort meist nicht dazu.',
          'Apotheke: Viele Apotheken bieten Schnelltests aus einem Tropfen Blut aus der Fingerkuppe an, zum Beispiel für Blutzucker oder Cholesterin. Eine Blutabnahme aus der Vene und eine ärztliche Einordnung gibt es dort nicht.',
          'Testkit für zu Hause: Sie stechen sich selbst in den Finger und schicken die Probe ein. Für einzelne Werte geht das. Ein Gespräch und eine Untersuchung ersetzt es nicht.',
        ],
        en: [
          'A private practice like ours: blood taken from a vein without a referral, with a written explanation of the results afterwards. With us as the blood check-up, a fixed panel that you book directly online, or with a short medical conversation by phone beforehand if you would like individual values; then, depending on the week, also in the evening or on Saturdays.',
          'GP practice: the first port of call if you have symptoms; statutory insurance then pays for the tests that are needed. Blood is usually taken in the morning. You also pay yourself there for tests at your own request.',
          'Medical laboratory: laboratories generally work on behalf of a doctor’s practice. A medical explanation of the results is usually not part of the service.',
          'Pharmacy: many pharmacies offer rapid tests from a drop of blood from the fingertip, for example for blood sugar or cholesterol. They do not take blood from a vein or provide a medical assessment.',
          'Home test kit: you prick your own finger and post the sample. That works for single values. It does not replace a conversation and an examination.',
        ],
      },
    },
    {
      id: 'ablauf',
      heading: { de: 'So läuft die Blutabnahme bei uns ab', en: 'How a blood draw works with us' },
      body: {
        de: [
          'Der direkte Weg ist der Blut-Check-up: Sie buchen online ein festes Paket Ihrer wichtigen Blutwerte, kommen morgens direkt zur Blutabnahme und bekommen etwa eine Woche später Ihren schriftlichen Befundbericht.',
          'Möchten Sie einzelne Werte, gehört ein kurzes ärztliches Gespräch am Telefon dazu, der Laborwerte-Check. So wissen Sie vorher, welche Werte Ihre Frage beantworten und was sie kosten:',
        ],
        en: [
          'The direct route is the blood check-up: you book a fixed panel of your important blood values online, come straight to the blood sample in the morning and receive your written report about a week later.',
          'If you would like individual values, a short medical conversation by phone is part of it, the lab value check. That way you know beforehand which values answer your question and what they cost:',
        ],
      },
      list: {
        de: [
          'Termin buchen: Sie buchen den Laborwerte-Check direkt über die Website oder am Telefon, auch kurzfristig am selben Tag.',
          'Kurzes Gespräch am Telefon: Wir rufen Sie zur gebuchten Zeit an. Sie sagen uns, was Sie wissen möchten. Wir besprechen, welche Werte dazu etwas aussagen, und nennen Ihnen die Kosten schriftlich.',
          'Blutabnahme in der Praxis: Den Termin wählen Sie danach über Ihren persönlichen Link, je nach Woche auch am Abend oder am Samstag. Wir bereiten Ihre Probe in der Praxis auf und lagern sie gekühlt, bis das Labor sie abholt.',
          'Ergebnis: Das Blutbild liegt meist am selben oder am nächsten Werktag vor, einzelne andere Werte nach ein bis zwei Werktagen. In der Befundbesprechung erklären wir jeden Wert. Sie erhalten einen schriftlichen Werte-Bogen.',
        ],
        en: [
          'Book an appointment: you book the lab value check directly via the website or by phone, even at short notice on the same day.',
          'Short conversation by phone: we call you at the booked time. You tell us what you would like to know. We discuss which values are informative and give you the costs in writing.',
          'Blood sample at the practice: you then choose the appointment via your personal link, depending on the week also in the evening or on Saturday. We prepare your sample at the practice and keep it refrigerated until the laboratory collects it.',
          'Result: the blood count is usually available the same or the next working day, some other values after one to two working days. In the results discussion we explain each value. You receive a written results sheet.',
        ],
      },
      links: [
        { label: { de: 'Blut-Check-up: festes Paket, online gebucht', en: 'Blood check-up: fixed panel, booked online' }, path: '/praevention/blut-check-up' },
        { label: { de: 'Laborwerte-Check: Blutuntersuchung auf Wunsch', en: 'Lab value check: blood tests on request' }, path: '/praevention/laborwerte-check' },
        { label: { de: 'Gesundheitscheck mit Untersuchung und Befundbericht', en: 'Health check-up with examination and written report' }, path: '/praevention/gesundheitscheck' },
      ],
      callout: {
        variant: 'info',
        title: { de: 'Sie haben schon eine Liste mit Werten?', en: 'Already have a list of values?' },
        text: {
          de: 'Halten Sie sie beim Telefonat bereit, ebenso frühere Befunde. Wir sagen Ihnen, welche Werte davon etwas aussagen und was sie kosten. Gesundheitsdaten nehmen wir nicht per E-Mail an.',
          en: 'Have it to hand during the phone call, along with earlier results. We tell you which of the values are informative and what they cost. We do not accept health data by e-mail.',
        },
      },
    },
    {
      id: 'kosten',
      heading: { de: 'Was kostet Blut abnehmen lassen als Selbstzahler?', en: 'What does a blood draw cost as a self-paying patient?' },
      body: {
        de: [
          `Der Blut-Check-up kostet ${blutCheckupBetrag.bericht.de} inklusive Laborwerte, mit Befundbesprechung ${blutCheckupBetrag.mitBesprechung.de}. Darin sind die Blutabnahme, alle Werte des Pakets und Ihr schriftlicher Befundbericht enthalten.`,
          `Beim Laborwerte-Check rechnen wir nach der Gebührenordnung für Ärzte (GOÄ) ab, je Termin. Ärztliches Honorar zum Regelsatz für Telefonat, Blutabnahme und eingehende Befundbesprechung mit schriftlichem Befundbericht zusammen: ${caDe(zweiTermineWeg.werte)}, mit ausführlicher Beratung zur Auswahl ${caDe(zweiTermineWeg.werteMitBeratung)}.`,
          'Dazu kommen die Laborkosten, je nachdem, welche Werte Sie bestimmen lassen, zum Beispiel großes Blutbild, Eisenspeicher (Ferritin), Vitamin D, Vitamin B12, Leberwerte oder Blutfette, Langzeitzucker und Nierenwert.',
          kostenVorab.de,
          erstattung.de,
        ],
        en: [
          `The blood check-up costs ${blutCheckupBetrag.bericht.en} including lab values, with a results discussion ${blutCheckupBetrag.mitBesprechung.en}. This includes the blood sample, all values of the panel and your written report.`,
          `For the lab value check we bill under the German fee schedule for doctors (GOÄ), per appointment. Medical fee at the standard rate for the phone call, the blood sample and the detailed results discussion with written report together: ${caEn(zweiTermineWeg.werte)}, with detailed advice on the selection ${caEn(zweiTermineWeg.werteMitBeratung)}.`,
          'Lab costs come on top, depending on which values you have measured, for example full blood count, iron stores (ferritin), vitamin D, vitamin B12, liver values or blood lipids, long-term blood sugar and kidney value.',
          kostenVorab.en,
          erstattung.en,
        ],
      },
      links: [
        { label: { de: 'Beispielkosten Prävention', en: 'Example fees for preventive care' }, path: '/praevention/kosten' },
        { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
      ],
    },
    {
      id: 'nuechtern',
      heading: { de: 'Muss ich zur Blutabnahme nüchtern sein?', en: 'Do I need to fast before the blood draw?' },
      body: {
        de: [
          'Für die meisten Werte nicht, zum Beispiel für Blutbild, Eisenspeicher, Vitamin D, Schilddrüsenwert und Langzeitzucker. Deshalb können Sie auch am Abend oder am Samstag zur Blutabnahme kommen.',
          'Der Nüchternzucker braucht mindestens acht Stunden ohne Essen, Wasser ist erlaubt. Dafür vereinbaren wir einen eigenen kurzen Termin zur Blutabnahme.',
          'Der Blut-Check-up findet am Morgen statt, weil der Blutzucker zum Paket gehört. Was Sie dafür beachten, steht in Ihrer Buchung und in der Bestätigung.',
          biotinHinweis.de,
        ],
        en: [
          'Not for most values, for example blood count, iron stores, vitamin D, thyroid value and long-term blood sugar. That is why you can also come for a blood draw in the evening or on Saturday.',
          'Fasting blood sugar needs at least eight hours without food, water is allowed. For that we arrange a separate short appointment for the blood sample.',
          'The blood check-up takes place in the morning because blood sugar is part of the panel. What to bear in mind is in your booking and in the confirmation.',
          biotinHinweis.en,
        ],
      },
    },
    {
      id: 'anfahrt',
      heading: {
        de: 'Aus Monheim, Hilden, Leverkusen und dem Düsseldorfer Süden',
        en: 'From Monheim, Hilden, Leverkusen and southern Düsseldorf',
      },
      body: {
        de: [
          'Unsere Praxis liegt am Leipziger Weg 5 in Langenfeld-Richrath, zwischen Düsseldorf und Köln. Die Anschlussstellen Langenfeld-Richrath (A59) und Solingen (A3) sind nah. So erreichen Sie uns gut aus Monheim am Rhein, Hilden, Leichlingen, Solingen, Leverkusen und dem Düsseldorfer Süden, etwa aus Benrath, Garath und Hellerhof.',
        ],
        en: [
          'Our practice is at Leipziger Weg 5 in Langenfeld-Richrath, between Düsseldorf and Cologne, close to the Langenfeld-Richrath (A59) and Solingen (A3) motorway junctions. This makes us easy to reach from Monheim am Rhein, Hilden, Leichlingen, Solingen, Leverkusen and southern Düsseldorf, for example Benrath, Garath and Hellerhof.',
        ],
      },
      links: [{ label: { de: 'Anfahrt und Parken', en: 'Directions and parking' }, path: '/kontakt' }],
    },
  ],
  sourceIds: ['gbaGesundheitsuntersuchung', 'goae'],
  lastReviewed: new Date('2026-12-04'),
  related: [
    { label: { de: 'Blut-Check-up', en: 'Blood check-up' }, path: '/praevention/blut-check-up' },
    { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
    ...bluttestVerweis,
    { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
    { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
    { label: { de: 'Vitamin D, B12 und Eisen testen lassen', en: 'Testing vitamin D, B12 and iron' }, path: '/ratgeber/vitamin-d-test-beim-arzt' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
    { label: { de: 'Beispielkosten', en: 'Example fees' }, path: '/praevention/kosten' },
  ],
  faq: [
    {
      q: { de: 'Kann ich ohne Überweisung Blut abnehmen lassen?', en: 'Can I have blood taken without a referral?' },
      a: {
        de: 'Ja. Für eine Blutabnahme auf eigenen Wunsch brauchen Sie keine Überweisung und keine Hausarztpraxis. Sie buchen den Termin direkt bei uns, zum Beispiel den Blut-Check-up.',
        en: 'Yes. For a blood draw at your own request you need neither a referral nor a GP. You book the appointment directly with us, for example the blood check-up.',
      },
    },
    {
      q: { de: 'Ich bin gesetzlich versichert. Geht das trotzdem?', en: 'I have statutory health insurance. Is it still possible?' },
      a: {
        de: 'Ja, als Selbstzahlerin oder Selbstzahler. Bei Beschwerden zahlt Ihre Krankenkasse die nötigen Blutwerte in der Hausarztpraxis.',
        en: 'Yes, as a self-paying patient. If you have symptoms, your statutory insurance pays for the necessary blood tests at your GP.',
      },
    },
    {
      q: { de: 'Was kostet eine Blutabnahme als Selbstzahler?', en: 'What does a blood draw cost as a self-paying patient?' },
      a: {
        de: `Der Blut-Check-up kostet ${blutCheckupBetrag.bericht.de} inklusive Laborwerte, mit Befundbesprechung ${blutCheckupBetrag.mitBesprechung.de}. Beim Laborwerte-Check beträgt das ärztliche Honorar für Telefonat, Blutabnahme und Befundbesprechung zusammen ${caDe(zweiTermineWeg.werte)}, zzgl. Laborkosten je nach Wert. Die voraussichtlichen Kosten erhalten Sie vorher schriftlich.`,
        en: `The blood check-up costs ${blutCheckupBetrag.bericht.en} including lab values, with a results discussion ${blutCheckupBetrag.mitBesprechung.en}. For the lab value check the medical fee for the phone call, the blood sample and the results discussion is ${caEn(zweiTermineWeg.werte)} in total, plus lab costs depending on the test. You receive the expected costs in writing beforehand.`,
      },
    },
    {
      q: { de: 'Kann ich abends oder am Samstag Blut abnehmen lassen?', en: 'Can I have blood taken in the evening or on Saturday?' },
      a: {
        de: 'Ja. Beim Laborwerte-Check wählen Sie den Termin für die Blutabnahme über Ihren persönlichen Link, je nach Woche auch am Abend oder am Samstag. Die Blutabnahme des Blut-Check-ups liegt am Morgen. Die Probe lagern wir gekühlt, bis das Labor sie abholt.',
        en: 'Yes. For the lab value check you choose the appointment for the blood sample via your personal link, depending on the week also in the evening or on Saturday. The blood sample for the blood check-up is in the morning. We keep the sample refrigerated until the laboratory collects it.',
      },
    },
    {
      q: { de: 'Muss ich nüchtern kommen?', en: 'Do I need to fast?' },
      a: {
        de: 'Für die meisten Werte nicht. Der Nüchternzucker braucht mindestens acht Stunden ohne Essen, Wasser ist erlaubt. Dafür vereinbaren wir einen eigenen kurzen Termin.',
        en: 'Not for most values. Fasting blood sugar needs at least eight hours without food, water is allowed. For that we arrange a separate short appointment.',
      },
    },
    {
      q: { de: 'Wie schnell bekomme ich meine Blutwerte?', en: 'How quickly do I get my results?' },
      a: {
        de: 'Das Blutbild liegt meist am selben oder am nächsten Werktag vor, einzelne andere Werte nach ein bis zwei Werktagen. Sie erhalten alle Werte schriftlich, mit Einordnung.',
        en: 'The blood count is usually available the same or the next working day, some other values after one to two working days. You receive all values in writing, with an explanation.',
      },
    },
    {
      q: { de: 'Kann ich ein großes Blutbild machen lassen?', en: 'Can I have a full blood count done?' },
      a: {
        de: 'Ja. Viele meinen mit dem großen Blutbild auch Blutfette, Zucker, Leber- und Nierenwerte. All das gehört zum Blut-Check-up, einem festen Paket, das Sie direkt online buchen. Möchten Sie nur das Blutbild oder eine eigene Auswahl, bestimmen wir sie im Laborwerte-Check; dort kommen zum ärztlichen Honorar die Laborkosten je nach Wert.',
        en: 'Yes. Many people also mean blood lipids, sugar, liver and kidney values by a full blood count. All of this is part of the blood check-up, a fixed panel that you book directly online. If you only want the blood count or your own selection, we measure it in the lab value check; there, lab costs depending on the values are added to the medical fee.',
      },
    },
  ],
};
