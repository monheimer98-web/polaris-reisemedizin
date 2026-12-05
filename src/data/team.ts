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
      de: 'Eine ärztliche Privatpraxis mit einem klaren Anspruch: Zeit für Sie, eine gründliche Untersuchung und Empfehlungen, die Sie verstehen. In der Reisemedizin und bei Impfungen genauso wie beim Gesundheitscheck, bei Ihren Blutwerten und in der Haarsprechstunde.',
      en: 'A private medical practice with one clear standard: time for you, a thorough examination and recommendations you understand. In travel medicine and vaccinations just as in the health check-up, your blood values and the hair consultation.',
    },
  },
  intro: {
    de: [
      'Polaris ist eine Privatpraxis für Prävention, Reisemedizin und Impfungen in Langenfeld. Wir beraten Sie vor Fernreisen, führen die empfohlenen und vorgeschriebenen Impfungen durch und stellen die erforderlichen Nachweise aus, darunter den internationalen Impfnachweis für Gelbfieber. Und wir kümmern uns um Ihre Gesundheit im Alltag: mit dem Gesundheitscheck, der Bestimmung und Besprechung Ihrer Blutwerte, der Sprechstunde zu Ernährung, Gewicht und Stoffwechsel und der Haarsprechstunde.',
      'Dabei nehmen wir uns Zeit: Sie sollen in Ruhe fragen können und am Ende genau wissen, was Ihre Werte bedeuten, welche Impfungen und Vorkehrungen für Ihre Reise sinnvoll sind und was der nächste Schritt ist. Das Wichtigste geben wir Ihnen schriftlich mit, zum Beispiel Ihren Impfplan oder Ihren Befundbericht.',
    ],
    en: [
      'Polaris is a private practice for prevention, travel medicine and vaccinations in Langenfeld. We advise you ahead of long-distance trips, administer the recommended and required vaccinations and issue the necessary certificates, including the international certificate for yellow fever. And we look after your everyday health: with the health check-up, blood tests and a personal discussion of your values, the consultation on nutrition, weight and metabolism, and the hair consultation.',
      'We take our time: you should be able to ask your questions calmly and leave knowing exactly what your values mean, which vaccinations and precautions make sense for your trip, and what the next step is. You take the essentials home in writing, for example your vaccination plan or your written report.',
    ],
  },
  teamHeading: {
    de: 'Ihr Arzt',
    en: 'Your physician',
  },
  teamLead: {
    de: 'Beratung, Untersuchung, Aufklärung und jede Empfehlung erfolgen ärztlich. Um Ihre Termine und einen reibungslosen Ablauf kümmert sich unser Praxisteam.',
    en: 'Advice, examination, informed consent and every recommendation are handled by the physician. Our practice team looks after your appointments and a smooth visit.',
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
        de: 'Unsere Empfehlungen stützen sich auf anerkannte Fachquellen: in der Reisemedizin auf RKI/STIKO, WHO, das Paul-Ehrlich-Institut, die DTG und das Auswärtige Amt, in der Prävention auf die Leitlinien der medizinischen Fachgesellschaften. Jede Fachseite nennt ihre Quellen samt Stand.',
        en: 'Our recommendations draw on recognised professional sources: in travel medicine the RKI/STIKO, the WHO, the Paul-Ehrlich-Institut, the DTG and the Federal Foreign Office, in prevention the guidelines of the medical societies. Every specialist page states its sources and their status.',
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
      title: { de: 'Zeit für Sie', en: 'Time for you' },
      text: {
        de: 'Wir nehmen uns Zeit für eine persönliche Beratung: für Ihre Reiseroute und die Saison genauso wie für Ihre Blutwerte, Ihre Vorgeschichte und Ihre Fragen.',
        en: 'We take time for a personal consultation: for your route and the season just as for your blood values, your medical history and your questions.',
      },
    },
    {
      icon: 'globe',
      title: { de: 'Verständlich und zweisprachig', en: 'Clear and bilingual' },
      text: {
        de: 'Wir beraten auf Deutsch und Englisch und erklären medizinische Sachverhalte sachlich und nachvollziehbar. Befunde erhalten Sie schriftlich und so erklärt, dass Sie damit etwas anfangen können.',
        en: 'We advise in German and English and explain medical matters factually and understandably. You receive results in writing, explained so that you can act on them.',
      },
    },
  ],
  practiceHeading: {
    de: 'Über die Praxis',
    en: 'About the practice',
  },
  practiceBody: {
    de: [
      'Bei uns sollen Sie sich vom ersten Moment an gut aufgehoben fühlen. Wir beraten sorgfältig und unabhängig und richten jede Empfehlung an Ihnen aus: an Ihrer Reise, Ihren Werten und Ihren Zielen.',
      'Die Praxis ist als Gelbfieberimpfstelle staatlich zugelassen und führt Reiseimpfungen wie die Gelbfieber- und die FSME-Impfung durch. In der Prävention bieten wir den Gesundheitscheck, den Laborwerte-Check mit Blutabnahme ohne Überweisung, die Sprechstunde zu Ernährung, Gewicht und Stoffwechsel und die Haarsprechstunde an. Termine buchen Sie online, telefonisch oder per E-Mail, auch abends und samstags; die persönliche Beratung findet in Ruhe vor Ort statt.',
    ],
    en: [
      'From the very first moment, you should feel in good hands with us. We advise carefully and independently and tailor every recommendation to you: your trip, your values and your goals.',
      'The practice is licensed as a state-authorised yellow fever vaccination centre and provides travel vaccinations such as the yellow fever and TBE vaccination. In prevention we offer the health check-up, the lab check with a blood sample without referral, the consultation on nutrition, weight and metabolism, and the hair consultation. You can book appointments online, by phone or email, including evenings and Saturdays; the personal consultation takes place, unhurried, on site.',
    ],
  },
};
