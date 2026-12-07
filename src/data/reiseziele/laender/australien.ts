/**
 * Länderseite Australien (DE/EN). Inhalte nach STIKO/DTG (Epid Bull 27/2026 inkl.
 * Ländertabellen, Stand WHO-Polio-Statement 11/2026), DTG-Malaria 2026
 * (Ländertabelle Stand 06/2026), Auswärtigem Amt (Stand 07.12.2026) sowie Angaben
 * australischer Gesundheitsbehörden (Gelbfieber-Einreiseregel, Japanische
 * Enzephalitis, Fledermaus-Lyssavirus, Diphtherie-Ausbruch 2026).
 * Bewusst ohne Präparatenamen (HWG). Einreise- und Ausbruchslagen ändern sich –
 * jährlich und anlassbezogen prüfen.
 */
import type { ClinicalPage } from '../../types';
import type { Source } from '../../sources';
import {
  entryRulesCallout, malariaLink, yellowFeverLink, rabiesLink, jeLink, planningSection,
} from '../laenderBausteine';

/** Neue, landesspezifische Quellen – zum Einpflegen in `sources.ts`. */
export const australienQuellen = {
  aaAustralien: {
    publisher: 'Auswärtiges Amt',
    title: {
      de: 'Australien: Reise- und Sicherheitshinweise (Abschnitt Gesundheit)',
      en: 'Australia: travel and safety information (health section)',
    },
    url: 'https://www.auswaertiges-amt.de/de/service/laender/australien-node/australiensicherheit-213920',
    retrieved: new Date('2026-12-07'),
  },
  cdcAustralien: {
    publisher: 'Centers for Disease Control and Prevention (CDC)',
    title: {
      de: 'Australien – Gesundheitsinformationen für Reisende',
      en: 'Australia – health information for travelers',
    },
    url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/australia',
    retrieved: new Date('2026-12-07'),
  },
  australienGelbfieberEinreise: {
    publisher: 'NSW Health (Gesundheitsbehörde von New South Wales, Australien)',
    title: {
      de: 'Gelbfieber: Impfnachweis bei der Einreise nach Australien',
      en: 'Yellow fever: vaccination certificate on arrival in Australia',
    },
    url: 'https://www.health.nsw.gov.au/immunisation/Pages/yellow_fever.aspx',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Nachweis ab einem Jahr nach Aufenthalt über Nacht oder länger in einem von Australien festgelegten Gelbfieber-Land innerhalb von sechs Tagen vor der Ankunft (Stand 01.06.2026).',
      en: 'Certificate required from one year of age after staying overnight or longer in a declared yellow fever country within six days before arrival (current as at 1 June 2026).',
    },
  },
  australienJapanischeEnzephalitis: {
    publisher: 'NSW Health (Gesundheitsbehörde von New South Wales, Australien)',
    title: {
      de: 'Japanische Enzephalitis: Lage und Erkrankungen in New South Wales',
      en: 'Japanese encephalitis virus: situation and cases in New South Wales',
    },
    url: 'https://www.health.nsw.gov.au/infectious/jev/',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Erkrankungen je Mückensaison seit 2021/22, darunter 2025/26 (Stand 13.01.2026).',
      en: 'Cases per mosquito season since 2021–22, including 2025–26 (current as at 13 January 2026).',
    },
  },
  australienFledermausLyssavirus: {
    publisher: 'NSW Health (Gesundheitsbehörde von New South Wales, Australien)',
    title: {
      de: 'Tollwut und Australisches Fledermaus-Lyssavirus – Faktenblatt',
      en: 'Rabies and Australian bat lyssavirus infection – fact sheet',
    },
    url: 'https://www.health.nsw.gov.au/Infectious/factsheets/Pages/rabies-australian-bat-lyssavirus-infection.aspx',
    retrieved: new Date('2026-12-07'),
  },
  australienDiphtherie2026: {
    publisher: 'NSW Health (Gesundheitsbehörde von New South Wales, Australien)',
    title: {
      de: 'Diphtherie-Ausbruch in Nord- und Zentralaustralien 2026',
      en: 'Northern and Central Australia diphtheria outbreak 2026',
    },
    url: 'https://www.health.nsw.gov.au/Infectious/factsheets/Pages/diphtheria-outbreak.aspx',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Betroffen: Northern Territory, Western Australia, South Australia und Queensland; Auffrischung bei Reisen in betroffene Gebiete, wenn die letzte Dosis mehr als fünf Jahre zurückliegt (Stand 24.07.2026).',
      en: 'Affected: Northern Territory, Western Australia, South Australia and Queensland; booster for travel to affected areas if the last dose was more than five years ago (current as at 24 July 2026).',
    },
  },
  healthdirectMurrayValley: {
    publisher: 'Healthdirect Australia',
    title: {
      de: 'Murray-Valley-Enzephalitis',
      en: 'Murray Valley encephalitis',
    },
    url: 'https://www.healthdirect.gov.au/murray-valley-encephalitis',
    retrieved: new Date('2026-12-07'),
  },
  /** Allgemeine Quelle, wird auch von der Mauritius-Seite referenziert. */
  whoMalariafreiLaender: {
    publisher: 'World Health Organization (WHO)',
    title: {
      de: 'Von der WHO als malariafrei zertifizierte Länder und Gebiete',
      en: 'Countries and territories certified malaria-free by WHO',
    },
    url: 'https://www.who.int/teams/global-malaria-programme/elimination/countries-and-territories-certified-malaria-free-by-who',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'U. a. Mauritius (1973) und Australien (1981).',
      en: 'Including Mauritius (1973) and Australia (1981).',
    },
  },
} satisfies Record<string, Source>;

export const australien: ClinicalPage = {
  meta: {
    title: { de: 'Impfungen für Australien', en: 'Travel vaccinations for Australia' },
    description: {
      de: 'Australien-Reise: Gelbfieber-Nachweis nach Afrika oder Südamerika, Japanische Enzephalitis und Dengue nach STIKO/DTG 2026 – keine Malaria. Beratung in Langenfeld.',
      en: 'Travelling to Australia: yellow fever proof after Africa or South America, Japanese encephalitis and dengue per STIKO/DTG 2026 – travel clinic in Langenfeld.',
    },
    eyebrow: { de: 'Reiseziel Ozeanien', en: 'Destination Oceania' },
    lead: {
      de: 'Australien reicht von Sydney und Melbourne über das Outback bis zum Great Barrier Reef und den Tropen im Norden. Malaria gibt es nicht, und bei direkter Einreise ist keine Impfung vorgeschrieben – je nach Route und Reisezeit sind aber einige sinnvoll. Hier finden Sie die Empfehlungen von STIKO und DTG (Stand Dezember 2026).',
      en: 'Australia stretches from Sydney and Melbourne through the Outback to the Great Barrier Reef and the tropical north. There is no malaria, and no vaccination is required when entering directly – but depending on your route and the season, several are advisable. Here are the STIKO and DTG recommendations (as of December 2026).',
    },
  },
  sections: [
    {
      id: 'einreise',
      heading: { de: 'Einreise: Gelbfieber-Nachweis', en: 'Entry: yellow fever certificate' },
      body: {
        de: [
          'Bei direkter Einreise aus Deutschland ist keine Impfung vorgeschrieben. Reisende ab einem Jahr, die sich in den sechs Tagen vor der Ankunft über Nacht oder länger in einem Gelbfieber-Land aufgehalten haben, müssen nach Angaben der australischen Gesundheitsbehörden eine Gelbfieberimpfung nachweisen. STIKO und das Auswärtige Amt nennen außerdem Umstiege von mehr als zwölf Stunden in einem Gelbfieber-Gebiet.',
          'Welche Länder gemeint sind, legt Australien in einer eigenen Liste fest; die Galápagos-Inseln zählen nicht dazu. Das betrifft vor allem Reisende, die vorher in Südamerika oder Afrika unterwegs waren, etwa auf einer Weltreise. In Australien selbst wird Gelbfieber nicht übertragen.',
        ],
        en: [
          'No vaccination is required when entering directly from Germany. According to the Australian health authorities, travellers aged one year and older who stayed overnight or longer in a yellow fever country within the six days before arrival must show proof of yellow fever vaccination. STIKO and the German Federal Foreign Office also mention layovers of more than twelve hours in a yellow fever area.',
          'Australia sets its own list of the countries concerned; the Galápagos Islands are not included. This mainly affects travellers who were previously in South America or Africa, for example on a round-the-world trip. Yellow fever is not transmitted in Australia itself.',
        ],
      },
      callout: entryRulesCallout,
      links: [yellowFeverLink],
    },
    {
      id: 'impfungen',
      heading: { de: 'Empfohlene Impfungen', en: 'Recommended vaccinations' },
      body: {
        de: [
          'Für alle Reisenden empfehlen STIKO und DTG aktuelle Standardimpfungen. Welche weiteren Impfungen sinnvoll sind, hängt von Region, Reisezeit, Dauer und Tätigkeit ab – etwa bei Work & Travel oder einem längeren Aufenthalt im tropischen Norden.',
        ],
        en: [
          'For all travellers, STIKO and DTG recommend up-to-date routine vaccinations. Which further vaccinations make sense depends on region, season, duration and activity – for example for a working holiday or a longer stay in the tropical north.',
        ],
      },
      list: {
        de: [
          'Standardimpfungen: Tetanus, Diphtherie, Keuchhusten, Polio und besonders Masern prüfen und bei Bedarf auffrischen. Zum Diphtherie-Ausbruch 2026 siehe unten. Im Abwasser wurde ein von Impfviren abgeleitetes Poliovirus nachgewiesen, zuletzt im April 2026; Erkrankungen sind nicht bekannt, und über die üblichen Empfehlungen hinaus ist nach der STIKO-Ländertabelle keine Auffrischung nötig.',
          'Hepatitis A: STIKO und DTG führen sie für Australien nicht auf; das Auswärtige Amt nennt sie unter den Reiseimpfungen. Geht die Reise weiter nach Südostasien, empfehlen STIKO und DTG sie dort allen Reisenden.',
          'Hepatitis B: nach individueller Einschätzung, etwa bei längeren Aufenthalten, Tattoos oder Piercings, medizinischen Eingriffen oder neuen Sexualkontakten.',
          'Japanische Enzephalitis: STIKO und DTG nennen die äußeren Torres-Strait-Inseln, die Tiwi-Inseln und weite Teile des Festlands; übertragen wird vor allem von November bis Mai. Seit 2022 gab es Erkrankungen auch in New South Wales, Queensland, Victoria und South Australia, auch in der Saison 2025/26. Empfohlen vor allem bei Aufenthalten über vier Wochen in der Übertragungszeit, wiederholten Reisen, Ausbrüchen und absehbaren Aufenthalten nahe Reisfeldern oder Schweinehaltung – auch außerhalb ländlicher Gebiete.',
          'Tollwut: Australien gilt nach STIKO und DTG als frei von Tollwut bei Hunden; eine vorbeugende Impfung wird nicht routinemäßig empfohlen. Fledermäuse und Flughunde können aber ein tollwutähnliches Virus übertragen (siehe unten). Wer absehbar mit ihnen umgeht, etwa als Freiwillige oder Freiwilliger in einer Wildtierstation, sollte die vorbeugende Impfung besprechen – das empfehlen auch die australischen Gesundheitsbehörden.',
          'Dengue und Chikungunya: Impfung nur in bestimmten Situationen – gegen Dengue etwa nach einer früheren, im Labor nachgewiesenen Dengue-Infektion bei Reisen in den tropischen Norden. Der in Europa zugelassene Dengue-Impfstoff ist nach Angaben des Auswärtigen Amts in Australien weder zugelassen noch erhältlich. Das klären wir in der Beratung.',
          'Meningokokken: Die Impfungen gegen Meningokokken ACWY und B gehören in Australien zum normalen Impfprogramm; für Schule oder Studium kann ein Nachweis verlangt werden.',
        ],
        en: [
          'Routine vaccinations: check tetanus, diphtheria, whooping cough, polio and especially measles, and boost if needed. For the 2026 diphtheria outbreak, see below. A vaccine-derived poliovirus was detected in wastewater, most recently in April 2026; no cases of illness are known, and according to the STIKO country table no booster is needed beyond the usual recommendations.',
          'Hepatitis A: STIKO and DTG do not list it for Australia; the German Federal Foreign Office includes it among travel vaccinations. If your trip continues to Southeast Asia, STIKO and DTG recommend it there for all travellers.',
          'Hepatitis B: based on individual assessment, for example for longer stays, tattoos or piercings, medical procedures or new sexual contacts.',
          'Japanese encephalitis: STIKO and DTG name the outer Torres Strait Islands, the Tiwi Islands and large parts of the mainland; transmission mainly from November to May. Since 2022 there have also been cases in New South Wales, Queensland, Victoria and South Australia, including in the 2025–26 season. Recommended mainly for stays of more than four weeks during the transmission season, repeated trips, outbreaks and foreseeable stays near rice fields or pig farming – including outside rural areas.',
          'Rabies: according to STIKO and DTG, Australia is considered free of rabies in dogs; pre-exposure vaccination is not routinely recommended. Bats and flying foxes can, however, transmit a rabies-like virus (see below). Anyone who will foreseeably handle them, for example as a volunteer at a wildlife rescue centre, should discuss pre-exposure vaccination – the Australian health authorities also recommend this.',
          'Dengue and chikungunya: vaccination only in specific situations – against dengue, for example, after a previous laboratory-confirmed dengue infection when travelling to the tropical north. According to the German Federal Foreign Office, the dengue vaccine authorised in Europe is neither authorised nor available in Australia. We clarify this in the consultation.',
          'Meningococcal disease: vaccinations against meningococcal ACWY and B are part of the normal vaccination programme in Australia; proof may be required for school or university.',
        ],
      },
      links: [jeLink, rabiesLink, { label: { de: 'Hepatitis B', en: 'Hepatitis B' }, path: '/krankheitsbilder/hepatitis-b' }],
    },
    {
      id: 'malaria',
      heading: { de: 'Malaria', en: 'Malaria' },
      body: {
        de: [
          'Australien ist malariafrei: Die WHO hat das Land 1981 als frei von Malaria zertifiziert, und auch nach den DTG-Empfehlungen 2026 besteht kein Malariarisiko. Eine vorbeugende Tabletteneinnahme oder ein Notfallmedikament ist nicht nötig.',
        ],
        en: [
          'Australia is malaria-free: WHO certified the country as free of malaria in 1981, and according to the DTG recommendations 2026 there is no malaria risk either. Neither preventive tablets nor an emergency standby treatment is needed.',
        ],
      },
      list: {
        de: [
          'Einzelne eingeschleppte Malariafälle können vorkommen.',
          'Mückenschutz bleibt wichtig – wegen Dengue im tropischen Norden, Ross-River-Fieber und Japanischer Enzephalitis.',
          'Wer Australien mit einem Malariagebiet kombiniert, etwa Papua-Neuguinea, den Salomonen oder Teilen Indonesiens, braucht für diesen Reiseabschnitt eine eigene Malaria-Beratung.',
        ],
        en: [
          'Isolated imported malaria cases can occur.',
          'Mosquito protection is still important – because of dengue in the tropical north, Ross River fever and Japanese encephalitis.',
          'If you combine Australia with a malaria area, such as Papua New Guinea, the Solomon Islands or parts of Indonesia, you need separate malaria advice for that part of the trip.',
        ],
      },
      callout: {
        variant: 'caution',
        title: { de: 'Fieber nach der Reise', en: 'Fever after the trip' },
        text: {
          de: 'Fieber während der Reise oder in den Wochen danach sollte ärztlich abgeklärt werden – in Australien vor allem wegen Dengue und anderer von Mücken übertragener Viren. Weisen Sie dabei auf Ihre Reise hin. Waren Sie zusätzlich in einem Malariagebiet, muss Fieber sofort abgeklärt werden.',
          en: 'Fever during the trip or in the weeks afterwards should be checked by a doctor – in Australia mainly because of dengue and other mosquito-borne viruses. Mention your trip. If you were also in a malaria area, fever must be checked immediately.',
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
          'Dengue: im tropischen Norden, vor allem von Dezember bis Juni; übertragen von tag- und dämmerungsaktiven Mücken. Mückenschutz auch tagsüber.',
          'Ross-River-Fieber ist in Australien weit verbreitet – landesweit, besonders im tropischen Queensland, im Northern Territory und in Western Australia. Es verursacht Fieber, Ausschlag und teils monatelange Gelenkschmerzen. Seltener, aber teils schwer verläuft die Murray-Valley-Enzephalitis. Gegen beide gibt es keine Impfung.',
          'Fledermaus-Lyssavirus: Jede Fledermaus und jeder Flughund in Australien kann ein tollwutähnliches Virus tragen; die Erkrankung verläuft meist tödlich, seit 1996 sind vier Fälle bei Menschen bekannt. Fledermäuse nicht anfassen, auch keine verletzten. Nach einem Biss oder Kratzer die Wunde sofort mindestens 15 Minuten mit Seife und Wasser auswaschen und noch am selben Tag ärztliche Hilfe suchen.',
          'Diphtherie: 2026 gab es in Nord- und Zentralaustralien – im Northern Territory, in Western Australia, South Australia und Queensland – einen großen Diphtherie-Ausbruch, vor allem in abgelegenen Gemeinden; die Fallzahlen gingen zuletzt zurück. Die australischen Gesundheitsbehörden raten bei Reisen in betroffene Gebiete zu einer Auffrischung, wenn die letzte mehr als fünf Jahre zurückliegt.',
          'Melioidose im Norden und Leptospirose, vor allem von Dezember bis Juni in Queensland und Victoria: Kontakt mit stehendem Wasser, Schlamm und Hochwasser meiden und Hautwunden sorgfältig reinigen und abdecken.',
          'Quallen: Von Oktober bis Juni kommen an flachen Sandstränden der Nordküste zwischen Broome und Gladstone Seewespen vor, an der Nord- und Ostküste auch die sehr kleinen Irukandji-Quallen. Ein Kontakt kann lebensbedrohlich sein – Warnhinweise und Badeverbote beachten.',
          'Schlangen, Spinnen, Krokodile und Haie: Verletzungen sind selten, aber möglich. Warnschilder beachten und nach einem Biss sofort ärztliche Hilfe holen.',
        ],
        en: [
          'Dengue: in the tropical north, mainly from December to June; transmitted by mosquitoes that bite during the day and at dusk. Mosquito protection during the day as well.',
          'Ross River fever is widespread in Australia – nationwide, especially in tropical Queensland, the Northern Territory and Western Australia. It causes fever, a rash and joint pain that can last for months. Murray Valley encephalitis is rarer but can be severe. There is no vaccine against either.',
          'Bat lyssavirus: any bat or flying fox in Australia can carry a rabies-like virus; the illness is usually fatal, and four human cases have been recorded since 1996. Do not touch bats, not even injured ones. After a bite or scratch, wash the wound immediately with soap and water for at least 15 minutes and seek medical help the same day.',
          'Diphtheria: in 2026 northern and central Australia – the Northern Territory, Western Australia, South Australia and Queensland – saw a large diphtheria outbreak, mainly in remote communities; case numbers have recently declined. The Australian health authorities advise a booster for travel to affected areas if the last dose was more than five years ago.',
          'Melioidosis in the north and leptospirosis, mainly from December to June in Queensland and Victoria: avoid contact with standing water, mud and floodwater, and clean and cover skin wounds carefully.',
          'Jellyfish: from October to June, box jellyfish occur on shallow sandy beaches of the northern coast between Broome and Gladstone, and the tiny Irukandji jellyfish on the northern and eastern coasts. Contact can be life-threatening – follow warning signs and swimming bans.',
          'Snakes, spiders, crocodiles and sharks: injuries are rare but possible. Follow warning signs and seek medical help immediately after a bite.',
        ],
      },
      links: [{ label: { de: 'Dengue', en: 'Dengue' }, path: '/krankheitsbilder/dengue' }],
    },
    {
      id: 'reisetipps',
      heading: { de: 'Tipps für unterwegs', en: 'Tips for your trip' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Medikamente: bei der Einreise angeben, in der Originalverpackung im Handgepäck mitführen und ein ärztliches Rezept auf Englisch dabeihaben. Ohne Sondergenehmigung ist höchstens ein Vorrat für drei Monate erlaubt.',
          'Medizinische Versorgung: gut, aber auch im Notfall mit Wartezeiten; private Kliniken haben meist keine Notaufnahme. Eine Auslandsreisekrankenversicherung mit Rücktransport für den gesamten Aufenthalt abschließen – gerade bei Work & Travel.',
          'Outback: Strecken bei Polizei, Tankstellen oder Läden angeben, viel Wasser und Sonnenschutz mitnehmen und Anstrengungen in der Mittagshitze meiden. Mobilfunk fehlt oft, ein Satellitentelefon ist sinnvoll; mehrfach sind Wandernde an Austrocknung und Hitzschlag gestorben.',
          'Straßenverkehr: Linksverkehr. Auf langen Überlandfahrten Müdigkeit und Tiere auf der Straße, etwa Kängurus, nicht unterschätzen; Hilfe kann in abgelegenen Gebieten Stunden dauern.',
          'Buschfeuer, Hochwasser und Wirbelstürme: Buschfeuer vor allem im Sommer im Süden und Osten, tropische Wirbelstürme von November bis April im Norden, Starkregen das ganze Jahr – Warnungen und Anweisungen der Behörden befolgen.',
        ],
        en: [
          'Medicines: declare them on arrival, carry them in their original packaging in your hand luggage and have a doctor\'s prescription in English with you. Without a special permit, no more than a three-month supply is allowed.',
          'Medical care: good, but with waiting times even in emergencies; private clinics usually have no emergency department. Take out travel health insurance that covers repatriation for your entire stay – especially for a working holiday.',
          'Outback: register your route with the police, petrol stations or shops, carry plenty of water and sun protection and avoid exertion in the midday heat. There is often no mobile coverage, so a satellite phone is sensible; several hikers have died of dehydration and heatstroke.',
          'Road traffic: Australia drives on the left. On long country drives, do not underestimate fatigue and animals on the road such as kangaroos; help can take hours to arrive in remote areas.',
          'Bushfires, floods and cyclones: bushfires mainly in summer in the south and east, tropical cyclones in the north from November to April, heavy rain all year round – follow warnings and instructions from the authorities.',
        ],
      },
      links: [
        { label: { de: 'Allgemeine Reisetipps', en: 'General travel tips' }, path: '/reisetipps' },
        { label: { de: 'Reiseapotheke – Checkliste', en: 'Travel first-aid kit – checklist' }, path: '/reiseapotheke' },
      ],
    },
    planningSection({
      de: 'Die Impfung gegen Japanische Enzephalitis braucht zwei Termine im Abstand von vier Wochen; für Erwachsene bis 65 Jahre ist auch ein Schnellschema mit sieben Tagen Abstand möglich. Für Work & Travel, Schule oder Studium bringen Sie am besten Ihren Impfpass und die Anforderungen der Schule oder Hochschule mit.',
      en: 'Vaccination against Japanese encephalitis needs two appointments four weeks apart; for adults up to 65, an accelerated schedule with seven days between doses is also possible. For a working holiday, school or university, it is best to bring your vaccination record and the requirements of your school or university.',
    }),
  ],
  faq: [
    {
      q: { de: 'Brauche ich für Australien eine Gelbfieberimpfung?', en: 'Do I need a yellow fever vaccination for Australia?' },
      a: {
        de: 'Bei direkter Einreise aus Deutschland nicht. Ein Nachweis ist ab einem Jahr nötig, wenn Sie sich in den sechs Tagen vor der Ankunft in einem Gelbfieber-Land aufgehalten haben – etwa nach einer Reise durch Südamerika oder Afrika. Maßgeblich sind die Einreisevorschriften des Ziellandes.',
        en: 'Not when entering directly from Germany. Proof is required from one year of age if you stayed in a yellow fever country within the six days before arrival – for example after travelling through South America or Africa. The entry requirements of the destination country apply.',
      },
    },
    {
      q: { de: 'Welche Impfungen sind für Work & Travel in Australien sinnvoll?', en: 'Which vaccinations make sense for a working holiday in Australia?' },
      a: {
        de: 'Grundlage sind aktuelle Standardimpfungen, besonders gegen Masern und Diphtherie. Je nach Region, Jahreszeit und Tätigkeit prüfen wir Hepatitis B und Japanische Enzephalitis, bei einer Weiterreise nach Asien auch weitere Impfungen. Für Schule oder Studium kann ein Nachweis über die Meningokokken-Impfung verlangt werden.',
        en: 'The basis is up-to-date routine vaccinations, especially against measles and diphtheria. Depending on region, season and work, we check hepatitis B and Japanese encephalitis, and further vaccinations if you travel on to Asia. Proof of meningococcal vaccination may be required for school or university.',
      },
    },
    {
      q: { de: 'Gibt es in Australien Malaria oder Tollwut?', en: 'Is there malaria or rabies in Australia?' },
      a: {
        de: 'Malaria nicht: Die WHO hat Australien 1981 als malariafrei zertifiziert. Auch Tollwut bei Hunden gibt es nicht. Fledermäuse und Flughunde können aber ein tollwutähnliches Virus übertragen – fassen Sie sie deshalb nicht an und suchen Sie nach einem Biss oder Kratzer sofort ärztliche Hilfe.',
        en: 'No malaria: WHO certified Australia as malaria-free in 1981. There is no rabies in dogs either. Bats and flying foxes can, however, transmit a rabies-like virus – so do not touch them, and seek medical help immediately after a bite or scratch.',
      },
    },
  ],
  sourceIds: [
    'stikoReise2026', 'stikoReiseLaender2026', 'dtgReiseimpfungen2026', 'dtgMalariaLaender2026', 'dtgMalaria2026',
    'aaAustralien', 'cdcAustralien', 'australienGelbfieberEinreise', 'australienJapanischeEnzephalitis',
    'australienFledermausLyssavirus', 'australienDiphtherie2026', 'healthdirectMurrayValley',
    'whoMalariafreiLaender', 'whoYellowFeverCountries',
  ],
  lastReviewed: new Date('2026-12-07'),
  related: [
    { label: { de: 'Australien, Neuseeland & Pazifik', en: 'Australia, New Zealand & the Pacific' }, path: '/reiseziele/ozeanien' },
    { label: { de: 'Bali & Indonesien', en: 'Bali & Indonesia' }, path: '/reiseziele/asien/indonesien-bali' },
  ],
};
