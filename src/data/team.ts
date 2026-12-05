/**
 * Inhalte der „Über uns / Team"-Seite.
 *
 * Bewusst KEINE ClinicalPage: Die Seite trifft keine belegpflichtigen
 * medizinischen Aussagen, sondern stellt Praxis und Ärzt:innen vor. Die
 * personenbezogenen Daten (Namen, Rollen, Kurzvita) stammen zentral aus
 * `site.team`; hier liegen nur die redaktionellen Rahmentexte. Der
 * Markenname wird NICHT hartkodiert – in der Komponente kommt er aus
 * `site.brand`, damit ein Marken-Tausch eine Einzeiländerung bleibt.
 */
import type { Localized } from './types';

/** Icon-Variante für die Grundsatz-Karten („Unser Ansatz"). */
export type TeamValueIcon = 'book' | 'shield' | 'calendar' | 'globe';

export interface TeamValue {
  icon: TeamValueIcon;
  title: Localized;
  text: Localized;
}

export interface TeamPage {
  meta: {
    title: Localized;
    description: Localized;
    eyebrow: Localized;
    lead: Localized;
  };
  /** Einleitende Absätze. */
  intro: Localized<string[]>;
  teamHeading: Localized;
  teamLead: Localized;
  valuesHeading: Localized;
  valuesLead: Localized;
  values: TeamValue[];
  practiceHeading: Localized;
  practiceBody: Localized<string[]>;
}

export const teamPage: TeamPage = {
  meta: {
    title: {
      de: 'Die Praxis',
      en: 'Our practice',
    },
    description: {
      de: 'Lernen Sie unsere Privatpraxis für Prävention, Reisemedizin und Impfungen kennen – mit ärztlicher Beratung auf Grundlage gesicherter Fachquellen.',
      en: 'Get to know our private practice for prevention, travel medicine and vaccinations – with medical advice grounded in trusted professional sources.',
    },
    eyebrow: {
      de: 'Über uns',
      en: 'About us',
    },
    lead: {
      de: 'Eine Privatpraxis in Langenfeld für Reisemedizin, Impfungen und Prävention. Wir nehmen uns Zeit für Ihre Fragen, und was wir besprechen, bekommen Sie schriftlich mit.',
      en: 'A private practice in Langenfeld for travel medicine, vaccinations and preventive care. We take time for your questions, and you take home in writing what we discuss.',
    },
  },
  intro: {
    de: [
      'Wir beraten Sie vor Reisen, führen die empfohlenen und vorgeschriebenen Impfungen durch und stellen die erforderlichen Nachweise aus, darunter den internationalen Impfnachweis für Gelbfieber. Dazu kommt die Prävention: Blutabnahme und Blutwerte ohne Überweisung, der Gesundheitscheck, die Sprechstunde zu Ernährung, Gewicht und Stoffwechsel und die Haarsprechstunde.',
      'Dabei nehmen wir uns Zeit: Sie sollen in Ruhe fragen können und am Ende genau wissen, was für Sie sinnvoll ist. Das Ergebnis halten wir schriftlich fest, als Impf- und Reiseplan, Befundbericht oder Behandlungsplan.',
    ],
    en: [
      'We advise you before you travel, administer the recommended and required vaccinations and issue the necessary certificates, including the international certificate for yellow fever. We also offer preventive care: blood tests without a referral, the health check-up, the consultation on nutrition, weight and metabolism, and the hair consultation.',
      'We take our time: you should be able to ask your questions calmly and leave knowing exactly what makes sense for you. We record the result in writing, as a vaccination and travel plan, a results report or a treatment plan.',
    ],
  },
  teamHeading: {
    de: 'Ihr Arzt',
    en: 'Your physician',
  },
  teamLead: {
    de: 'Beratung, Untersuchung und Aufklärung erfolgen ärztlich. Um Ihre Termine und einen reibungslosen Ablauf kümmert sich unser Praxisteam.',
    en: 'Advice, examination and informed consent are handled by a physician. Our practice team looks after your appointments and a smooth visit.',
  },
  valuesHeading: {
    de: 'Unser Ansatz',
    en: 'Our approach',
  },
  valuesLead: {
    de: 'Vier Grundsätze prägen unsere Arbeit.',
    en: 'Four principles shape our work.',
  },
  values: [
    {
      icon: 'book',
      title: { de: 'Auf gesicherten Quellen', en: 'Based on trusted sources' },
      text: {
        de: 'Unsere Empfehlungen stützen sich auf RKI/STIKO, WHO, das Paul-Ehrlich-Institut, die DTG und das Auswärtige Amt. Jede Fachseite nennt ihre Quellen samt Stand.',
        en: 'Our recommendations draw on the RKI/STIKO, the WHO, the Paul-Ehrlich-Institut, the DTG and the Federal Foreign Office. Every specialist page states its sources and their status.',
      },
    },
    {
      icon: 'shield',
      title: { de: 'Zugelassene Gelbfieberimpfstelle', en: 'Authorised yellow-fever centre' },
      text: {
        de: 'Als staatlich zugelassene Gelbfieberimpfstelle dürfen wir die Gelbfieberimpfung durchführen und den international gültigen Impfnachweis ausstellen.',
        en: 'As a state-authorised yellow fever vaccination centre, we may administer the yellow fever vaccination and issue the internationally valid certificate.',
      },
    },
    {
      icon: 'calendar',
      title: { de: 'Zeit für Ihr Anliegen', en: 'Time for your concern' },
      text: {
        de: 'Jeder Termin hat eine feste Dauer. Wir beraten Sie persönlich und berücksichtigen Ihre gesundheitliche Situation, vor einer Reise auch Route und Saison.',
        en: 'Every appointment has a fixed length. We advise you personally and consider your state of health and, before a trip, your route and the season.',
      },
    },
    {
      icon: 'globe',
      title: { de: 'Verständlich und zweisprachig', en: 'Clear and bilingual' },
      text: {
        de: 'Wir beraten auf Deutsch und Englisch und erklären medizinische Sachverhalte sachlich und nachvollziehbar.',
        en: 'We advise in German and English and explain medical matters factually and understandably.',
      },
    },
  ],
  practiceHeading: {
    de: 'Über die Praxis',
    en: 'About the practice',
  },
  practiceBody: {
    de: [
      'Bei uns sollen Sie sich vom ersten Moment an gut aufgehoben fühlen. Wir beraten sorgfältig und unabhängig und richten jede Empfehlung an Ihrer persönlichen Situation aus.',
      'Die Praxis ist als Gelbfieberimpfstelle staatlich zugelassen. Termine buchen Sie online, telefonisch oder per E-Mail, auch für den Abend oder den Samstag. Als Privatpraxis rechnen wir nach der Gebührenordnung für Ärzte ab; was ein Termin kostet, erfahren Sie vorher.',
    ],
    en: [
      'From the very first moment, you should feel in good hands with us. We advise carefully and independently and tailor every recommendation to your personal situation.',
      'The practice is licensed as a state-authorised yellow fever vaccination centre. You can book appointments online, by phone or email, also for the evening or Saturday. As a private practice we bill under the German fee schedule for doctors; you learn what an appointment costs beforehand.',
    ],
  },
};
