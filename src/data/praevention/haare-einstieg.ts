/**
 * Gemeinsame Einstiegstexte Haare (07.12.2026, Leitsitzung nach Nickis Wunsch „sofort abholen“):
 * Haarausfall bei Frauen und bei Männern mit den häufigen Ursachen, der Satz zum Erstgespräch und der
 * kurze Ablauf. Stehen gleich auf der Haar-Zielseite der Anzeigen (/praevention/haarausfall-abklaeren)
 * und auf der Seite Haarsprechstunde (/praevention/haare). Hier nichts zu PRP: Die Zielseite darf die
 * Behandlung nicht nennen. Medizinische Aussagen wie im Abschnitt „Ursachen“ der Haar-Seite und im
 * Ratgeber „Haarausfall: Ursachen“; Nicki liest sie gegen (Liste in Entscheidungen/Website-2026-12).
 */
import type { Localized } from '../types';

export const haarFrauen: { titel: Localized; text: Localized } = {
  titel: { de: 'Haarausfall bei Frauen', en: 'Hair loss in women' },
  text: {
    de: 'Bei Frauen wird das Haar meist am Scheitel lichter, langsam über Jahre, während der Haaransatz an der Stirn oft erhalten bleibt. Das ist häufig erblich bedingt, und in den Wechseljahren verändert sich das Haar bei vielen Frauen zusätzlich. Fallen dagegen über Wochen am ganzen Kopf mehr Haare aus, liegt der Auslöser oft zwei bis drei Monate zurück, etwa ein Infekt, eine Geburt, eine strenge Diät oder eine belastende Zeit; nicht selten sind auch ein leerer Eisenspeicher oder die Schilddrüse beteiligt.',
    en: 'In women, the hair usually thins at the parting, slowly over years, while the hairline at the forehead often stays. This is often hereditary, and during menopause the hair changes for many women as well. If, on the other hand, more hair falls out all over the head for weeks, the trigger often lies two to three months back, such as an infection, childbirth, a strict diet or a stressful time; empty iron stores or the thyroid are not infrequently involved too.',
  },
};

export const haarMaenner: { titel: Localized; text: Localized } = {
  titel: { de: 'Haarausfall bei Männern', en: 'Hair loss in men' },
  text: {
    de: 'Bei Männern ist der erblich bedingte Haarausfall am häufigsten: Die Stirn weicht an den Seiten zurück, später wird der Oberkopf lichter, langsam über Jahre. Je früher die Ursache feststeht, desto mehr Möglichkeiten gibt es. Fallen dagegen plötzlich am ganzen Kopf viele Haare aus, steckt oft etwas anderes dahinter, zum Beispiel ein Infekt, eine belastende Zeit oder ein Medikament.',
    en: 'In men, hereditary hair loss is the most common form: the hairline recedes at the temples, later the crown thins, slowly over years. The earlier the cause is clear, the more options there are. If, on the other hand, a lot of hair suddenly falls out all over the head, something else is often behind it, for example an infection, a stressful time or a medication.',
  },
};

/** Ein Satz, der die Sorge ernst nimmt (Einstieg der Zielseite). */
export const haarSorge: Localized = {
  de: 'Wenn die Haare dünner werden, belastet das. Wir nehmen Ihre Sorge ernst, nehmen uns Zeit und suchen mit Ihnen nach der Ursache.',
  en: 'When your hair gets thinner, it weighs on you. We take your concern seriously, take our time and look for the cause together with you.',
};

/** Was im Erstgespräch passiert (Nickis Worte: besprechen, was möglich ist, zusammen entscheiden). */
export const haarErstgespraech: Localized = {
  de: '15 Minuten nur für Ihre Fragen, ohne Untersuchung. Wir besprechen, was bei Ihnen dahinterstecken kann und was möglich ist, und entscheiden zusammen, was wir uns ansehen.',
  en: '15 minutes just for your questions, without an examination. We discuss what may be behind it in your case and what is possible, and decide together what we look at.',
};

/**
 * Kurzer Ablauf (Baustein „So läuft es ab“), gleich auf Zielseite und Haar-Seite.
 * Nicki 07.12.2026: Hauptweg ist die Haarsprechstunde; das Erstgespräch ist die ruhige zweite
 * Möglichkeit für alle, die erst reden möchten, nie die erste oder größere Wahl.
 */
export const haarKurzAblauf: [Localized, Localized, Localized] = [
  {
    de: 'Die Haarsprechstunde, auch abends oder samstags. Wenn Sie erst reden möchten, zuerst das Erstgespräch, 15 Minuten nur für Ihre Fragen.',
    en: 'The hair consultation, also in the evening or on Saturdays. If you would like to talk first, start with the first conversation, 15 minutes just for your questions.',
  },
  {
    de: 'In der Haarsprechstunde untersuchen wir Kopfhaut und Haare unter dem Mikroskop und nehmen Blut ab, etwa 30 Minuten.',
    en: 'In the hair consultation we examine scalp and hair under the microscope and take a blood sample, about 30 minutes.',
  },
  {
    de: 'Etwa eine Woche nach der Haarsprechstunde besprechen wir den Befund. Ihren Behandlungsplan bekommen Sie schriftlich.',
    en: 'About a week after the hair consultation we discuss the findings. You receive your treatment plan in writing.',
  },
];

/** Buchungsknöpfe überall gleich: Haarsprechstunde als Hauptknopf, Erstgespräch als Textlink. */
export const haarKnoepfe = {
  sprechstunde: { art: 'pv-haare', label: { de: 'Haarsprechstunde buchen', en: 'Book the hair consultation' } as Localized },
  erstgespraech: { art: 'pv-haare-erst', label: { de: 'Noch unsicher? Erstgespräch buchen', en: 'Not sure yet? Book the first conversation' } as Localized },
};
