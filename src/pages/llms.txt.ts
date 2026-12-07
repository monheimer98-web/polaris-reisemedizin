/**
 * /llms.txt – kurze Übersicht der Praxis für KI-Dienste (Vorschlag llmstxt.org).
 * Nicki 20.11.2026: „dass wir auch von KI gefunden werden“. Ob ein Dienst die
 * Datei liest, ist nicht gesichert; sie fasst nur zusammen, was auf den Seiten
 * steht, und wird bei jedem Bau aus denselben Daten erzeugt.
 */
import { richtpreise } from '../data/praevention/beispielkosten';
import type { APIRoute } from 'astro';
import { site, SITE_URL } from '../config/site';
import { preventionOffers, preventionPath } from '../data/praevention';
import { haarePrp } from '../data/praevention/angebote/haare';
import { PRP_PFAD, hatPrp } from '../data/praevention/schema';
import { NACHWEISE_IM_ANGEBOT } from '../data/ausland/stand';
import { bookingHref } from '../config/nav';
import { zweiTermineWeg, caDe, prpPreis } from '../data/praevention/preise';
import { staedte, stadtPfad } from '../data/staedte';

const url = (pfad: string) => new URL(pfad.endsWith('/') ? pfad : `${pfad}/`, SITE_URL).href;
const zeile = (name: string, pfad: string, text: string) => `- [${name}](${url(pfad)}): ${text}`;

const praevention = [
  ...preventionOffers.map((o) => zeile(o.page.meta.title.de, preventionPath(o.slug), `${o.teaser.de} Kosten: ${richtpreise[o.bookingType]?.lang.de ?? 'nach GOÄ, siehe Beispielkosten'}.`)),
  ...(hatPrp
    ? [zeile(haarePrp.meta.title.de, PRP_PFAD, `Plasma aus dem eigenen Blut bei erblich bedingtem Haarausfall, ${caDe(prpPreis.sitzung)} je Sitzung, Abrechnung nach GOÄ mit schriftlicher Honorarvereinbarung. Direkt buchbar, ohne Haarsprechstunde davor; vor der ersten Behandlung Aufklärung, und passt PRP nicht, wird nicht behandelt.`)]
    : []),
  zeile('Beispielkosten Prävention', '/praevention/kosten', 'Richtwerte nach der Gebührenordnung für Ärzte (GOÄ), je Termin und mit Laborwerten.'),
  zeile('Termin Prävention', '/praevention/termin', 'Ersttermine direkt über die Website buchen, auch am Abend und am Samstag.'),
];

/** Direkter Weg in die Buchung mit vorgewählter Terminart (wie die Knöpfe der Seiten). */
const buchen = (art: string) => bookingHref(url('/praevention/termin'), art, site.booking.embedUrl, 'praevention');
/** Terminart eines Angebots aus den Daten, damit neue oder umbenannte Terminarten hier von selbst stimmen. */
const terminart = (slug: string) => preventionOffers.find((o) => o.slug === slug)?.bookingType;
const buchenZeile = (slug: string) => {
  const art = terminart(slug);
  return art ? ` Buchen: ${buchen(art)}` : '';
};

const wissen = [
  zeile('Blut abnehmen lassen in Langenfeld', '/ratgeber/blut-abnehmen-lassen', 'Blutabnahme ohne Überweisung für Selbstzahler und Privatversicherte: wo das geht, Ablauf, Kosten, nüchtern oder nicht.'),
  zeile('Welche Blutwerte wofür?', '/ratgeber/blutwerte-erklaert', 'Die wichtigsten Blutwerte verständlich erklärt.'),
  zeile('Großes Blutbild: Kosten', '/ratgeber/grosses-blutbild-kosten', 'Was ein großes Blutbild zeigt und was es als Selbstzahlerleistung kostet.'),
  zeile('Vitamin-D-Test beim Arzt', '/ratgeber/vitamin-d-test-beim-arzt', 'Wann eine Messung etwas ändert und was sie kostet.'),
  zeile('Lipoprotein(a)', '/ratgeber/lipoprotein-a', 'Vererbtes Blutfett: warum ein Test im Leben reicht, was ein hoher Wert bedeutet, Kosten.'),
  zeile('Ferritin und Eisenmangel', '/ratgeber/ferritin-eisenmangel', 'Was der Eisenspeicher zeigt, für wen der Wert wichtig ist, Kosten.'),
  zeile('Schilddrüsenwert TSH', '/ratgeber/schilddruesenwert-tsh', 'Wann ein Schilddrüsentest sinnvoll ist, was das Ergebnis bedeutet, Kosten.'),
  zeile('Cholesterin und Blutfette', '/ratgeber/cholesterin-blutfette', 'LDL, HDL und Triglyzeride verstehen, persönliches Risiko, Kosten.'),
  zeile('Langzeitzucker HbA1c', '/ratgeber/langzeitzucker-hba1c', 'Was der Langzeitzucker zeigt, ohne nüchtern zu sein, Kosten.'),
  ...(hatPrp
    ? [
        zeile('Haarausfall: Was tun?', '/ratgeber/haarausfall-was-tun', 'Alle Möglichkeiten im Überblick: Arten von Haarausfall, Untersuchungen, Blutwerte und Behandlungen; nächster Schritt ist die Haarsprechstunde, wer erst sprechen möchte, beginnt mit dem Erstgespräch Haarausfall.'),
        zeile('Haarausfall: Ursachen', '/ratgeber/haarausfall-ursachen', 'Häufige Ursachen bei Frauen und Männern, was man selbst tun kann und wann man zum Arzt geht.'),
        zeile('Haarausfall: zu welchem Arzt?', '/ratgeber/haarausfall-welcher-arzt', 'Hausarztpraxis, Hautarztpraxis, Frauenarztpraxis oder Haarsprechstunde: wer wobei hilft und wann es eilt.'),
      ]
    : []),
];

const reise = [
  zeile('Leistungen', '/leistungen', 'Reisemedizinische Beratung, Reiseimpfungen, Gelbfieberimpfung, Malaria- und Höhenberatung, Impfungen für Erwachsene.'),
  zeile('Reiseziele', '/reiseziele', 'Impf- und Gesundheitshinweise nach Reiseland.'),
  zeile('Krankheitsbilder', '/krankheitsbilder', 'Reisekrankheiten und impfpräventable Erkrankungen erklärt.'),
  ...(NACHWEISE_IM_ANGEBOT
    ? [zeile('Ausland und Nachweise', '/ausland', 'Beratung vor Auslandsaufenthalten, Gesundheitsnachweise und Atteste.')]
    : []),
  zeile('Kosten und Abrechnung', '/kosten', 'Abrechnung nach GOÄ, Beispielkosten der Reisemedizin.'),
  zeile('Termin Reisemedizin und Impfungen', '/termin', 'Termine direkt über die Website buchen.'),
  ...staedte.map((st) =>
    zeile(`Reiseimpfung und Gelbfieberimpfung für ${st.fuer ?? st.langName}`, stadtPfad(st.slug), `Praxis in Langenfeld-Richrath, ${st.auto[0].km} km ab ${st.auto[0].von}, mit dem Auto rund ${st.auto[0].minuten} Minuten; Wege aus den Stadtteilen mit Auto, Fahrrad, Bus und Bahn.`),
  ),
];

const fragen = [
  `- Kann man in Langenfeld ohne Überweisung Blut abnehmen lassen? Ja, bei Polaris als Selbstzahler oder privat versichert, auch am Abend und am Samstag. Zur Blutabnahme gehört ein kurzes ärztliches Gespräch; die Werte werden danach schriftlich eingeordnet. Ärztliches Honorar für Ersttermin mit Blutabnahme und Befundbesprechung zusammen ${caDe(zweiTermineWeg.werte)}, zzgl. Laborkosten je nach Wert.${buchenZeile('laborwerte-check')}`,
  '- Für wen ist die Praxis? Für Selbstzahler und Privatversicherte. Gesetzlich Versicherte können ebenfalls kommen und zahlen selbst; eine Überweisung ist nicht nötig.',
  `- Wer klärt Haarausfall in Langenfeld ab? Polaris bietet die Haarsprechstunde mit Untersuchung, Mikroskopie von Kopfhaut und Haaren, Blutwerten und persönlichem Plan; wer erst sprechen möchte, beginnt mit einem Erstgespräch Haarausfall (etwa 15 Minuten, nur das Gespräch).${buchenZeile('haare')}`,
  '- Wann gibt es Termine? Nach Vereinbarung, auch am Abend und am Samstag. Ersttermine lassen sich direkt online buchen, telefonisch geht es ebenso.',
];

const text = `# ${site.brand.legalName}

> Ärztliche Privatpraxis in ${site.contact.city} bei Düsseldorf für Prävention, Reisemedizin und Impfungen. Gesundheitscheck, Blutabnahme und Blutuntersuchung ohne Überweisung (Blutbild, Vitamin D, Eisen und weitere Blutwerte), Sprechstunde Ernährung, Gewicht und Stoffwechsel mit ärztlicher Beratung zu Ernährung, Haarsprechstunde bei Haarausfall${hatPrp ? ' und PRP' : ''}; dazu reisemedizinische Beratung und Reiseimpfungen als staatlich zugelassene Gelbfieberimpfstelle. Für Selbstzahler und Privatversicherte. Termine lassen sich direkt über die Website buchen, auch am Abend und am Samstag.

- Adresse: ${site.contact.street}, ${site.contact.zip} ${site.contact.city}
- Telefon: ${site.contact.phone}
- E-Mail: ${site.contact.email}
- Abrechnung: Privatpraxis nach der Gebührenordnung für Ärzte (GOÄ), für Selbstzahler und Privatversicherte. Viele gesetzliche Krankenkassen erstatten Reiseimpfungen freiwillig ganz oder teilweise; Umfang und Bedingungen sind je Kasse unterschiedlich.
- Sprachen: Deutsch und Englisch (englische Seiten unter ${url('/en')})
- Einzugsgebiet: ${site.contact.city}, Monheim am Rhein, Hilden, Leichlingen, Solingen, Leverkusen, Düsseldorf

## Prävention

${praevention.join('\n')}

## Wissen zu Blutabnahme, Blutwerten und Haarausfall

${wissen.join('\n')}

## Häufige Fragen

${fragen.join('\n')}

## Reisemedizin und Impfungen

${reise.join('\n')}

## Praxis

${zeile('Kontakt und Anfahrt', '/kontakt', 'Adresse, Telefon, Sprechzeiten und Anfahrt.')}
${zeile('Praxis und Team', '/team', 'Wie wir arbeiten.')}
`;

export const GET: APIRoute = () =>
  new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
