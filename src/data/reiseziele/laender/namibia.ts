/**
 * Länderseite Namibia (DE/EN). Inhalte nach STIKO/DTG (Epid Bull 27/2026 inkl.
 * Ländertabellen, Stand WHO-Polio-Statement 11/2026), DTG-Malaria 2026
 * (Ländertabelle Stand 06/2026), Auswärtigem Amt (Stand 07.12.2026), CDC sowie
 * TravelHealthPro (NaTHNaC) zur Tollwut bei Robben. Bewusst ohne Präparatenamen
 * (HWG); Malaria-Vorbeugung nur als „vorbeugende Tabletteneinnahme" bzw.
 * „Notfallmedikament" beschrieben.
 * Einreise- und Ausbruchslagen ändern sich – jährlich und anlassbezogen prüfen.
 */
import type { ClinicalPage } from '../../types';
import type { Source } from '../../sources';
import {
  entryRulesCallout, feverCallout, malariaLink, yellowFeverLink, rabiesLink, typhoidLink, planningSection,
} from '../laenderBausteine';

/** Neue, landesspezifische Quellen – zum Einpflegen in `sources.ts`. */
export const namibiaQuellen = {
  aaNamibia: {
    publisher: 'Auswärtiges Amt',
    title: {
      de: 'Namibia: Reise- und Sicherheitshinweise (Abschnitt Gesundheit)',
      en: 'Namibia: travel and safety information (health section)',
    },
    url: 'https://www.auswaertiges-amt.de/de/service/laender/namibia-node/namibiasicherheit-208314',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Malaria-Gebiete nach DTG 2026, Polio-Nachweis (cVDPV2), Tollwut-Impfstoff und Immunglobulin im Land nicht oder nur sehr begrenzt erhältlich, Bilharziose im Norden, Zeckenbissfieber.',
      en: 'Malaria areas as per DTG 2026, polio detection (cVDPV2), rabies vaccine and immunoglobulin not or only very sparingly available in the country, schistosomiasis in the north, tick bite fever.',
    },
  },
  cdcNamibia: {
    publisher: 'Centers for Disease Control and Prevention (CDC)',
    title: {
      de: 'Namibia – Gesundheitsinformationen für Reisende',
      en: 'Namibia – health information for travelers',
    },
    url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/namibia',
    retrieved: new Date('2026-12-07'),
  },
  nathnacTollwutRobbenNamibia: {
    publisher: 'National Travel Health Network and Centre (NaTHNaC), TravelHealthPro',
    title: {
      de: 'Tollwut in Namibia und Südafrika – Ausbruchsmeldungen (Juni 2025 und Juli 2026)',
      en: 'Rabies in Namibia and South Africa – outbreak updates (June 2025 and July 2026)',
    },
    url: 'https://travelhealthpro.org.uk/updates.php?base=4702',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Erster bestätigter Fall bei einer Kap-Pelzrobbe in Namibia im Juni 2025 (Lagune von Walvis Bay); seit 2024 mehr als 100 bestätigte Fälle bei Robben in Südafrika und Namibia (Stand 24.07.2026).',
      en: 'First confirmed case in a Cape fur seal in Namibia in June 2025 (Walvis Bay Lagoon); more than 100 confirmed cases in seals in South Africa and Namibia since 2024 (as of 24 July 2026).',
    },
  },
} satisfies Record<string, Source>;

export const namibia: ClinicalPage = {
  meta: {
    title: { de: 'Impfungen für Namibia', en: 'Travel vaccinations for Namibia' },
    description: {
      de: 'Namibia und Etosha: Malaria im Norden nach DTG 2026, Gelbfieber-Regeln und empfohlene Impfungen nach STIKO/DTG – reisemedizinische Beratung in Langenfeld.',
      en: 'Namibia and Etosha: malaria in the north per DTG 2026, yellow fever rules and recommended vaccinations per STIKO/DTG – travel medicine consultation in Langenfeld.',
    },
    eyebrow: { de: 'Reiseziel Afrika', en: 'Destination Africa' },
    lead: {
      de: 'Die Dünen von Sossusvlei, Swakopmund an der Küste, Safari in Etosha und der Caprivi-Streifen im Nordosten: Namibia vereint malariafreie Regionen im Süden und an der Küste mit Malariagebieten im Norden. Bei direkter Einreise aus Deutschland ist keine Impfung vorgeschrieben – sinnvoll sind aber einige. Hier finden Sie die Empfehlungen von STIKO und DTG (Stand Dezember 2026).',
      en: 'The dunes of Sossusvlei, Swakopmund on the coast, a safari in Etosha and the Caprivi Strip in the north-east: Namibia combines malaria-free regions in the south and on the coast with malaria areas in the north. No vaccination is required when entering directly from Germany – but several are advisable. Here are the STIKO and DTG recommendations (as of December 2026).',
    },
  },
  sections: [
    {
      id: 'einreise',
      heading: { de: 'Einreise: Gelbfieber-Nachweis', en: 'Entry: yellow fever certificate' },
      body: {
        de: [
          'Bei direkter Einreise aus Deutschland ist keine Impfung vorgeschrieben. Wer aus einem Gelbfieber-Gebiet einreist oder dort mehr als zwölf Stunden im Transit war, muss ab einem Alter von neun Monaten eine Gelbfieberimpfung nachweisen.',
          'Das betrifft zum Beispiel Reisende, die Namibia mit dem Nachbarland Angola oder einer Safari in Kenia oder Uganda verbinden oder beim Umsteigen mehr als zwölf Stunden in Äthiopien verbringen. Geimpft wird nur in einer staatlich zugelassenen Gelbfieber-Impfstelle; die Impfung muss mindestens zehn Tage vor der Ankunft erfolgen. Das Zertifikat gilt lebenslang.',
          'In Namibia selbst wird Gelbfieber nicht übertragen; eine Impfung zum eigenen Schutz ist deshalb nicht nötig.',
        ],
        en: [
          'No vaccination is required when entering directly from Germany. Travellers aged nine months and older who arrive from a yellow fever area, or who spent more than twelve hours in transit there, must show proof of yellow fever vaccination.',
          'This applies, for example, to travellers who combine Namibia with neighbouring Angola or a safari in Kenya or Uganda, or who spend more than twelve hours in Ethiopia while changing planes. Vaccination is only given at a state-authorised yellow fever vaccination centre and must be given at least ten days before arrival. The certificate is valid for life.',
          'Yellow fever is not transmitted in Namibia itself, so vaccination for your own protection is not needed.',
        ],
      },
      callout: entryRulesCallout,
      links: [yellowFeverLink, { label: { de: 'Gelbfieber', en: 'Yellow fever' }, path: '/krankheitsbilder/gelbfieber' }],
    },
    {
      id: 'impfungen',
      heading: { de: 'Empfohlene Impfungen', en: 'Recommended vaccinations' },
      body: {
        de: ['Für alle Reisenden empfehlen STIKO und DTG aktuelle Standardimpfungen, Hepatitis A und einen vollständigen Polio-Schutz. Welche weiteren Impfungen sinnvoll sind, hängt von Reisestil, Dauer und Aktivitäten ab:'],
        en: ['For all travellers, STIKO and DTG recommend up-to-date routine vaccinations, hepatitis A and complete polio protection. Which further vaccinations make sense depends on travel style, duration and activities:'],
      },
      list: {
        de: [
          'Standardimpfungen: Tetanus, Diphtherie, Keuchhusten und besonders Masern prüfen und bei Bedarf auffrischen.',
          'Hepatitis A: für alle Reisenden.',
          'Polio: In Namibia wurden zuletzt Polioviren nachgewiesen. Empfohlen ist ein vollständiger, aufgefrischter Schutz. Bei Aufenthalten über vier Wochen empfiehlt die WHO, dass die letzte Polio-Impfung vier Wochen bis zwölf Monate vor der Ausreise aus Namibia liegt und im Internationalen Impfausweis eingetragen ist.',
          'Typhus: bei einfachen Reisebedingungen, längeren Aufenthalten oder Besuchen bei Familie und Freunden.',
          'Hepatitis B: nach individueller Einschätzung, etwa bei längeren Aufenthalten, medizinischen Eingriffen, Tattoos oder Piercings oder neuen Sexualkontakten.',
          'Tollwut: STIKO und DTG stufen das Risiko durch Hunde als moderat ein. Nach Angaben des Auswärtigen Amts sind Impfstoff und Immunglobulin für die Behandlung nach einem Biss in Namibia nicht oder nur sehr begrenzt erhältlich. Vorbeugend geimpft wird bei Aufenthalten über vier Wochen oder wiederholten Reisen, wenn zusätzlich die Versorgung nach einem Biss vor Ort nicht gesichert ist, einfache Reisebedingungen bestehen oder Aktivitäten mit erhöhtem Risiko für Tierkontakte geplant sind (etwa Radfahren, Joggen oder Selbstfahrer-Touren mit Camping); bei Kindern großzügig. Wer absehbar mit Wildtieren umgeht – zum Beispiel als Volunteer auf einer Wildtierstation –, sollte die Impfung unabhängig von der Reisedauer besprechen.',
          'Dengue und Chikungunya: Impfung nur in bestimmten Situationen – gegen Dengue etwa nach einer früheren, im Labor nachgewiesenen Dengue-Infektion, gegen Chikungunya bei aktuellen Ausbrüchen oder bei längeren Aufenthalten mit erhöhtem Risiko für schwere Verläufe, etwa ab 60 Jahren. Das klären wir in der Beratung.',
          'Meningokokken und Cholera: nach Angaben des Auswärtigen Amts in der Regel nicht nötig.',
        ],
        en: [
          'Routine vaccinations: check tetanus, diphtheria, whooping cough and especially measles, and boost if needed.',
          'Hepatitis A: for all travellers.',
          'Polio: poliovirus has recently been detected in Namibia. Complete, boosted protection is recommended. For stays of more than four weeks, the WHO recommends that the last polio dose be given four weeks to twelve months before you leave Namibia and recorded in the international certificate of vaccination.',
          'Typhoid: for basic travel conditions, longer stays or visits to family and friends.',
          'Hepatitis B: based on individual assessment, for example for longer stays, medical procedures, tattoos or piercings, or new sexual contacts.',
          'Rabies: STIKO and DTG rate the risk from dogs as moderate. According to the German Federal Foreign Office, vaccine and immunoglobulin for treatment after a bite are not available in Namibia or only to a very limited extent. Pre-exposure vaccination is given for stays of more than four weeks or repeated trips if, in addition, care after a bite is not assured locally, travel conditions are basic or activities with a higher risk of animal contact are planned (such as cycling, jogging or self-drive camping tours); generously for children. Anyone who will foreseeably handle wild animals – for example as a volunteer at a wildlife sanctuary – should discuss vaccination regardless of trip length.',
          'Dengue and chikungunya: vaccination only in specific situations – against dengue, for example, after a previous laboratory-confirmed dengue infection; against chikungunya during current outbreaks or for longer stays with a higher risk of severe illness, for example from the age of 60. We clarify this in the consultation.',
          'Meningococcal and cholera vaccination: according to the German Federal Foreign Office, usually not needed.',
        ],
      },
      links: [rabiesLink, typhoidLink, { label: { de: 'Hepatitis A', en: 'Hepatitis A' }, path: '/krankheitsbilder/hepatitis-a' }],
    },
    {
      id: 'malaria',
      heading: { de: 'Malaria', en: 'Malaria' },
      body: {
        de: ['Der Süden Namibias und die gesamte Küste sind malariafrei. Ein Risiko besteht im nördlichen Drittel des Landes – fast ausschließlich durch Malaria tropica, die besonders gefährliche Form. In einigen Gebieten im Norden und Nordosten sind die Malariafälle 2025 und 2026 stark gestiegen. Nach den DTG-Empfehlungen 2026 gilt:'],
        en: ['Southern Namibia and the entire coast are malaria-free. There is a risk in the northern third of the country – almost exclusively falciparum malaria, a particularly dangerous form. In some areas of the north and north-east, malaria cases rose sharply in 2025 and 2026. According to the DTG recommendations 2026:'],
      },
      list: {
        de: [
          'Hohes Risiko ganzjährig im Norden und Nordosten: in der Provinz Zambezi (Caprivi-Streifen), im Osten der Provinz Kavango East, im Norden der Provinz Kavango West und im Osten der Provinz Ohangwena. Die DTG empfiehlt hier zusätzlich zum Mückenschutz eine vorbeugende Tabletteneinnahme.',
          'Saisonal hohes Risiko von September bis Mai im übrigen nördlichen Drittel des Landes, einschließlich Etosha-Nationalpark, großer Teile der Provinz Kunene und der Städte Grootfontein, Okakarara, Ondangwa, Outapi und Tsumeb: Die DTG empfiehlt in dieser Zeit zusätzlich zum Mückenschutz eine vorbeugende Tabletteneinnahme.',
          'Saisonal mittleres Risiko von Juni bis August in denselben Gebieten – Mückenschutz. Ist von dort eine ärztliche Malaria-Diagnostik nicht innerhalb von 48 Stunden erreichbar, kann nach ärztlicher Beratung ein Notfallmedikament zur Selbstbehandlung mitgeführt werden. Schwangeren empfiehlt die DTG auch hier eine vorbeugende Tabletteneinnahme.',
          'Mittleres Risiko ganzjährig in den westlichen Regionen der Provinz Kunene – Mückenschutz. Ist von dort eine ärztliche Malaria-Diagnostik nicht innerhalb von 48 Stunden erreichbar, kann nach ärztlicher Beratung ein Notfallmedikament zur Selbstbehandlung mitgeführt werden. Schwangeren empfiehlt die DTG auch hier eine vorbeugende Tabletteneinnahme.',
          'Geringes Risiko ganzjährig im übrigen Land außerhalb der malariafreien Gebiete – konsequenter Mückenschutz, keine vorbeugende Tabletteneinnahme.',
          'Malariafrei: die südliche Landeshälfte mit Windhoek, die Namib-Wüste mit Sossusvlei und die gesamte Küste mit Swakopmund und Walvis Bay.',
        ],
        en: [
          'High risk all year round in the north and north-east: Zambezi Region (Caprivi Strip), the eastern part of Kavango East, the northern part of Kavango West and the eastern part of Ohangwena. DTG recommends preventive tablets here in addition to mosquito protection.',
          'Seasonally high risk from September to May in the rest of the northern third of the country, including Etosha National Park, large parts of Kunene Region and the towns of Grootfontein, Okakarara, Ondangwa, Outapi and Tsumeb: during this period, DTG recommends preventive tablets in addition to mosquito protection.',
          'Seasonally moderate risk from June to August in the same areas – mosquito protection. If medical malaria testing cannot be reached from there within 48 hours, an emergency standby treatment can be carried after medical advice. For pregnant women, DTG recommends preventive tablets here as well.',
          'Moderate risk all year round in the western parts of Kunene Region – mosquito protection. If medical malaria testing cannot be reached from there within 48 hours, an emergency standby treatment can be carried after medical advice. For pregnant women, DTG recommends preventive tablets here as well.',
          'Low risk all year round in the rest of the country outside the malaria-free areas – consistent mosquito protection, no preventive tablets.',
          'Malaria-free: the southern half of the country with Windhoek, the Namib Desert with Sossusvlei and the entire coast with Swakopmund and Walvis Bay.',
        ],
      },
      callout: feverCallout,
      links: [malariaLink],
    },
    {
      id: 'safari',
      heading: { de: 'Etosha, Caprivi und Selbstfahrer-Touren', en: 'Etosha, the Caprivi and self-drive tours' },
      body: {
        de: ['Für eine Rundreise durch den Norden lohnt es sich, Reisezeit, Route und Aktivitäten auch mit Blick auf die Gesundheit zu planen:'],
        en: ['For a round trip through the north it pays to plan the season, route and activities with your health in mind:'],
      },
      list: {
        de: [
          'Reisezeit: Von Juni bis August ist das Malariarisiko in Etosha und im übrigen nördlichen Drittel geringer als von September bis Mai. Im Caprivi-Streifen und den angrenzenden Gebieten bleibt es ganzjährig hoch. Zwischen Januar und April kann es im Norden außerdem zu Überschwemmungen kommen; Straßen sind dann nur eingeschränkt nutzbar.',
          'Schwangere und kleine Kinder: Die DTG rät Schwangeren grundsätzlich von Reisen in Malariagebiete ab und von Urlaubsaufenthalten mit Kindern unter fünf Jahren in Malaria-Hochrisikogebieten. Eine Alternative sind Routen durch den malariafreien Süden und entlang der Küste.',
          'Zecken: Im Busch übertragen Zecken das Afrikanische Zeckenbissfieber, selten auch das Krim-Kongo-Fieber. Lange Hosen, Mückenschutzmittel auf Haut und Kleidung und das Absuchen des Körpers nach Ausflügen senken das Risiko.',
          'Tiere: Abstand zu Wildtieren halten und keine Tiere füttern. Tote Tiere nicht anfassen – im Nordosten kommt Milzbrand vor. In ländlichen Regionen gibt es Giftschlangen. Nach einem Biss oder Kratzer die Wunde sofort mindestens 15 Minuten mit Seife und Wasser auswaschen und noch am selben Tag ärztliche Hilfe suchen – auch wenn Sie geimpft sind.',
          'Bilharziose: Übertragung in Süßwasser, auch in fließenden Gewässern, vor allem im Norden in den Provinzen Kavango West, Kavango East und Zambezi – dort nicht in Flüssen und Seen baden oder schwimmen.',
        ],
        en: [
          'Season: from June to August, the malaria risk in Etosha and the rest of the northern third is lower than from September to May. In the Caprivi Strip and the adjoining areas it remains high all year round. Between January and April, the north can also be affected by flooding; roads may then be only partly usable.',
          'Pregnant women and young children: DTG generally advises pregnant women against travel to malaria areas and advises against holidays with children under five in high-risk malaria areas. An alternative is a route through the malaria-free south and along the coast.',
          'Ticks: in the bush, ticks transmit African tick bite fever and, rarely, Crimean-Congo haemorrhagic fever. Long trousers, repellent on skin and clothing, and checking your body after excursions reduce the risk.',
          'Animals: keep your distance from wild animals and do not feed them. Do not touch dead animals – anthrax occurs in the north-east. There are venomous snakes in rural areas. After a bite or scratch, wash the wound immediately with soap and water for at least 15 minutes and seek medical help the same day – even if you are vaccinated.',
          'Schistosomiasis (bilharzia): transmitted in fresh water, including flowing water, mainly in the north in Kavango West, Kavango East and Zambezi regions – do not bathe or swim in rivers and lakes there.',
        ],
      },
    },
    {
      id: 'risiken',
      heading: { de: 'Weitere Gesundheitsrisiken', en: 'Other health risks' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Reisedurchfall, Hepatitis A und E sowie Typhus: auf Trinkwasser-, Lebensmittel- und Händehygiene achten.',
          'HIV, Hepatitis B und andere sexuell übertragbare Infektionen: Kondome senken das Risiko.',
          'Tuberkulose kommt vor, ist für Reisende aber vor allem bei engem Kontakt mit Erkrankten ein Risiko.',
          'Starke Sonne: Die intensive Sonneneinstrahlung kann Haut und Augen schädigen – Kopfbedeckung, Sonnenbrille und Sonnencreme mit hohem Lichtschutzfaktor. In der Wüste ausreichend trinken.',
        ],
        en: [
          "Travellers' diarrhoea, hepatitis A and E, and typhoid: pay attention to drinking water, food and hand hygiene.",
          'HIV, hepatitis B and other sexually transmitted infections: condoms reduce the risk.',
          'Tuberculosis occurs, but for travellers it is mainly a risk with close contact with people who are ill.',
          'Strong sun: the intense sunlight can damage skin and eyes – wear a hat, sunglasses and high-SPF sunscreen. Drink enough in the desert.',
        ],
      },
      callout: {
        variant: 'info',
        title: { de: 'Tollwut bei Robben an der Küste', en: 'Rabies in seals on the coast' },
        text: {
          de: 'Seit 2024 wird Tollwut bei Kap-Pelzrobben an den Küsten Südafrikas und Namibias nachgewiesen – bis Juli 2026 in mehr als 100 Fällen. In Namibia wurde der erste Fall im Juni 2025 an der Lagune von Walvis Bay bestätigt. Halten Sie an Stränden, in Häfen und bei Ausflügen zu Robbenkolonien Abstand und fassen Sie keine Robben an. Nach einem Robbenbiss die Wunde sofort gründlich mit Seife und Wasser auswaschen und umgehend ärztliche Hilfe suchen.',
          en: 'Since 2024, rabies has been detected in Cape fur seals along the coasts of South Africa and Namibia – in more than 100 cases by July 2026. In Namibia, the first case was confirmed in June 2025 at Walvis Bay Lagoon. Keep your distance on beaches, in harbours and on trips to seal colonies, and do not touch seals. After a seal bite, wash the wound immediately and thoroughly with soap and water and seek medical help at once.',
        },
      },
      links: [rabiesLink],
    },
    {
      id: 'tipps',
      heading: { de: 'Reisetipps', en: 'Travel tips' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Medizinische Versorgung: Grund- und Krankenhausversorgung bieten die großen staatlichen Krankenhäuser und etliche Privatkliniken; außerhalb der Zentren fehlt vielerorts medizinisches Fachpersonal, und bei Unfällen in abgelegenen Gebieten kann Hilfe Stunden brauchen. Das Auswärtige Amt empfiehlt eine Versicherung, die auch eine medizinische Evakuierung abdeckt.',
          'Medikamente: Gefälschte Medikamente kommen vor. Nehmen Sie Ihre Dauermedikamente in ausreichender Menge mit, möglichst mit einer ärztlichen Bescheinigung auf Englisch.',
          'Straßenverkehr: In Namibia herrscht Linksverkehr; abseits der Hauptstraßen fährt man meist auf Schotterpisten. Das Unfallrisiko wird oft unterschätzt – etwa durch Wildtiere auf der Fahrbahn oder Übermüdung. Nicht bei Dunkelheit über Land fahren und direkt nach der Ankunft am Flughafen keine langen Strecken mit dem Mietwagen zurücklegen.',
          'Für den Norden Mückenschutzmittel, helle lange Kleidung für Abend und Nacht und ein Moskitonetz einpacken.',
          'Reiseapotheke mit Mitteln gegen Durchfall, Fieber und Insektenstiche mitnehmen.',
        ],
        en: [
          'Medical care: primary and hospital care is provided by the large state hospitals and a number of private clinics; outside the main centres, medical specialists are lacking in many places, and after accidents in remote areas help can take hours to arrive. The German Federal Foreign Office recommends insurance that also covers medical evacuation.',
          'Medication: counterfeit medicines occur. Bring enough of your regular medication, ideally with a doctor’s certificate in English.',
          'Road traffic: Namibia drives on the left; away from the main roads you mostly drive on gravel. The accident risk is often underestimated – for example because of wild animals on the road or fatigue. Do not drive long distances after dark, and do not drive long distances in a hire car straight after arriving at the airport.',
          'For the north, pack mosquito repellent, light-coloured long clothing for evenings and nights, and a mosquito net.',
          'Bring a travel first-aid kit with remedies for diarrhoea, fever and insect bites.',
        ],
      },
      links: [
        { label: { de: 'Allgemeine Reisetipps', en: 'General travel tips' }, path: '/reisetipps' },
        { label: { de: 'Reiseapotheke – Checkliste', en: 'Travel first-aid kit – checklist' }, path: '/reiseapotheke' },
      ],
    },
    planningSection({
      de: 'Bringen Sie Ihre Route mit den Reisedaten mit: Ob eine vorbeugende Tabletteneinnahme gegen Malaria sinnvoll ist, hängt von Region und Jahreszeit ab. Für die vorbeugende Tollwutimpfung sind mindestens zwei Termine im Abstand von einer Woche nötig.',
      en: 'Bring your route and travel dates: whether preventive malaria tablets make sense depends on the region and season. Pre-exposure rabies vaccination needs at least two appointments one week apart.',
    }),
  ],
  faq: [
    {
      q: { de: 'Brauche ich für den Etosha-Nationalpark Malaria-Tabletten?', en: 'Do I need malaria tablets for Etosha National Park?' },
      a: {
        de: 'Von September bis Mai empfiehlt die DTG für Etosha und das übrige nördliche Drittel zusätzlich zum Mückenschutz eine vorbeugende Tabletteneinnahme. Von Juni bis August genügt in der Regel konsequenter Mückenschutz; für Schwangere gelten strengere Empfehlungen. Im Caprivi-Streifen besteht ganzjährig ein hohes Risiko. Welches Vorgehen zu Ihrer Route passt, besprechen wir in der Beratung.',
        en: 'From September to May, DTG recommends preventive tablets in addition to mosquito protection for Etosha and the rest of the northern third. From June to August, consistent mosquito protection is usually sufficient; stricter recommendations apply to pregnant women. The Caprivi Strip carries a high risk all year round. We discuss which approach suits your route in the consultation.',
      },
    },
    {
      q: { de: 'Gibt es in Namibia Regionen ohne Malaria?', en: 'Are there regions in Namibia without malaria?' },
      a: {
        de: 'Ja. Nach den DTG-Empfehlungen 2026 sind die südliche Landeshälfte mit Windhoek, die Namib-Wüste mit Sossusvlei und die gesamte Küste mit Swakopmund und Walvis Bay malariafrei.',
        en: 'Yes. According to the DTG recommendations 2026, the southern half of the country with Windhoek, the Namib Desert with Sossusvlei and the entire coast with Swakopmund and Walvis Bay are malaria-free.',
      },
    },
    {
      q: { de: 'Ist für Namibia eine Gelbfieberimpfung vorgeschrieben?', en: 'Is yellow fever vaccination required for Namibia?' },
      a: {
        de: 'Bei direkter Einreise aus Deutschland nicht. Ein Nachweis ist ab neun Monaten nötig, wenn Sie aus einem Gelbfieber-Gebiet einreisen oder dort mehr als zwölf Stunden im Transit waren – etwa nach einem Aufenthalt in Angola oder Kenia. Maßgeblich sind die Einreisevorschriften des Ziellandes.',
        en: 'Not when entering directly from Germany. Proof is required from nine months of age if you arrive from a yellow fever area or spent more than twelve hours in transit there – for example after a stay in Angola or Kenya. The entry requirements of the destination country apply.',
      },
    },
    {
      q: { de: 'Brauche ich für Namibia eine Tollwutimpfung?', en: 'Do I need a rabies vaccination for Namibia?' },
      a: {
        de: 'STIKO und DTG stufen das Tollwutrisiko durch Hunde in Namibia als moderat ein. Die vorbeugende Impfung wird vor allem bei Aufenthalten über vier Wochen oder wiederholten Reisen empfohlen, wenn zusätzlich die Versorgung nach einem Biss nicht gesichert ist – Impfstoff und Immunglobulin sind im Land nur sehr begrenzt erhältlich. Bei absehbarem Umgang mit Wildtieren gilt das unabhängig von der Reisedauer. Nach einem Biss oder Kratzer ist in jedem Fall sofort ärztliche Hilfe nötig.',
        en: 'STIKO and DTG rate the rabies risk from dogs in Namibia as moderate. Pre-exposure vaccination is mainly recommended for stays of more than four weeks or repeated trips if, in addition, care after a bite is not assured – vaccine and immunoglobulin are available in the country only to a very limited extent. If you will foreseeably handle wild animals, this applies regardless of trip length. After a bite or scratch, immediate medical help is needed in any case.',
      },
    },
  ],
  // Neue Keys (aaNamibia, cdcNamibia, nathnacTollwutRobbenNamibia)
  sourceIds: [
    'stikoReise2026', 'stikoReiseLaender2026', 'dtgMalariaLaender2026', 'dtgMalaria2026',
    'aaNamibia', 'cdcNamibia', 'nathnacTollwutRobbenNamibia', 'whoYellowFeverCountries',
  ],
  lastReviewed: new Date('2026-12-07'),
  related: [
    { label: { de: 'Afrika südlich der Sahara', en: 'Sub-Saharan Africa' }, path: '/reiseziele/afrika' },
    { label: { de: 'Südafrika', en: 'South Africa' }, path: '/reiseziele/afrika/suedafrika' },
  ],
};
