/**
 * Länderseite Mauritius (DE/EN). Inhalte nach STIKO/DTG (Epid Bull 27/2026 inkl.
 * Ländertabellen, Stand WHO-Polio-Statement 11/2026), DTG-Malaria 2026
 * (Ländertabelle Stand 06/2026), Auswärtigem Amt (Stand 07.12.2026) sowie den
 * Gelbfieber-Einreiseregeln der Regierung von Mauritius. Bewusst ohne
 * Präparatenamen (HWG). Einreise- und Ausbruchslagen ändern sich – jährlich und
 * anlassbezogen prüfen.
 *
 * Hinweis Tollwut: Die STIKO-Ländertabelle führt für Mauritius „hohes Risiko für
 * Tollwut bei Hunden“; die Gesundheitsbehörden von Mauritius, NaTHNaC (UK) und
 * CDC melden dagegen keine Tollwut auf der Insel. Die Seite nennt deshalb beides,
 * ohne die Risikostufe zu wiederholen – bei der nächsten Tabellen-Ausgabe prüfen.
 */
import type { ClinicalPage } from '../../types';
import type { Source } from '../../sources';
import {
  malariaLink, yellowFeverLink, rabiesLink, typhoidLink, planningSection,
} from '../laenderBausteine';

/** Neue, landesspezifische Quellen – zum Einpflegen in `sources.ts`. */
export const mauritiusQuellen = {
  aaMauritius: {
    publisher: 'Auswärtiges Amt',
    title: {
      de: 'Mauritius: Reise- und Sicherheitshinweise (Abschnitt Gesundheit)',
      en: 'Mauritius: travel and safety information (health section)',
    },
    url: 'https://www.auswaertiges-amt.de/de/service/laender/mauritius-node/mauritiussicherheit-206994',
    retrieved: new Date('2026-12-07'),
  },
  mauritiusGesundheitshinweise: {
    publisher: 'Regierung der Republik Mauritius (Government of Mauritius)',
    title: {
      de: 'Gesundheitshinweise für Reisende, u. a. Gelbfieber-Impfnachweis',
      en: 'Health advice for travellers, including the yellow fever vaccination certificate',
    },
    url: 'https://govmu.org/EN/infoservices/healthandmedicalservices/Pages/healthadvice.aspx',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Nachweis für Reisende ab einem Jahr aus Gelbfieber-Gebieten; eigene Länderliste; Zertifikat gültig ab zehn Tagen nach der Impfung. Zur Tollwut: „No Rabies in Mauritius“.',
      en: 'Certificate required for travellers over one year of age coming from yellow fever areas; own list of countries; certificate valid from ten days after vaccination. On rabies: “No Rabies in Mauritius”.',
    },
  },
  mauritiusHochkommissionLondon: {
    publisher: 'Hochkommission der Republik Mauritius in London',
    title: {
      de: 'Nützliche Informationen für Reisende (Gelbfieber, Transit)',
      en: 'Useful information for travellers (yellow fever, transit)',
    },
    url: 'https://mauritius-london.govmu.org/Pages/Quick%20Links/Useful-Information.aspx',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Nachweis auch nach mehr als zwölf Stunden Transit auf einem Flughafen in einem Land mit Gelbfieber-Risiko.',
      en: 'Certificate also required after more than twelve hours in transit at an airport in a country with yellow fever risk.',
    },
  },
  nathnacMauritius: {
    publisher: 'National Travel Health Network and Centre (NaTHNaC), Vereinigtes Königreich',
    title: {
      de: 'Mauritius – Länderinformationen für Reisende (TravelHealthPro)',
      en: 'Mauritius – country information for travellers (TravelHealthPro)',
    },
    url: 'https://travelhealthpro.org.uk/country/145/mauritius',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Chikungunya-Ausbruch 2026 (6.675 bestätigte Fälle bis 12.07.2026), Bilharziose-Risiko sehr gering, keine Tollwut gemeldet.',
      en: 'Chikungunya outbreak 2026 (6,675 confirmed cases by 12 July 2026), very low schistosomiasis risk, no rabies reported.',
    },
  },
  ecdcChikungunyaMauritius2026: {
    publisher: 'European Centre for Disease Prevention and Control (ECDC)',
    title: {
      de: 'Chikungunya weltweit – Lage-Update mit Angaben zu Mauritius (26.11.2026)',
      en: 'Chikungunya virus disease worldwide – update including Mauritius (26 November 2026)',
    },
    url: 'https://www.ecdc.europa.eu/en/epipulse_event/2155',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Seit Januar 2026 insgesamt 6.929 Fälle auf Mauritius und Rodrigues (Daten bis 31.10.2026).',
      en: 'A total of 6,929 cases on Mauritius and Rodrigues since January 2026 (data up to 31 October 2026).',
    },
  },
  cdcMauritius: {
    publisher: 'Centers for Disease Control and Prevention (CDC)',
    title: {
      de: 'Mauritius – Gesundheitsinformationen für Reisende',
      en: 'Mauritius – health information for travelers',
    },
    url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/mauritius',
    retrieved: new Date('2026-12-07'),
  },
} satisfies Record<string, Source>;

export const mauritius: ClinicalPage = {
  meta: {
    title: { de: 'Impfungen für Mauritius', en: 'Travel vaccinations for Mauritius' },
    description: {
      de: 'Mauritius-Reise: Hepatitis A, Typhus, Dengue- und Chikungunya-Schutz nach STIKO/DTG 2026, Gelbfieber-Nachweis nach Safari – keine Malaria. Beratung in Langenfeld.',
      en: 'Travelling to Mauritius: hepatitis A, typhoid, dengue and chikungunya per STIKO/DTG 2026, yellow fever proof after safaris – no malaria. Travel clinic in Langenfeld.',
    },
    eyebrow: { de: 'Reiseziel Afrika', en: 'Destination Africa' },
    lead: {
      de: 'Mauritius verbindet Lagunen und Korallenriffe mit dem grünen Hochland im Inneren und lässt sich gut mit Réunion, den Seychellen oder einer Safari verbinden. Malaria gibt es nicht – wichtig sind Mückenschutz, Hygiene und nach einer Safari der Gelbfieber-Nachweis. Hier finden Sie die Empfehlungen von STIKO und DTG (Stand Dezember 2026).',
      en: 'Mauritius combines lagoons and coral reefs with the green highlands inland and is easy to combine with Réunion, the Seychelles or a safari. There is no malaria – what matters is mosquito protection, hygiene and, after a safari, proof of yellow fever vaccination. Here are the STIKO and DTG recommendations (as of December 2026).',
    },
  },
  sections: [
    {
      id: 'einreise',
      heading: { de: 'Einreise: Gelbfieber-Nachweis', en: 'Entry: yellow fever certificate' },
      body: {
        de: [
          'Bei direkter Einreise aus Deutschland ist keine Impfung vorgeschrieben. Nach Angaben der Regierung von Mauritius brauchen Reisende ab einem Jahr, die aus einem Gelbfieber-Gebiet kommen, einen Nachweis der Gelbfieberimpfung. Die Hochkommission von Mauritius nennt außerdem Umstiege von mehr als zwölf Stunden auf einem Flughafen in einem solchen Land.',
          'Mauritius führt dafür eine eigene Länderliste. Darauf stehen unter anderem Kenia, Tansania, Sambia, Uganda, Ruanda und Äthiopien sowie Brasilien, Kolumbien und Peru. Gültig ist der Nachweis ab dem zehnten Tag nach der Impfung. In Mauritius selbst wird Gelbfieber nicht übertragen.',
          'Alle Flugreisenden müssen vor dem Abflug das „All in One Travel Form“ ausfüllen. Wer in den 21 Tagen vor der Einreise in der Demokratischen Republik Kongo oder im Südsudan war, darf wegen der Ebola-Ausbrüche derzeit nicht einreisen, nach Angaben des Auswärtigen Amts auch nicht im Transit; Ausnahmen gibt es nur für wenige Gruppen (Stand: 7. Dezember 2026).',
        ],
        en: [
          'No vaccination is required when entering directly from Germany. According to the Government of Mauritius, travellers aged one year and older who arrive from a yellow fever area must show proof of yellow fever vaccination. The Mauritius High Commission also mentions layovers of more than twelve hours at an airport in such a country.',
          'Mauritius keeps its own list of countries for this. It includes Kenya, Tanzania, Zambia, Uganda, Rwanda and Ethiopia as well as Brazil, Colombia and Peru, among others. The certificate is valid from the tenth day after vaccination. Yellow fever is not transmitted in Mauritius itself.',
          'All air travellers must complete the "All in One Travel Form" before departure. Anyone who was in the Democratic Republic of the Congo or South Sudan in the 21 days before arrival is currently not allowed to enter because of the Ebola outbreaks, according to the German Federal Foreign Office not even in transit; there are exceptions only for a few groups (as of 7 December 2026).',
        ],
      },
      callout: {
        variant: 'important',
        title: { de: 'Safari und Strand', en: 'Safari and beach' },
        text: {
          de: 'Viele verbinden Mauritius mit einer Safari in Kenia oder Tansania. Danach ist der Gelbfieber-Nachweis Pflicht – auch bei einem Umstieg von mehr als zwölf Stunden in einem dieser Länder. Maßgeblich sind die Einreisevorschriften des Ziellandes; prüfen Sie vor der Abreise die aktuellen Hinweise des Auswärtigen Amts.',
          en: 'Many travellers combine Mauritius with a safari in Kenya or Tanzania. Afterwards, proof of yellow fever vaccination is mandatory – also after a layover of more than twelve hours in one of these countries. The entry requirements of the destination country apply; check the current advice of the German Federal Foreign Office before departure.',
        },
      },
      links: [yellowFeverLink, { label: { de: 'Gelbfieber', en: 'Yellow fever' }, path: '/krankheitsbilder/gelbfieber' }],
    },
    {
      id: 'impfungen',
      heading: { de: 'Empfohlene Impfungen', en: 'Recommended vaccinations' },
      body: {
        de: [
          'Für alle Reisenden empfehlen STIKO und DTG aktuelle Standardimpfungen und die Impfung gegen Hepatitis A. Welche weiteren Impfungen sinnvoll sind, hängt von Reisestil, Dauer und Gesundheit ab.',
        ],
        en: [
          'For all travellers, STIKO and DTG recommend up-to-date routine vaccinations and vaccination against hepatitis A. Which further vaccinations make sense depends on travel style, duration and health.',
        ],
      },
      list: {
        de: [
          'Standardimpfungen: Tetanus, Diphtherie, Keuchhusten, Polio und besonders Masern prüfen und bei Bedarf auffrischen.',
          'Hepatitis A: für alle Reisenden empfohlen.',
          'Typhus: bei einfachen Reisebedingungen, längeren Aufenthalten oder Besuchen bei Familie und Freunden.',
          'Hepatitis B: nach individueller Einschätzung, etwa bei längeren Aufenthalten, Tattoos oder Piercings, medizinischen Eingriffen oder neuen Sexualkontakten.',
          'Tollwut: STIKO und DTG führen die vorbeugende Tollwutimpfung für Mauritius unter den Impfungen bei reisebedingtem Risiko auf. Die Gesundheitsbehörden von Mauritius melden dagegen keine Tollwut auf der Insel. Ob die Impfung für Ihre Reise sinnvoll ist – etwa bei einer Weiterreise nach Madagaskar –, klären wir in der Beratung.',
          'Chikungunya: Die Impfung empfehlen STIKO und DTG ab zwölf Jahren bei Reisen in ein Gebiet mit aktuellem Ausbruch sowie bei längeren Aufenthalten, wenn ein erhöhtes Risiko für schwere Verläufe besteht, etwa ab 60 Jahren. Mauritius hatte 2026 einen großen Ausbruch (siehe unten).',
          'Dengue: Impfung nur in bestimmten Situationen, vor allem nach einer früheren, im Labor nachgewiesenen Dengue-Infektion. Das klären wir in der Beratung.',
        ],
        en: [
          'Routine vaccinations: check tetanus, diphtheria, whooping cough, polio and especially measles, and boost if needed.',
          'Hepatitis A: recommended for all travellers.',
          'Typhoid: for basic travel conditions, longer stays or visits to family and friends.',
          'Hepatitis B: based on individual assessment, for example for longer stays, tattoos or piercings, medical procedures or new sexual contacts.',
          'Rabies: STIKO and DTG list pre-exposure rabies vaccination for Mauritius among the vaccinations for travel-related risk. The Mauritian health authorities, on the other hand, report no rabies on the island. We clarify in the consultation whether vaccination makes sense for your trip – for example if you travel on to Madagascar.',
          'Chikungunya: STIKO and DTG recommend vaccination from the age of twelve when travelling to an area with a current outbreak, and for longer stays if there is a higher risk of severe illness, for example from the age of 60. Mauritius had a large outbreak in 2026 (see below).',
          'Dengue: vaccination only in specific situations, mainly after a previous laboratory-confirmed dengue infection. We clarify this in the consultation.',
        ],
      },
      links: [typhoidLink, rabiesLink, { label: { de: 'Hepatitis A', en: 'Hepatitis A' }, path: '/krankheitsbilder/hepatitis-a' }],
    },
    {
      id: 'malaria',
      heading: { de: 'Malaria', en: 'Malaria' },
      body: {
        de: [
          'Mauritius ist malariafrei: Die WHO hat das Land 1973 als frei von Malaria zertifiziert, und auch nach den DTG-Empfehlungen 2026 besteht kein Malariarisiko. Eine vorbeugende Tabletteneinnahme oder ein Notfallmedikament ist nicht nötig.',
        ],
        en: [
          'Mauritius is malaria-free: WHO certified the country as free of malaria in 1973, and according to the DTG recommendations 2026 there is no malaria risk either. Neither preventive tablets nor an emergency standby treatment is needed.',
        ],
      },
      list: {
        de: [
          'Einzelne eingeschleppte Malariafälle können vorkommen.',
          'Mückenschutz bleibt wichtig – wegen Dengue und Chikungunya, tagsüber wie nachts.',
          'Wer Mauritius mit einem Malariagebiet kombiniert, etwa Madagaskar, den Komoren oder einer Safari in Ostafrika, braucht für diesen Reiseabschnitt eine eigene Malaria-Beratung. Für Réunion und die Seychellen nennt die DTG kein Malariarisiko.',
        ],
        en: [
          'Isolated imported malaria cases can occur.',
          'Mosquito protection is still important – because of dengue and chikungunya, during the day as well as at night.',
          'If you combine Mauritius with a malaria area, such as Madagascar, the Comoros or a safari in East Africa, you need separate malaria advice for that part of the trip. For Réunion and the Seychelles, DTG lists no malaria risk.',
        ],
      },
      callout: {
        variant: 'caution',
        title: { de: 'Fieber nach der Reise', en: 'Fever after the trip' },
        text: {
          de: 'Fieber während der Reise oder in den Wochen danach sollte ärztlich abgeklärt werden – auf Mauritius vor allem wegen Dengue und Chikungunya. Weisen Sie dabei auf Ihre Reise hin. Waren Sie zusätzlich in einem Malariagebiet, etwa auf Safari, muss Fieber sofort abgeklärt werden.',
          en: 'Fever during the trip or in the weeks afterwards should be checked by a doctor – in Mauritius mainly because of dengue and chikungunya. Mention your trip. If you were also in a malaria area, for example on safari, fever must be checked immediately.',
        },
      },
      links: [malariaLink],
    },
    {
      id: 'risiken',
      heading: { de: 'Weitere Gesundheitsrisiken', en: 'Other health risks' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Chikungunya: 2026 gab es auf Mauritius einen großen Ausbruch mit bis Ende Oktober knapp 7.000 gemeldeten Fällen, die meisten davon bis zum Sommer. Die Krankheit wird von tagaktiven Mücken übertragen und kann lange anhaltende Gelenkschmerzen verursachen.',
          'Dengue kann nach Angaben des Auswärtigen Amts das ganze Jahr im ganzen Land auftreten. Mückenschutz auch tagsüber.',
          'Reisedurchfall, Hepatitis A und E sowie Typhus: auf Trinkwasser- und Lebensmittelhygiene achten.',
          'Leptospirose und – sehr selten – Bilharziose: nicht in Süßwasser wie Flüssen, Teichen oder Becken unter Wasserfällen baden und stehende Gewässer meiden. Meerwasser und gechlorte Pools gelten bei Bilharziose als unbedenklich.',
          'Ciguatera: Fischvergiftung durch natürliche Giftstoffe in Meeresfischen. Das Auswärtige Amt rät zur Vorsicht bei Fisch und Meeresfrüchten.',
          'Tierbisse: Biss- oder Kratzwunden, auch durch Hunde oder Fledermäuse, sofort mindestens 15 Minuten mit Seife und Wasser auswaschen und ärztlich ansehen lassen.',
          'Sonne: starke UV-Strahlung – Haut und Augen schützen.',
        ],
        en: [
          'Chikungunya: in 2026 Mauritius had a large outbreak with almost 7,000 reported cases by the end of October, most of them by the summer. The disease is transmitted by day-biting mosquitoes and can cause long-lasting joint pain.',
          'According to the German Federal Foreign Office, dengue can occur all year round throughout the country. Mosquito protection during the day as well.',
          "Travellers' diarrhoea, hepatitis A and E, and typhoid: pay attention to drinking water and food hygiene.",
          'Leptospirosis and – very rarely – schistosomiasis (bilharzia): do not bathe in fresh water such as rivers, ponds or pools below waterfalls, and avoid standing water. Sea water and chlorinated pools are considered safe with regard to schistosomiasis.',
          'Ciguatera: fish poisoning caused by natural toxins in sea fish. The German Federal Foreign Office advises caution with fish and seafood.',
          'Animal bites: wash any bite or scratch wound, including from dogs or bats, immediately with soap and water for at least 15 minutes and have it seen by a doctor.',
          'Sun: strong UV radiation – protect your skin and eyes.',
        ],
      },
      links: [
        { label: { de: 'Chikungunya', en: 'Chikungunya' }, path: '/krankheitsbilder/chikungunya' },
        { label: { de: 'Dengue', en: 'Dengue' }, path: '/krankheitsbilder/dengue' },
      ],
    },
    {
      id: 'reisetipps',
      heading: { de: 'Tipps für unterwegs', en: 'Tips for your trip' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Baden und Schnorcheln: Entlang der Küste gibt es starke, wechselnde Strömungen; an Riffen und außerhalb markierter Badezonen kam es zu tödlichen Unfällen, auch mit Schnellbooten. Nur an markierten Stränden baden, nur zu zweit schnorcheln oder tauchen und vor dem Tauchen die Tauchtauglichkeit ärztlich prüfen lassen.',
          'Steinfische können im flachen Wasser, im Sand, zwischen Felsen und am Riff verborgen sein – am Strand und im Wasser Badeschuhe tragen.',
          'Medikamente: Die Einfuhr einiger Arzneimittel ist verboten, darunter Substitutionsmittel. Regelmäßig benötigte Medikamente in ausreichender Menge mitnehmen, bei Bedarf mit einer ärztlichen Bescheinigung auf Englisch.',
          'Medizinische Versorgung: nach Angaben des Auswärtigen Amts ausreichend. Eine Auslandsreisekrankenversicherung mit Rücktransport abschließen.',
          'Straßenverkehr: Linksverkehr, außerhalb der Orte oft schmale und unübersichtliche Straßen, frei laufende Hunde sowie Rad- und Motorradfahrer ohne ausreichendes Licht in der Nacht. Die Promillegrenze liegt bei 0,2; für einen Mietwagen ist zusätzlich zum deutschen ein internationaler Führerschein nötig.',
          'Zyklone: vor allem von November bis Mai, mit Überschwemmungen und Erdrutschen – Sturmwarnungen beachten.',
        ],
        en: [
          'Swimming and snorkelling: there are strong, changing currents along the coast; fatal accidents have occurred at reefs and outside marked swimming zones, including with speedboats. Only swim at marked beaches, only snorkel or dive with a partner, and have your fitness to dive checked by a doctor before diving.',
          'Stonefish can hide in shallow water, in sand, between rocks and on the reef – wear water shoes on the beach and in the water.',
          'Medicines: importing some medicines is prohibited, including opioid substitution medicines. Bring enough of any medicines you take regularly, if necessary with a doctor\'s certificate in English.',
          'Medical care: adequate according to the German Federal Foreign Office. Take out travel health insurance that covers repatriation.',
          'Road traffic: Mauritius drives on the left; outside towns roads are often narrow with poor visibility, dogs roam freely, and cyclists and motorcyclists ride at night without adequate lights. The blood alcohol limit is 0.2 per mille; to hire a car you need an international driving permit in addition to your German licence.',
          'Cyclones: mainly from November to May, with flooding and landslides – follow storm warnings.',
        ],
      },
      links: [
        { label: { de: 'Allgemeine Reisetipps', en: 'General travel tips' }, path: '/reisetipps' },
        { label: { de: 'Reiseapotheke – Checkliste', en: 'Travel first-aid kit – checklist' }, path: '/reiseapotheke' },
      ],
    },
    planningSection({
      de: 'Wer Mauritius mit einer Safari in Kenia oder Tansania verbindet, braucht die Gelbfieberimpfung mindestens zehn Tage vor der Ankunft und für die Safari eine Malaria-Beratung – planen Sie dafür etwas Vorlauf ein.',
      en: 'If you combine Mauritius with a safari in Kenya or Tanzania, you need yellow fever vaccination at least ten days before arrival and malaria advice for the safari – allow some lead time.',
    }),
  ],
  faq: [
    {
      q: { de: 'Brauche ich für Mauritius eine Gelbfieberimpfung?', en: 'Do I need a yellow fever vaccination for Mauritius?' },
      a: {
        de: 'Bei direkter Einreise aus Deutschland nicht. Wer ab einem Jahr aus einem Land kommt, das Mauritius als Gelbfieber-Gebiet führt – etwa nach einer Safari in Kenia oder Tansania –, braucht einen Nachweis. Maßgeblich sind die Einreisevorschriften des Ziellandes.',
        en: 'Not when entering directly from Germany. Anyone aged one year or older arriving from a country that Mauritius lists as a yellow fever area – for example after a safari in Kenya or Tanzania – needs proof. The entry requirements of the destination country apply.',
      },
    },
    {
      q: { de: 'Gibt es auf Mauritius Malaria?', en: 'Is there malaria in Mauritius?' },
      a: {
        de: 'Nein. Die WHO hat Mauritius 1973 als malariafrei zertifiziert; nach den DTG-Empfehlungen 2026 besteht kein Malariarisiko. Malaria-Tabletten sind deshalb nicht nötig – Mückenschutz wegen Dengue und Chikungunya aber schon.',
        en: 'No. WHO certified Mauritius as malaria-free in 1973; according to the DTG recommendations 2026 there is no malaria risk. Malaria tablets are therefore not needed – mosquito protection against dengue and chikungunya is, however.',
      },
    },
    {
      q: { de: 'Ist eine Impfung gegen Chikungunya für Mauritius sinnvoll?', en: 'Does chikungunya vaccination make sense for Mauritius?' },
      a: {
        de: 'STIKO und DTG empfehlen die Impfung ab zwölf Jahren bei Reisen in ein Gebiet mit aktuellem Ausbruch sowie bei längeren Aufenthalten, wenn ein erhöhtes Risiko für schwere Verläufe besteht, etwa ab 60 Jahren. Mauritius hatte 2026 einen großen Ausbruch. Ob die Impfung für Sie sinnvoll ist, besprechen wir anhand der aktuellen Lage in der Beratung.',
        en: 'STIKO and DTG recommend vaccination from the age of twelve when travelling to an area with a current outbreak, and for longer stays if there is a higher risk of severe illness, for example from the age of 60. Mauritius had a large outbreak in 2026. We discuss in the consultation, based on the current situation, whether vaccination makes sense for you.',
      },
    },
  ],
  // whoMalariafreiLaender ist in australien.ts (australienQuellen) definiert.
  sourceIds: [
    'stikoReise2026', 'stikoReiseLaender2026', 'dtgReiseimpfungen2026', 'dtgMalariaLaender2026', 'dtgMalaria2026',
    'aaMauritius', 'mauritiusGesundheitshinweise', 'mauritiusHochkommissionLondon', 'nathnacMauritius', 'cdcMauritius',
    'ecdcChikungunyaMauritius2026', 'whoMalariafreiLaender',
  ],
  lastReviewed: new Date('2026-12-07'),
  related: [
    { label: { de: 'Afrika südlich der Sahara', en: 'Sub-Saharan Africa' }, path: '/reiseziele/afrika' },
    { label: { de: 'Kenia', en: 'Kenya' }, path: '/reiseziele/afrika/kenia' },
    { label: { de: 'Tansania & Sansibar', en: 'Tanzania & Zanzibar' }, path: '/reiseziele/afrika/tansania-sansibar' },
  ],
};
