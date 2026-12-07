/**
 * Länderseite Ägypten (DE/EN). Inhalte nach STIKO/DTG (Epid Bull 27/2026 inkl.
 * Ländertabellen, Stand WHO-Polio-Statement 11/2026), DTG-Malaria 2026
 * (Ländertabelle Stand 06/2026: Ägypten nicht aufgeführt = malariafrei), der
 * WHO-Malariafrei-Zertifizierung vom 20.10.2024 und dem Auswärtigen Amt
 * (Stand 07.12.2026). Bewusst ohne Präparatenamen (HWG); Malaria-Vorbeugung nur
 * als „vorbeugende Tabletteneinnahme" bzw. „Notfallmedikament" beschrieben.
 * Einreise- und Ausbruchslagen ändern sich – jährlich und anlassbezogen prüfen.
 */
import type { ClinicalPage } from '../../types';
import type { Source } from '../../sources';
import {
  malariaLink, yellowFeverLink, rabiesLink, typhoidLink, planningSection,
} from '../laenderBausteine';

/** Neue, landesspezifische Quellen – zum Einpflegen in `sources.ts`. */
export const aegyptenQuellen = {
  aaAegypten: {
    publisher: 'Auswärtiges Amt',
    title: {
      de: 'Ägypten: Reise- und Sicherheitshinweise (Abschnitt Gesundheit)',
      en: 'Egypt: travel and safety information (health section)',
    },
    url: 'https://www.auswaertiges-amt.de/de/service/laender/aegypten-node/aegyptensicherheit-212622',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Gelbfieber-Nachweis ab neun Monaten bei Einreise aus Gelbfieber-Gebieten sowie zusätzlich aus Eritrea, Ruanda, Somalia, Tansania oder Sambia (auch Transit über 12 Stunden), Polio-Nachweis bei Einreise aus DR Kongo, Kenia, Niger oder Syrien; Dengue am Roten Meer, EHEC, Bilharziose.',
      en: 'Yellow fever certificate from nine months of age when arriving from yellow fever areas and additionally from Eritrea, Rwanda, Somalia, Tanzania or Zambia (including transit of more than 12 hours), polio certificate when arriving from the DR Congo, Kenya, Niger or Syria; dengue on the Red Sea, EHEC, schistosomiasis.',
    },
  },
  whoAegyptenMalariafrei: {
    publisher: 'World Health Organization (WHO)',
    title: {
      de: 'Ägypten von der WHO als malariafrei zertifiziert (Pressemitteilung vom 20.10.2024)',
      en: 'Egypt is certified malaria-free by WHO (news release, 20 October 2024)',
    },
    url: 'https://www.who.int/news/item/20-10-2024-egypt-is-certified-malaria-free-by-who',
    retrieved: new Date('2026-12-07'),
  },
} satisfies Record<string, Source>;

export const aegypten: ClinicalPage = {
  meta: {
    title: { de: 'Impfungen für Ägypten', en: 'Travel vaccinations for Egypt' },
    description: {
      de: 'Ägypten-Reise: Hepatitis A, Typhus, Tollwut und Gelbfieber-Regeln nach STIKO/DTG 2026 – keine Malaria-Tabletten nötig. Reisemedizinische Beratung in Langenfeld.',
      en: 'Travelling to Egypt: hepatitis A, typhoid, rabies and yellow fever rules per STIKO/DTG 2026 – no malaria tablets needed. Travel clinic in Langenfeld.',
    },
    eyebrow: { de: 'Reiseziel Nordafrika', en: 'Destination North Africa' },
    lead: {
      de: 'Pyramiden und Kairo, eine Nilkreuzfahrt nach Luxor und Assuan oder Badeurlaub am Roten Meer: Bei direkter Einreise aus Deutschland ist für Ägypten keine Impfung vorgeschrieben – sinnvoll sind aber einige. Malaria gibt es dort nicht mehr; wichtig sind Hygiene und Mückenschutz am Roten Meer. Hier finden Sie die Empfehlungen von STIKO und DTG (Stand Dezember 2026).',
      en: 'The pyramids and Cairo, a Nile cruise to Luxor and Aswan or a beach holiday on the Red Sea: no vaccination is required for Egypt when entering directly from Germany – but several are advisable. There is no longer any malaria; hygiene and mosquito protection on the Red Sea matter instead. Here are the STIKO and DTG recommendations (as of December 2026).',
    },
  },
  sections: [
    {
      id: 'einreise',
      heading: { de: 'Einreise: Gelbfieber- und Polio-Nachweis', en: 'Entry: yellow fever and polio certificates' },
      body: {
        de: [
          'Bei direkter Einreise aus Deutschland ist keine Impfung vorgeschrieben. Wer aus einem Gelbfieber-Gebiet einreist oder dort mehr als zwölf Stunden im Transit war, muss ab einem Alter von neun Monaten eine Gelbfieberimpfung nachweisen. Nach Angaben des Auswärtigen Amts zählt Ägypten dazu zusätzlich Eritrea, Ruanda, Somalia, Tansania und Sambia. Ohne gültigen Nachweis können Reisende bis zu sechs Tage unter Quarantäne gestellt werden.',
          'Wer aus der Demokratischen Republik Kongo, Kenia, Niger oder Syrien einreist, muss nach Angaben des Auswärtigen Amts außerdem eine Polio-Impfung nachweisen. Sie muss zwölf Monate bis vier Wochen vor der Einreise erfolgt und im Internationalen Impfausweis eingetragen sein. Welche Länder auf der Polio-Liste stehen, kann je nach Quelle und Stand abweichen; wir prüfen das mit Ihnen anhand Ihrer Route.',
          'In Ägypten selbst wird Gelbfieber nicht übertragen; eine Impfung zum eigenen Schutz ist deshalb nicht nötig. Ist der Nachweis für Ihre Route erforderlich, wird nur in einer staatlich zugelassenen Gelbfieber-Impfstelle geimpft – mindestens zehn Tage vor der Ankunft. Das Zertifikat gilt lebenslang.',
        ],
        en: [
          'No vaccination is required when entering directly from Germany. Travellers aged nine months and older who arrive from a yellow fever area, or who spent more than twelve hours in transit there, must show proof of yellow fever vaccination. According to the German Federal Foreign Office, Egypt additionally includes Eritrea, Rwanda, Somalia, Tanzania and Zambia. Travellers without a valid certificate may be placed in quarantine for up to six days.',
          'According to the German Federal Foreign Office, anyone arriving from the Democratic Republic of the Congo, Kenya, Niger or Syria must also show proof of polio vaccination. It must have been given twelve months to four weeks before entry and be recorded in the international certificate of vaccination. Which countries are on the polio list can differ depending on the source and its date; we check this with you for your route.',
          'Yellow fever is not transmitted in Egypt itself, so vaccination for your own protection is not needed. If your route requires the certificate, vaccination is only given at a state-authorised yellow fever vaccination centre – at least ten days before arrival. The certificate is valid for life.',
        ],
      },
      callout: {
        variant: 'important',
        title: { de: 'Kombination mit Ostafrika', en: 'Combining Egypt with East Africa' },
        text: {
          de: 'Wer Ägypten mit einer Safari in Kenia oder Tansania verbindet, braucht bei der Weiterreise nach Ägypten einen gültigen Gelbfieber-Nachweis – nach einem Aufenthalt in Kenia zusätzlich den beschriebenen Polio-Nachweis. Das gilt auch nach mehr als zwölf Stunden Umstieg in einem Gelbfieber-Land wie Äthiopien. Maßgeblich sind die Einreisevorschriften des Ziellandes – prüfen Sie diese vor der Abreise.',
          en: 'If you combine Egypt with a safari in Kenya or Tanzania, you need a valid yellow fever certificate when travelling on to Egypt – and after a stay in Kenya also the polio certificate described above. This also applies after a layover of more than twelve hours in a yellow fever country such as Ethiopia. The entry requirements of the destination country apply – check them before departure.',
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
          'Standardimpfungen: Tetanus, Diphtherie, Keuchhusten und besonders Masern prüfen und bei Bedarf auffrischen.',
          'Polio: Fehlt eine Impfung oder ist der Schutz unvollständig, empfehlen STIKO und DTG, ihn zu vervollständigen oder aufzufrischen. Das Auswärtige Amt rät zu einer Auffrischung, wenn die letzte Impfung mehr als zehn Jahre zurückliegt.',
          'Hepatitis A: für alle Reisenden empfohlen.',
          'Typhus: bei einfachen Reisebedingungen, längeren Aufenthalten oder Besuchen bei Familie und Freunden.',
          'Hepatitis B: nach individueller Einschätzung, etwa bei längeren Aufenthalten, medizinischen Eingriffen, Tattoos oder Piercings oder neuen Sexualkontakten.',
          'Tollwut: STIKO und DTG stufen das Risiko durch Hunde in Ägypten als moderat ein. Vorbeugend geimpft wird bei Aufenthalten über vier Wochen oder wiederholten Reisen, wenn zusätzlich die Versorgung nach einem Biss vor Ort nicht gesichert ist, einfache Reisebedingungen bestehen oder Aktivitäten mit erhöhtem Risiko für Tierkontakte geplant sind (etwa Radfahren oder Joggen); bei Kindern großzügig.',
          'Dengue und Chikungunya: Impfung nur in bestimmten Situationen – gegen Dengue etwa nach einer früheren, im Labor nachgewiesenen Dengue-Infektion, gegen Chikungunya bei aktuellen Ausbrüchen oder bei längeren Aufenthalten mit erhöhtem Risiko für schwere Verläufe, etwa ab 60 Jahren. Das klären wir in der Beratung.',
        ],
        en: [
          'Routine vaccinations: check tetanus, diphtheria, whooping cough and especially measles, and boost if needed.',
          'Polio: if a dose is missing or protection is incomplete, STIKO and DTG recommend completing or boosting it. The German Federal Foreign Office advises a booster if the last dose was more than ten years ago.',
          'Hepatitis A: recommended for all travellers.',
          'Typhoid: for basic travel conditions, longer stays or visits to family and friends.',
          'Hepatitis B: based on individual assessment, for example for longer stays, medical procedures, tattoos or piercings, or new sexual contacts.',
          'Rabies: STIKO and DTG rate the risk from dogs in Egypt as moderate. Pre-exposure vaccination is given for stays of more than four weeks or repeated trips if, in addition, care after a bite is not assured locally, travel conditions are basic or activities with a higher risk of animal contact are planned (such as cycling or jogging); generously for children.',
          'Dengue and chikungunya: vaccination only in specific situations – against dengue, for example, after a previous laboratory-confirmed dengue infection; against chikungunya during current outbreaks or for longer stays with a higher risk of severe illness, for example from the age of 60. We clarify this in the consultation.',
        ],
      },
      links: [rabiesLink, typhoidLink, { label: { de: 'Hepatitis A', en: 'Hepatitis A' }, path: '/krankheitsbilder/hepatitis-a' }],
    },
    {
      id: 'malaria',
      heading: { de: 'Malaria', en: 'Malaria' },
      body: {
        de: [
          'Ägypten ist malariafrei: Die WHO hat das Land im Oktober 2024 als frei von Malaria zertifiziert, und auch nach den DTG-Empfehlungen 2026 besteht kein Malariarisiko. Eine vorbeugende Tabletteneinnahme oder ein Notfallmedikament ist nicht nötig.',
        ],
        en: [
          'Egypt is malaria-free: WHO certified the country as free of malaria in October 2024, and according to the DTG recommendations 2026 there is no malaria risk either. Neither preventive tablets nor an emergency standby treatment is needed.',
        ],
      },
      list: {
        de: [
          'Einzelne eingeschleppte Malariafälle können vorkommen.',
          'Schutz vor Mücken und anderen Insekten bleibt trotzdem wichtig – an der Küste des Roten Meeres wegen Dengue, außerdem kommen West-Nil-Fieber und Leishmaniose vor.',
          'Wer Ägypten mit einem Malariagebiet kombiniert, etwa Kenia oder Tansania, braucht für diesen Reiseabschnitt eine eigene Malaria-Beratung.',
        ],
        en: [
          'Isolated imported cases of malaria can occur.',
          'Protection against mosquitoes and other insects is still important – on the Red Sea coast because of dengue; West Nile fever and leishmaniasis also occur.',
          'If you combine Egypt with a malaria area such as Kenya or Tanzania, you need separate malaria advice for that part of the trip.',
        ],
      },
      links: [malariaLink],
    },
    {
      id: 'risiken',
      heading: { de: 'Weitere Gesundheitsrisiken', en: 'Other health risks' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Reisedurchfall, Hepatitis A und Typhus: nur Wasser aus sicheren Quellen trinken, nie Leitungswasser – auch zum Zähneputzen. Obst selbst schälen und nur gut durchgegarte Speisen essen.',
          'EHEC: Nach Angaben des Auswärtigen Amts wurden wiederholt Erkrankungen mit EHEC-Darmbakterien nach Aufenthalten in Ägypten gemeldet, vor allem nach Reisen nach Hurghada und Marsa Alam. Als Komplikation kann ein hämolytisch-urämisches Syndrom (HUS) mit der Gefahr eines Nierenversagens auftreten. Häufige Quellen sind rohes Obst und Gemüse sowie nicht durchgegartes Rind- und Schaffleisch.',
          'Bilharziose: Die Wurmerkrankung wird beim Baden in Süßwasser übertragen, besonders im Nildelta, im Niltal und in den Nebenflüssen – deshalb nicht im Nil baden, auch nicht während einer Nilkreuzfahrt. Baden im Meer ist davon nicht betroffen.',
          'Tollwut: Kontakt zu Hunden, Katzen und anderen Tieren meiden. Nach einem Biss oder Kratzer die Wunde sofort mindestens 15 Minuten mit Seife und Wasser auswaschen und noch am selben Tag ärztliche Hilfe suchen – auch wenn Sie geimpft sind.',
          'Hepatitis C wird vor allem über Blut übertragen; eine Impfung gibt es nicht. Vorsicht bei Tattoos, Piercings, Rasuren und Maniküre. Gegen HIV und Hepatitis B schützen Kondome.',
          'Hitze und Staub: In Kairo sowie in Mittel- und Oberägypten mit Luxor und Assuan herrscht Wüstenklima – im Sommer die Mittagshitze meiden, viel trinken und auf Sonnenschutz achten. Im Frühjahr können Sandstürme (Chamsin) die Sicht und die Luftqualität stark einschränken.',
        ],
        en: [
          "Travellers' diarrhoea, hepatitis A and typhoid: drink only water from safe sources, never tap water – also for brushing your teeth. Peel fruit yourself and eat only thoroughly cooked food.",
          'EHEC: according to the German Federal Foreign Office, infections with EHEC gut bacteria have repeatedly been reported after stays in Egypt, especially after trips to Hurghada and Marsa Alam. A possible complication is haemolytic uraemic syndrome (HUS) with a risk of kidney failure. Common sources are raw fruit and vegetables and undercooked beef and mutton.',
          'Schistosomiasis (bilharzia): this worm infection is transmitted when bathing in fresh water, particularly in the Nile Delta, the Nile Valley and its tributaries – so do not swim in the Nile, including during a Nile cruise. Swimming in the sea is not affected.',
          'Rabies: avoid contact with dogs, cats and other animals. After a bite or scratch, wash the wound immediately with soap and water for at least 15 minutes and seek medical help the same day – even if you are vaccinated.',
          'Hepatitis C is mainly transmitted through blood; there is no vaccine. Take care with tattoos, piercings, shaving and manicures. Condoms protect against HIV and hepatitis B.',
          'Heat and dust: Cairo and Middle and Upper Egypt with Luxor and Aswan have a desert climate – in summer avoid the midday heat, drink plenty and use sun protection. In spring, sandstorms (khamsin) can severely reduce visibility and air quality.',
        ],
      },
      callout: {
        variant: 'info',
        title: { de: 'Dengue am Roten Meer', en: 'Dengue on the Red Sea' },
        text: {
          de: 'Nach Angaben des Auswärtigen Amts wird Dengue an der Küste des Roten Meeres übertragen – vor allem in Hurghada, vereinzelt in El Gouna und Al-Qusair; aktuelle Infektionen werden auch aus dem Südsinai mit Scharm El-Scheich gemeldet. Die übertragenden Mücken stechen tagsüber, deshalb auch am Tag konsequent Mückenschutz verwenden. Dengue verläuft meist mit Fieber, Hautausschlag und starken Gliederschmerzen; schwere Verläufe sind bei Reisenden selten.',
          en: 'According to the German Federal Foreign Office, dengue is transmitted on the Red Sea coast – mainly in Hurghada, occasionally in El Gouna and El Quseir; recent infections have also been reported from South Sinai including Sharm El Sheikh. The mosquitoes that transmit it bite during the day, so use mosquito protection consistently in the daytime as well. Dengue usually causes fever, a rash and severe aches in the limbs; serious illness is rare in travellers.',
        },
      },
      links: [{ label: { de: 'Dengue', en: 'Dengue' }, path: '/krankheitsbilder/dengue' }, rabiesLink],
    },
    {
      id: 'reisetipps',
      heading: { de: 'Tipps für unterwegs', en: 'Tips for your trip' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Medizinische Versorgung: In Kairo ist sie ausreichend; außerhalb, auch in den großen Urlaubsorten, entspricht sie oft nicht westeuropäischem Standard. Behandlungen können – besonders bei Hotelärzten – sehr teuer sein, viele Kliniken verlangen Vorkasse. Eine Auslandsreisekrankenversicherung mit Rücktransport ist wichtig; klären Sie vorab, ob Vorerkrankungen abgedeckt sind.',
          'Medikamente: Ob etwa starke Schmerzmittel oder Medikamente gegen ADHS eingeführt werden dürfen, sollten Sie vor der Reise bei der ägyptischen Botschaft oder einem ägyptischen Konsulat in Deutschland erfragen.',
          'Straßenverkehr: Das Unfallrisiko ist sehr hoch. Nachtfahrten vermeiden, auch als Fußgänger vorsichtig sein; es gilt 0,0 Promille.',
          'Boots- und Tauchausflüge: Es gab wiederholt schwere Unfälle mit Touristen- und Tauchbooten. Informieren Sie sich vorab über die Sicherheitsstandards und buchen Sie nur bei lizenzierten Anbietern vor Ort.',
          'Reiseapotheke mitnehmen und unterwegs vor Hitze schützen.',
        ],
        en: [
          'Medical care: it is adequate in Cairo; elsewhere, including the major resorts, it often does not meet Western European standards. Treatment can be very expensive – especially from hotel doctors – and many clinics require payment in advance. Travel health insurance that covers repatriation is important; check beforehand whether pre-existing conditions are covered.',
          'Medication: whether, for example, strong painkillers or ADHD medication may be brought into the country should be checked before the trip with the Egyptian embassy or an Egyptian consulate in Germany.',
          'Road traffic: the accident risk is very high. Avoid driving at night and take care as a pedestrian too; the alcohol limit is zero.',
          'Boat and diving trips: there have been repeated serious accidents involving tourist and dive boats. Find out about safety standards beforehand and book only with licensed local operators.',
          'Take a travel health kit and protect it from heat on the way.',
        ],
      },
      links: [
        { label: { de: 'Allgemeine Reisetipps', en: 'General travel tips' }, path: '/reisetipps' },
        { label: { de: 'Reiseapotheke – Checkliste', en: 'Travel first-aid kit – checklist' }, path: '/reiseapotheke' },
      ],
    },
    planningSection({
      de: 'Wenn Sie Ägypten mit Ostafrika kombinieren, erhalten Sie die Gelbfieberimpfung direkt bei uns – mit Eintrag in den internationalen Impfausweis.',
      en: 'If you combine Egypt with East Africa, you can get the yellow fever vaccination directly from us, with an entry in your international certificate of vaccination.',
    }),
  ],
  faq: [
    {
      q: { de: 'Brauche ich für Ägypten Malaria-Tabletten?', en: 'Do I need malaria tablets for Egypt?' },
      a: {
        de: 'Nein. Die WHO hat Ägypten im Oktober 2024 als malariafrei zertifiziert; nach den DTG-Empfehlungen 2026 besteht kein Malariarisiko. Mückenschutz ist am Roten Meer trotzdem wichtig – wegen Dengue auch tagsüber.',
        en: 'No. WHO certified Egypt as malaria-free in October 2024; according to the DTG recommendations 2026 there is no malaria risk. Mosquito protection is still important on the Red Sea – because of dengue, during the day as well.',
      },
    },
    {
      q: { de: 'Ist für Ägypten eine Gelbfieberimpfung vorgeschrieben?', en: 'Is yellow fever vaccination required for Egypt?' },
      a: {
        de: 'Bei direkter Einreise aus Deutschland nicht. Ein Nachweis ist ab neun Monaten nötig, wenn Sie aus einem Gelbfieber-Gebiet einreisen oder dort mehr als zwölf Stunden im Transit waren – nach Angaben des Auswärtigen Amts zählt Ägypten dazu auch Tansania und Sambia. Ohne Nachweis droht Quarantäne. Maßgeblich sind die Einreisevorschriften des Ziellandes.',
        en: 'Not when entering directly from Germany. Proof is required from nine months of age if you arrive from a yellow fever area or spent more than twelve hours in transit there – according to the German Federal Foreign Office, Egypt also includes Tanzania and Zambia. Without proof, you risk quarantine. The entry requirements of the destination country apply.',
      },
    },
    {
      q: { de: 'Welche Impfungen sind für einen Badeurlaub in Hurghada sinnvoll?', en: 'Which vaccinations make sense for a beach holiday in Hurghada?' },
      a: {
        de: 'Auch für einen Badeurlaub empfehlen STIKO und DTG aktuelle Standardimpfungen und Hepatitis A; dabei prüfen wir auch Ihren Polio-Schutz. Ob weitere Impfungen wie Typhus hinzukommen, klären wir in der Beratung nach Reisestil und Dauer. Mindestens so wichtig sind Trinkwasser- und Lebensmittelhygiene und Mückenschutz am Tag.',
        en: 'Even for a beach holiday, STIKO and DTG recommend up-to-date routine vaccinations and hepatitis A; we also check your polio protection. Whether further vaccinations such as typhoid are added, we clarify in the consultation based on travel style and duration. Drinking water and food hygiene and daytime mosquito protection are at least as important.',
      },
    },
    {
      q: { de: 'Kann ich im Nil baden?', en: 'Can I swim in the Nile?' },
      a: {
        de: 'Besser nicht. Im Nildelta, im Niltal und in anderen Süßwassergewässern kann beim Baden Bilharziose übertragen werden, eine Wurmerkrankung. Das Auswärtige Amt rät, konsequent nicht in Süßwasser zu baden. Im Meer besteht dieses Risiko nicht.',
        en: 'Better not. In the Nile Delta, the Nile Valley and other freshwater bodies, schistosomiasis (bilharzia), a worm infection, can be transmitted while bathing. The German Federal Foreign Office advises consistently avoiding bathing in fresh water. There is no such risk in the sea.',
      },
    },
  ],
  // Neue Keys (aaAegypten, whoAegyptenMalariafrei)
  sourceIds: [
    'stikoReise2026', 'stikoReiseLaender2026', 'dtgMalariaLaender2026',
    'aaAegypten', 'whoAegyptenMalariafrei', 'whoYellowFeverCountries',
  ],
  lastReviewed: new Date('2026-12-07'),
  related: [
    { label: { de: 'Naher Osten & Nordafrika', en: 'Middle East & North Africa' }, path: '/reiseziele/naher-osten-nordafrika' },
    { label: { de: 'Kenia', en: 'Kenya' }, path: '/reiseziele/afrika/kenia' },
  ],
};
