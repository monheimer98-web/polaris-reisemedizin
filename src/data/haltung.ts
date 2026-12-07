/**
 * Haltung der Praxis (07.12.2026, Nickis Wunsch): Zeit für das Gespräch, Sorgen ernst nehmen, Gesundheit
 * ist mehr als das Fehlen von Krankheit. Steht auf der Präventions-Startseite vor „So arbeiten wir“ und auf
 * „Die Praxis“ anstelle des früheren Absatzes „Dabei nehmen wir uns Zeit“ (dort ohne eigene Kachel „Zeit für Sie“).
 *
 * Zitat wörtlich aus der Präambel der WHO-Verfassung vom 22. Juli 1946:
 * - Deutsch: amtliche Übersetzung in der Systematischen Rechtssammlung der Schweiz, SR 0.810.1
 *   (fedlex.admin.ch, Stand 6. Juli 2026), am 07.12.2026 auf der Seite nachgelesen.
 * - Englisch: Originalwortlaut, who.int/about/governance/constitution, am 07.12.2026 nachgelesen.
 * Nicht aus dem Gedächtnis ändern; die oft zitierte Fassung „vollkommenen … Wohlbefindens“ ist nicht der
 * amtliche Text.
 */
import type { Localized } from './types';

export const haltung = {
  titel: { de: 'Zeit für Sie und Ihre Fragen', en: 'Time for you and your questions' } as Localized,
  text: {
    de: 'Wir hören zu und nehmen Ihre Sorgen ernst, auch die vermeintlich kleinen: wenn die Haare dünner werden, wenn Sie sich ständig müde fühlen oder wenn Sie einfach wissen möchten, wo Sie stehen. Für das Gespräch ist Zeit eingeplant, und am Ende überlegen wir gemeinsam, was Ihnen weiterhilft.',
    en: 'We listen and take your concerns seriously, including the seemingly small ones: when your hair is getting thinner, when you constantly feel tired, or when you simply want to know where you stand. Time for the conversation is planned in, and at the end we work out together what helps you.',
  } as Localized,
  zitat: {
    de: 'Die Gesundheit ist ein Zustand des vollständigen körperlichen, geistigen und sozialen Wohlergehens und nicht nur das Fehlen von Krankheit oder Gebrechen.',
    en: 'Health is a state of complete physical, mental and social well-being and not merely the absence of disease or infirmity.',
  } as Localized,
  quelle: {
    de: 'Verfassung der Weltgesundheitsorganisation (WHO) vom 22. Juli 1946, Präambel; amtliche deutsche Übersetzung, SR 0.810.1',
    en: 'Constitution of the World Health Organization (WHO), 22 July 1946, preamble',
  } as Localized,
  quelleUrl: {
    de: 'https://www.fedlex.admin.ch/eli/cc/1948/1015_1002_976/de',
    en: 'https://www.who.int/about/governance/constitution',
  } as Localized,
  nachsatz: {
    de: 'Gesundheit ist für uns, wie für die Weltgesundheitsorganisation, mehr als das Fehlen von Krankheit. Uns geht es deshalb nicht nur darum, Krankheiten zu erkennen, sondern auch darum, dass Sie wissen, wo Sie stehen und was Ihnen guttut.',
    en: 'Like the World Health Organization, we see health as more than the absence of illness. So we care not only about detecting disease, but also about you knowing where you stand and what does you good.',
  } as Localized,
};
