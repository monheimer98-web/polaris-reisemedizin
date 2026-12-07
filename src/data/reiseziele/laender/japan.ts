/**
 * Länderseite Japan (DE/EN). Inhalte nach STIKO/DTG (Epid Bull 27/2026 inkl.
 * Ländertabellen, Stand WHO-Polio-Statement 11/2026), DTG-Malaria 2026
 * (Ländertabelle Stand 06/2026), Auswärtigem Amt (Stand 07.12.2026) und den
 * Einfuhrregeln des japanischen Gesundheitsministeriums (MHLW) für Arzneimittel.
 * Bewusst ohne Präparatenamen (HWG). Einreise- und Ausbruchslagen ändern sich –
 * jährlich und anlassbezogen prüfen.
 */
import type { ClinicalPage } from '../../types';
import type { Source } from '../../sources';
import {
  entryRulesCallout, malariaLink, rabiesLink, jeLink, planningSection,
} from '../laenderBausteine';

/** Neue, landesspezifische Quellen – zum Einpflegen in `sources.ts`. */
export const japanQuellen = {
  aaJapan: {
    publisher: 'Auswärtiges Amt',
    title: {
      de: 'Japan: Reise- und Sicherheitshinweise (Abschnitt Gesundheit)',
      en: 'Japan: travel and safety information (health section)',
    },
    url: 'https://www.auswaertiges-amt.de/de/service/laender/japan-node/japansicherheit-213032',
    retrieved: new Date('2026-12-07'),
  },
  cdcJapan: {
    publisher: 'Centers for Disease Control and Prevention (CDC)',
    title: {
      de: 'Japan – Gesundheitsinformationen für Reisende',
      en: 'Japan – health information for travelers',
    },
    url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/japan',
    retrieved: new Date('2026-12-07'),
  },
  mhlwArzneimittelJapan: {
    publisher: 'Ministry of Health, Labour and Welfare (MHLW), Japan',
    title: {
      de: 'Hinweise zur Einfuhr von Arzneimitteln für den persönlichen Bedarf nach Japan',
      en: 'Information for those who are bringing medicines for personal use into Japan',
    },
    url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Mengengrenzen ohne Einfuhrbestätigung (verschreibungspflichtige Arzneimittel bis zu einem Monatsbedarf) sowie Genehmigungspflicht für Betäubungsmittel und Stimulanzien-Ausgangsstoffe.',
      en: 'Quantity limits without import confirmation (prescription medicines up to one month\'s supply) and prior permission for narcotics and stimulant raw materials.',
    },
  },
  mhlwVerboteneArzneimittelJapan: {
    publisher: 'Ministry of Health, Labour and Welfare (MHLW), Narcotics Control Department, Japan',
    title: {
      de: 'Arzneimittel mit kontrollierten Wirkstoffen bei der Ein- und Ausreise: Genehmigungen und verbotene Wirkstoffe',
      en: 'Application guidance: carrying medicines containing controlled substances into or out of Japan',
    },
    url: 'https://www.ncd.mhlw.go.jp/en/application2.html',
    retrieved: new Date('2026-12-07'),
    note: {
      de: 'Methamphetamin und Amphetamin (INN: Dexamfetamin, Levamfetamin) dürfen Reisende auch als verschriebene Arzneimittel nicht ein- oder ausführen; für andere kontrollierte Wirkstoffe ist vorab eine Genehmigung nötig.',
      en: 'Methamphetamine and amphetamine (INN: dexamfetamine, levamfetamine) may not be imported or exported by travellers even as prescribed medicines; other controlled substances need prior permission.',
    },
  },
} satisfies Record<string, Source>;

export const japan: ClinicalPage = {
  meta: {
    title: { de: 'Impfungen für Japan', en: 'Travel vaccinations for Japan' },
    description: {
      de: 'Japan-Reise: Masern und Standardimpfungen, Japanische Enzephalitis und FSME auf Hokkaido nach STIKO/DTG 2026 – keine Malaria. Beratung in Langenfeld.',
      en: 'Travelling to Japan: routine vaccinations and measles, Japanese encephalitis and TBE on Hokkaido per STIKO/DTG 2026 – no malaria. Travel clinic in Langenfeld.',
    },
    eyebrow: { de: 'Reiseziel Asien', en: 'Destination Asia' },
    lead: {
      de: 'Japan verbindet Großstädte wie Tokio und Osaka mit den Tempeln von Kyoto, Bergen, heißen Quellen und der Natur Hokkaidos. Vorgeschrieben ist keine Impfung, und Malaria gibt es nicht – wichtig sind vor allem aktuelle Standardimpfungen. Hier finden Sie die Empfehlungen von STIKO und DTG (Stand Dezember 2026).',
      en: 'Japan combines big cities such as Tokyo and Osaka with the temples of Kyoto, mountains, hot springs and the nature of Hokkaido. No vaccination is required and there is no malaria – what matters most is up-to-date routine vaccination. Here are the STIKO and DTG recommendations (as of December 2026).',
    },
  },
  sections: [
    {
      id: 'einreise',
      heading: { de: 'Einreise: keine Pflichtimpfung', en: 'Entry: no mandatory vaccinations' },
      body: {
        de: [
          'Für die Einreise nach Japan ist keine Impfung vorgeschrieben. Nach der Länderliste der WHO, auf die sich auch STIKO und DTG stützen, verlangt Japan auch dann keinen Gelbfieber-Nachweis, wenn Sie aus einem Gelbfieber-Gebiet einreisen.',
          'In Japan selbst wird Gelbfieber nicht übertragen; eine Impfung zum eigenen Schutz ist deshalb nicht nötig. Wer Japan mit weiteren Ländern kombiniert, sollte deren Vorschriften prüfen – manche verlangen nach einem Aufenthalt in Afrika oder Südamerika einen Nachweis.',
        ],
        en: [
          'No vaccination is required to enter Japan. According to the WHO country list, on which STIKO and DTG also rely, Japan does not require proof of yellow fever vaccination even if you arrive from a yellow fever area.',
          'Yellow fever is not transmitted in Japan itself, so vaccination for your own protection is not needed. If you combine Japan with other countries, check their requirements – some require proof after a stay in Africa or South America.',
        ],
      },
      callout: entryRulesCallout,
    },
    {
      id: 'impfungen',
      heading: { de: 'Empfohlene Impfungen', en: 'Recommended vaccinations' },
      body: {
        de: [
          'Für alle Reisenden empfehlen STIKO und DTG aktuelle Standardimpfungen. Welche weiteren Impfungen sinnvoll sind, hängt von Reisezeit, Dauer, Region und Aktivitäten ab.',
        ],
        en: [
          'For all travellers, STIKO and DTG recommend up-to-date routine vaccinations. Which further vaccinations make sense depends on the time of year, duration, region and activities.',
        ],
      },
      list: {
        de: [
          'Standardimpfungen: Tetanus, Diphtherie, Keuchhusten, Polio und besonders Masern prüfen und bei Bedarf auffrischen. Auch das Auswärtige Amt hebt einen ausreichenden Schutz gegen Masern hervor.',
          'Hepatitis A und Typhus: Für Japan führen STIKO und DTG diese Impfungen nicht auf. Geht die Reise weiter in andere Länder Asiens, etwa nach Südostasien, kann das anders sein.',
          'Hepatitis B: nach individueller Einschätzung, etwa bei längeren Aufenthalten, Tattoos oder Piercings, medizinischen Eingriffen oder neuen Sexualkontakten.',
          'Japanische Enzephalitis: kommt nach STIKO und DTG auf allen Inseln vor, übertragen wird vor allem von Juni bis Oktober. Erkrankungen sind selten, das Infektionsrisiko ist deutlich niedriger als etwa in Indonesien. Empfohlen wird die Impfung für Aufenthalte in der Übertragungszeit, vor allem bei Aufenthalten über vier Wochen, wiederholten Reisen, Ausbrüchen und absehbaren Aufenthalten nahe Reisfeldern oder Schweinehaltung – auch außerhalb ländlicher Gebiete. Für kurze Städtereisen rät die US-Gesundheitsbehörde CDC nicht dazu.',
          'FSME: sehr selten – nach STIKO und DTG gab es in den letzten 30 Jahren weniger als zehn Erkrankungen, alle auf der Nordinsel Hokkaido. Die Impfung kommt infrage, wenn Sie dort beim Wandern, Zelten oder Arbeiten in der Natur Zecken ausgesetzt sind. Nach STIKO schützt sie auch vor dem fernöstlichen Virustyp, der in Japan vorkommt.',
          'Tollwut: Japan gilt nach STIKO und DTG als weitestgehend frei von Tollwut bei Hunden; eine vorbeugende Impfung wird nicht routinemäßig empfohlen.',
        ],
        en: [
          'Routine vaccinations: check tetanus, diphtheria, whooping cough, polio and especially measles, and boost if needed. The German Federal Foreign Office also stresses adequate protection against measles.',
          'Hepatitis A and typhoid: STIKO and DTG do not list these vaccinations for Japan. If your trip continues to other countries in Asia, such as Southeast Asia, this may be different.',
          'Hepatitis B: based on individual assessment, for example for longer stays, tattoos or piercings, medical procedures or new sexual contacts.',
          'Japanese encephalitis: according to STIKO and DTG it occurs on all islands, with transmission mainly from June to October. Cases are rare and the risk of infection is much lower than in Indonesia, for example. Vaccination is recommended for stays during the transmission season, especially for stays of more than four weeks, repeated trips, outbreaks and foreseeable stays near rice fields or pig farming – including outside rural areas. For short city trips, the US Centers for Disease Control and Prevention (CDC) advise against it.',
          'Tick-borne encephalitis (TBE): very rare – according to STIKO and DTG there have been fewer than ten cases in the last 30 years, all on the northern island of Hokkaido. Vaccination may be considered if you will be exposed to ticks there while hiking, camping or working outdoors. According to STIKO it also protects against the Far Eastern virus subtype found in Japan.',
          'Rabies: according to STIKO and DTG, Japan is considered largely free of rabies in dogs; pre-exposure vaccination is not routinely recommended.',
        ],
      },
      links: [jeLink, { label: { de: 'FSME', en: 'Tick-borne encephalitis (TBE)' }, path: '/krankheitsbilder/fsme' }, { label: { de: 'Hepatitis B', en: 'Hepatitis B' }, path: '/krankheitsbilder/hepatitis-b' }],
    },
    {
      id: 'malaria',
      heading: { de: 'Malaria', en: 'Malaria' },
      body: {
        de: [
          'In Japan besteht nach den DTG-Empfehlungen 2026 kein Malariarisiko. Eine vorbeugende Tabletteneinnahme oder ein Notfallmedikament ist nicht nötig.',
        ],
        en: [
          'According to the DTG recommendations 2026 there is no malaria risk in Japan. Neither preventive tablets nor an emergency standby treatment is needed.',
        ],
      },
      list: {
        de: [
          'Mückenschutz bleibt im Sommer trotzdem sinnvoll – wegen der Japanischen Enzephalitis, deren Mücken vor allem in der Dämmerung und nachts stechen.',
          'Wer Japan mit einem Malariagebiet kombiniert, etwa in Südostasien, braucht für diesen Reiseabschnitt eine eigene Malaria-Beratung.',
        ],
        en: [
          'Mosquito protection is still sensible in summer – because of Japanese encephalitis, whose mosquitoes bite mainly at dusk and at night.',
          'If you combine Japan with a malaria area, for example in Southeast Asia, you need separate malaria advice for that part of the trip.',
        ],
      },
      callout: {
        variant: 'caution',
        title: { de: 'Fieber nach der Reise', en: 'Fever after the trip' },
        text: {
          de: 'Fieber während der Reise oder in den Wochen danach sollte ärztlich abgeklärt werden. Weisen Sie dabei auf Ihre Reise hin. Waren Sie zusätzlich in einem Malariagebiet, muss Fieber sofort abgeklärt werden.',
          en: 'Fever during the trip or in the weeks afterwards should be checked by a doctor. Mention your trip. If you were also in a malaria area, fever must be checked immediately.',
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
          'Zecken: Beim Wandern lange Kleidung tragen und ein Schutzmittel verwenden, das auch gegen Zecken wirkt; den Körper abends absuchen und Zecken rasch entfernen.',
          'Hand-Fuß-Mund-Krankheit: tritt in Japan immer wieder gehäuft auf. Bei guter Händehygiene sieht das Auswärtige Amt kein erhöhtes Risiko für Reisende, auch nicht für Kinder.',
          'Tierbisse: Auch wenn Tollwut bei Hunden in Japan praktisch keine Rolle spielt, eine Biss- oder Kratzwunde sofort gründlich mit Seife und Wasser auswaschen und ärztlich ansehen lassen. Fledermäuse nicht anfassen.',
        ],
        en: [
          'Ticks: when hiking, wear long clothing and use a repellent that also works against ticks; check your body in the evening and remove ticks promptly.',
          'Hand, foot and mouth disease: outbreaks occur in Japan again and again. With good hand hygiene, the German Federal Foreign Office sees no increased risk for travellers, including children.',
          'Animal bites: even though rabies in dogs plays practically no role in Japan, wash any bite or scratch wound thoroughly with soap and water straight away and have it seen by a doctor. Do not touch bats.',
        ],
      },
      links: [{ label: { de: 'FSME', en: 'Tick-borne encephalitis (TBE)' }, path: '/krankheitsbilder/fsme' }, rabiesLink],
    },
    {
      id: 'reisetipps',
      heading: { de: 'Tipps für unterwegs', en: 'Tips for your trip' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Medikamente: Verschreibungspflichtige Medikamente dürfen ohne Genehmigung bis zu einem Monatsbedarf eingeführt werden. Für größere Mengen braucht es vor der Abreise eine Einfuhrbestätigung der japanischen Behörden. Amphetaminhaltige ADHS-Mittel, etwa mit Dexamfetamin, sind in Japan ganz verboten, auch zur Behandlung und mit ärztlichem Rezept; die Einfuhr von Aufputschmitteln führt nach Angaben des Auswärtigen Amts häufig zur Festnahme. Starke Schmerzmittel aus der Gruppe der Betäubungsmittel und andere ADHS-Medikamente sind nur mit vorheriger Genehmigung erlaubt – klären Sie das frühzeitig.',
          'Medizinische Versorgung: mit Europa vergleichbar. In Großstädten gibt es englisch- und deutschsprachige Ärztinnen und Ärzte, die deutschen Auslandsvertretungen helfen bei der Suche. Viele Krankenhäuser behandeln ausländische Patienten nur gegen Vorkasse – eine Auslandsreisekrankenversicherung mit Rücktransport ist wichtig.',
          'Erdbeben und Tsunami: In Japan werden jedes Jahr rund 1.500 Erdbeben registriert; starke Beben können Tsunami-Warnungen auslösen. Warnungen und Anweisungen der Behörden immer befolgen.',
          'Taifune und Schnee: Taifune treffen vor allem im Spätsommer den Süden und Westen. Von Dezember bis März sind in West-Honshu und auf Hokkaido Schneestürme mit Lawinen- und Erdrutschgefahr möglich.',
          'Vulkane: Für mehrere Vulkane, etwa auf Kyushu, gelten erhöhte Warnstufen oder Sperrzonen – Absperrungen und Hinweise vor Ort beachten.',
          'Bären: In Japan leben viele Schwarz- und Braunbären, die auch in Siedlungen und an Straßen auftauchen. Abstand halten, ruhig bleiben und nicht wegrennen.',
        ],
        en: [
          'Medicines: prescription medicines up to one month\'s supply may be brought in without a permit. Larger quantities need an import confirmation from the Japanese authorities before departure. ADHD medicines containing amphetamine, such as dexamfetamine, are banned in Japan altogether, even for treatment and with a prescription; according to the German Federal Foreign Office, bringing in stimulants frequently leads to arrest. Strong painkillers classed as narcotics and other ADHD medicines are only allowed with prior permission – clarify this in good time.',
          'Medical care: comparable to Europe. In large cities there are English- and German-speaking doctors, and the German missions can help you find them. Many hospitals treat foreign patients only against advance payment – travel health insurance that covers repatriation is important.',
          'Earthquakes and tsunamis: around 1,500 earthquakes are recorded in Japan every year; strong quakes can trigger tsunami warnings. Always follow warnings and instructions from the authorities.',
          'Typhoons and snow: typhoons mainly hit the south and west in late summer. From December to March, snowstorms with a risk of avalanches and landslides are possible in western Honshu and on Hokkaido.',
          'Volcanoes: raised alert levels or exclusion zones apply to several volcanoes, for example on Kyushu – observe closures and local notices.',
          'Bears: Japan has large populations of black and brown bears, which also appear in villages and on roads. Keep your distance, stay calm and do not run away.',
        ],
      },
      links: [
        { label: { de: 'Allgemeine Reisetipps', en: 'General travel tips' }, path: '/reisetipps' },
        { label: { de: 'Reiseapotheke – Checkliste', en: 'Travel first-aid kit – checklist' }, path: '/reiseapotheke' },
      ],
    },
    planningSection({
      de: 'Die Impfung gegen Japanische Enzephalitis braucht zwei Termine im Abstand von vier Wochen; für Erwachsene bis 65 Jahre ist auch ein Schnellschema mit sieben Tagen Abstand möglich. Abgeschlossen sein sollte sie mindestens eine Woche vor der Reise.',
      en: 'Vaccination against Japanese encephalitis needs two appointments four weeks apart; for adults up to 65, an accelerated schedule with seven days between doses is also possible. It should be completed at least one week before the trip.',
    }),
  ],
  faq: [
    {
      q: { de: 'Welche Impfungen sind für Japan vorgeschrieben?', en: 'Which vaccinations are required for Japan?' },
      a: {
        de: 'Keine. STIKO und DTG empfehlen aktuelle Standardimpfungen, besonders gegen Masern. Je nach Reisezeit, Dauer und Region können die Impfungen gegen Japanische Enzephalitis, gegen FSME für Hokkaido oder gegen Hepatitis B infrage kommen – das klären wir in der Beratung.',
        en: 'None. STIKO and DTG recommend up-to-date routine vaccinations, especially against measles. Depending on the season, duration and region, vaccination against Japanese encephalitis, against TBE for Hokkaido or against hepatitis B may be considered – we clarify this in the consultation.',
      },
    },
    {
      q: { de: 'Brauche ich für Japan eine Impfung gegen Japanische Enzephalitis?', en: 'Do I need a Japanese encephalitis vaccination for Japan?' },
      a: {
        de: 'Das hängt von der Reise ab. STIKO und DTG empfehlen sie für Aufenthalte in der Übertragungszeit, in Japan vor allem Juni bis Oktober – besonders bei Aufenthalten über vier Wochen, wiederholten Reisen oder absehbaren Aufenthalten nahe Reisfeldern und Schweinehaltung. Erkrankungen sind in Japan selten. Ob die Impfung für Ihre Route sinnvoll ist, besprechen wir in der Beratung.',
        en: 'It depends on the trip. STIKO and DTG recommend it for stays during the transmission season, in Japan mainly June to October – especially for stays of more than four weeks, repeated trips or foreseeable stays near rice fields and pig farming. Cases are rare in Japan. We discuss in the consultation whether vaccination makes sense for your route.',
      },
    },
    {
      q: { de: 'Gibt es in Japan Malaria oder Tollwut?', en: 'Is there malaria or rabies in Japan?' },
      a: {
        de: 'Malaria nicht: Nach den DTG-Empfehlungen 2026 besteht in Japan kein Malariarisiko. Japan gilt außerdem als weitestgehend frei von Tollwut bei Hunden; eine vorbeugende Tollwutimpfung empfehlen STIKO und DTG deshalb nicht routinemäßig.',
        en: 'No malaria: according to the DTG recommendations 2026 there is no malaria risk in Japan. Japan is also considered largely free of rabies in dogs, so STIKO and DTG do not routinely recommend pre-exposure rabies vaccination.',
      },
    },
    {
      q: { de: 'Darf ich meine Medikamente nach Japan mitnehmen?', en: 'Can I take my medicines to Japan?' },
      a: {
        de: 'Verschreibungspflichtige Medikamente bis zu einem Monatsbedarf ja, ohne Genehmigung. Für größere Mengen brauchen Sie vorab eine Einfuhrbestätigung der japanischen Behörden. Amphetaminhaltige ADHS-Mittel, etwa mit Dexamfetamin, sind in Japan ganz verboten, auch zur Behandlung und mit ärztlichem Rezept; die Einfuhr von Aufputschmitteln führt nach Angaben des Auswärtigen Amts häufig zur Festnahme. Starke Schmerzmittel aus der Gruppe der Betäubungsmittel und andere ADHS-Medikamente sind nur mit vorheriger Genehmigung erlaubt.',
        en: 'Prescription medicines up to one month\'s supply, yes, without a permit. For larger quantities you need an import confirmation from the Japanese authorities in advance. ADHD medicines containing amphetamine, such as dexamfetamine, are banned in Japan altogether, even for treatment and with a prescription; according to the German Federal Foreign Office, bringing in stimulants frequently leads to arrest. Strong painkillers classed as narcotics and other ADHD medicines are only allowed with prior permission.',
      },
    },
  ],
  sourceIds: [
    'stikoReise2026', 'stikoReiseLaender2026', 'dtgReiseimpfungen2026', 'dtgMalariaLaender2026', 'dtgMalaria2026',
    'aaJapan', 'cdcJapan', 'mhlwArzneimittelJapan', 'mhlwVerboteneArzneimittelJapan', 'whoYellowFeverCountries',
  ],
  lastReviewed: new Date('2026-12-07'),
  related: [
    { label: { de: 'Reiseziele in Asien', en: 'Destinations in Asia' }, path: '/reiseziele/asien' },
    { label: { de: 'Thailand', en: 'Thailand' }, path: '/reiseziele/asien/thailand' },
  ],
};
