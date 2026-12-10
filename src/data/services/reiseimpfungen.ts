/**
 * Leistung „Reiseimpfungen im Überblick" (DE/EN) — Orientierungsseite über das
 * Spektrum der Reise- und Standardimpfungen, belegt über das Quellen-Register.
 * Sachlich, ohne Heilversprechen, ohne Preisangaben (HWG-konform). Konkrete
 * Schemata bleiben bewusst allgemein – maßgeblich ist die individuelle Beratung.
 */
import type { ClinicalPage } from '../types';
import { stadtVerweise } from '../staedte';
import { NACHWEISE_IM_ANGEBOT } from '../ausland/stand';

export const reiseimpfungenService: ClinicalPage = {
  meta: {
    title: { de: 'Reiseimpfungen im Überblick', en: 'Travel vaccinations at a glance' },
    description: {
      de: 'Reiseimpfungen in Langenfeld, gut erreichbar aus Monheim, Hilden und Solingen: Überblick über Standard- und Pflichtimpfungen und den internationalen Impfnachweis.',
      en: 'Travel vaccinations in Langenfeld, easy to reach from Monheim, Hilden and Solingen: overview of standard and mandatory vaccinations and the international certificate.',
    },
    eyebrow: { de: 'Reiseimpfung in Langenfeld', en: 'Travel vaccinations in Langenfeld' },
    // Nicki 10.12.2026: oben im Werbeton; welche Impfungen passen, steht weiter unten (Lektorat 10.12.2026).
    lead: {
      de: 'Sagen Sie uns, wohin die Reise geht, und wir stellen den passenden Impfschutz zusammen. Die gängigen Reiseimpfstoffe haben wir in der Regel vorrätig, dann impfen wir gleich im selben Termin. Termine gibt es auch abends und samstags.',
      en: 'Tell us where you are travelling and we put together the protection you need. We usually have the common travel vaccines in stock, so we can vaccinate you in the same appointment. Appointments are also available in the evening and on Saturdays.',
    },
  },
  sections: [
    {
      id: 'standard',
      heading: { de: 'Zuerst prüfen wir Ihre Standardimpfungen', en: 'First, we check your standard vaccinations' },
      body: {
        de: [
          'Bringen Sie Ihren Impfpass mit. Oft fehlt nicht die exotische Impfung, sondern die Auffrischung einer alltäglichen. Die Ständige Impfkommission (STIKO) empfiehlt, eine Reise zum Anlass zu nehmen und fehlende Impfungen nachzuholen.',
          'Dazu gehören vor allem:',
        ],
        en: [
          'Please bring your vaccination record. Often what is missing is not an exotic vaccination but a booster of an everyday one. The German Standing Committee on Vaccination (STIKO) recommends using a trip as the occasion to catch up on missing vaccinations.',
          'These mainly include:',
        ],
      },
      list: {
        de: [
          'Tetanus (Wundstarrkrampf) und Diphtherie, oft gemeinsam aufgefrischt',
          'Keuchhusten (Pertussis) und Kinderlähmung (Poliomyelitis)',
          'Masern, Mumps und Röteln (MMR), besonders wenn unklar ist, ob Sie geschützt sind',
          'je nach persönlicher Situation auch Influenza, Pneumokokken und COVID-19',
        ],
        en: [
          'tetanus and diphtheria, often boosted together',
          'whooping cough (pertussis) and polio (poliomyelitis)',
          'measles, mumps and rubella (MMR), especially if it is unclear whether you are protected',
          'depending on your personal situation, also influenza, pneumococcus and COVID-19',
        ],
      },
    },
    {
      id: 'reiseimpfungen',
      heading: { de: 'Welche Reiseimpfungen je nach Ziel dazukommen', en: 'Which travel vaccinations your destination may call for' },
      body: {
        de: [
          'Je nach Ziel, Reisezeit und -stil kommen gezielte Reiseimpfungen hinzu. Welche davon für Sie infrage kommen, hängt von Ihrer individuellen Situation ab. Häufig beraten wir unter anderem zu:',
        ],
        en: [
          'Depending on destination, season and travel style, targeted travel vaccinations may be added. Which of these are relevant for you depends on your individual situation. We frequently advise on, among others:',
        ],
      },
      list: {
        de: [
          'Hepatitis A und Hepatitis B (Leberentzündungen)',
          'Typhus (über Wasser und Lebensmittel übertragen)',
          'Tollwut (Bissverletzungen, abgelegene Regionen, Langzeitaufenthalte)',
          'Meningokokken-Meningitis (u. a. „Meningitis-Gürtel“, Pilgerreisen)',
          'Japanische Enzephalitis (ländliches Asien, Reisanbaugebiete)',
          'Cholera (bestimmte Risikogebiete, Helfer in Ausbruchsgebieten)',
          'Dengue und Chikungunya (gezielte Reiseimpfungen nur für bestimmte Reisende oder Reisesituationen)',
          'Gelbfieber und FSME, jeweils ausführlich auf einer eigenen Seite beschrieben',
        ],
        en: [
          'hepatitis A and hepatitis B (inflammation of the liver)',
          'typhoid (transmitted via water and food)',
          'rabies (bite injuries, remote regions, long-term stays)',
          'meningococcal meningitis (e.g. the “meningitis belt”, pilgrimages)',
          'Japanese encephalitis (rural Asia, rice-growing areas)',
          'cholera (certain risk areas, aid workers in outbreak areas)',
          'dengue and chikungunya (targeted travel vaccinations only for certain travellers or travel situations)',
          'yellow fever and TBE (FSME), each described in detail on its own page',
        ],
      },
    },
    {
      id: 'pflicht',
      heading: { de: 'Wann ein Impfnachweis Pflicht ist', en: 'When proof of vaccination is required' },
      body: {
        de: [
          'Einzelne Länder verlangen bei der Einreise einen Impfnachweis. Am bekanntesten ist die Gelbfieberimpfung, die im Internationalen Impfausweis (ICVP) bescheinigt wird und nur in einer staatlich zugelassenen Gelbfieberimpfstelle erfolgen darf. Für bestimmte Reisen – etwa die Pilgerfahrt nach Saudi-Arabien – kann eine Meningokokken-Impfung vorgeschrieben sein.',
          'Polio: Wegen der weltweiten Polio-Lage gelten WHO-Sonderregeln. Bei längeren Aufenthalten (über vier Wochen) in betroffenen Ländern – etwa Pakistan oder Afghanistan – kann bei der Ausreise der Nachweis einer Polio-Impfung verlangt werden, die zwischen vier Wochen und zwölf Monaten zurückliegt. Für Reisen in Polio-Risikogebiete prüfen wir Ihren Impfschutz und frischen bei Bedarf auf.',
          'Einreisebestimmungen ändern sich. Maßgeblich sind die offiziellen Vorgaben des Ziellandes; wir prüfen mit Ihnen die aktuelle Lage und verweisen auf die Hinweise des Auswärtigen Amts und der WHO.',
        ],
        en: [
          'Some countries require proof of vaccination on entry. The best known is the yellow fever vaccination, which is certified in the International Certificate of Vaccination (ICVP) and may only be administered at a state-authorised yellow fever vaccination centre. For certain trips – such as the pilgrimage to Saudi Arabia – a meningococcal vaccination may be required.',
          'Polio: because of the global polio situation, special WHO rules apply. For longer stays (over four weeks) in affected countries – such as Pakistan or Afghanistan – proof of a polio vaccination given between four weeks and twelve months earlier may be required on departure. For travel to polio risk areas we check your protection and give a booster if needed.',
          'Entry requirements change. The official requirements of the destination country are decisive; we check the current situation with you and refer to the information from the Federal Foreign Office and the WHO.',
        ],
      },
      callout: {
        variant: 'important',
        title: { de: 'Gelbfieber nur in zugelassener Impfstelle', en: 'Yellow fever only at an authorised centre' },
        text: {
          de: 'Der gültige internationale Gelbfieber-Nachweis darf ausschließlich in einer staatlich zugelassenen Impfstelle ausgestellt werden und wird erst zehn Tage nach der Impfung wirksam. Details finden Sie auf unserer Seite zur Gelbfieberimpfung.',
          en: 'The valid international yellow fever certificate may only be issued at a state-authorised centre and only takes effect ten days after vaccination. Details can be found on our yellow fever vaccination page.',
        },
      },
    },
    {
      id: 'lebend-tot',
      heading: { de: 'Warum es auf Lebend- und Totimpfstoffe ankommt', en: 'Why live and inactivated vaccines matter' },
      body: {
        de: [
          'Man unterscheidet Totimpfstoffe (mit abgetöteten Erregern oder Erregerbestandteilen) und Lebendimpfstoffe (mit abgeschwächten, vermehrungsfähigen Erregern). Diese Unterscheidung ist wichtig: Lebendimpfstoffe – etwa gegen Gelbfieber oder Masern – sind bei stark geschwächtem Immunsystem oder in der Schwangerschaft in der Regel nicht geeignet. Mehrere Lebendimpfstoffe werden entweder am selben Tag oder im Abstand von mindestens vier Wochen gegeben.',
          'Gerade deshalb steht die individuelle Beratung am Anfang: Wir berücksichtigen Ihren Gesundheitszustand und planen die Reihenfolge der Impfungen sinnvoll.',
        ],
        en: [
          'A distinction is made between inactivated vaccines (containing killed pathogens or pathogen components) and live vaccines (containing weakened, replication-competent pathogens). This distinction matters: live vaccines – for example against yellow fever or measles – are generally not suitable for a severely weakened immune system or during pregnancy. Several live vaccines are given either on the same day or at least four weeks apart.',
          'This is precisely why the individual consultation comes first: we take your state of health into account and plan a sensible sequence of vaccinations.',
        ],
      },
    },
    {
      id: 'ablauf',
      heading: { de: 'Von der Beratung zur Impfung', en: 'From consultation to vaccination' },
      body: {
        de: [
          'Am Anfang steht die reisemedizinische Beratung mit einem schriftlichen Impfplan. Die gängigen Reiseimpfstoffe haben wir in der Regel vorrätig, dann impfen wir auf Wunsch gleich im Beratungstermin. Seltener benötigte Impfstoffe besorgen wir, oder Sie erhalten ein Privatrezept, und wir impfen in einem Folgetermin. FSME und Gelbfieber sind direkt in einem Termin buchbar.',
          'Mehrere fällige Impfungen lassen sich häufig im selben Termin kombinieren – was sinnvoll und verträglich ist, besprechen wir mit Ihnen.',
          'Termine vergeben wir nach Vereinbarung, auch samstags. Sie buchen online oder telefonisch.',
        ],
        en: [
          'It all starts with the travel-medicine consultation and a written vaccination plan. We usually have the common travel vaccines in stock, so we can vaccinate you in the consultation appointment if you wish. Less commonly needed vaccines we obtain, or you receive a private prescription, and the vaccination takes place at a follow-up appointment. TBE and yellow fever can be booked directly in a single appointment.',
          'Several due vaccinations can often be combined in the same appointment – we discuss with you what is sensible and well tolerated.',
          'Appointments are by arrangement, including Saturdays. You can book online or by phone.',
        ],
      },
    },
    {
      id: 'anfahrt',
      heading: { de: 'Gut erreichbar aus Monheim, Hilden und Umgebung', en: 'Easy to reach from Monheim, Hilden and the surrounding area' },
      body: {
        de: [
          'Unsere Praxis liegt am Leipziger Weg 5 (1. Etage) in Langenfeld-Richrath, nahe den Anschlussstellen Langenfeld-Richrath (A59) und Solingen (A3). Für Reiseimpfungen sind wir damit auch aus Monheim am Rhein, Hilden, Leichlingen, Solingen und Leverkusen gut erreichbar.',
          'Sprechstunden finden nach Vereinbarung statt; Termine buchen Sie online oder telefonisch.',
        ],
        en: [
          'Our practice is at Leipziger Weg 5 (1st floor) in Langenfeld-Richrath, close to the Langenfeld-Richrath (A59) and Solingen (A3) motorway junctions. This makes us easy to reach for travel vaccinations from Monheim am Rhein, Hilden, Leichlingen, Solingen and Leverkusen as well.',
          'Consultations are by appointment; you can book online or by phone.',
        ],
      },
      links: stadtVerweise('reise'),
    },
  ],
  sourceIds: ['stikoImpfempfehlungen', 'dtgReiseimpfungen', 'auswaertigesAmt', 'whoYellowFeverCountries'],
  lastReviewed: new Date('2026-06-16'),
  related: [
    { label: NACHWEISE_IM_ANGEBOT ? { de: 'Impfungen und Nachweise fürs Ausland', en: 'Vaccinations and certificates for time abroad' } : { de: 'Impfungen fürs Ausland', en: 'Vaccinations for time abroad' }, path: '/ausland' },
    { label: { de: 'Pilgerreisen', en: 'Pilgrimages' }, path: '/ausland/pilgerreisen' },
    { label: { de: 'Reisemedizinische Beratung', en: 'Travel medicine consultation' }, path: '/leistungen/reiseberatung' },
    { label: { de: 'Gelbfieberimpfung', en: 'Yellow fever vaccination' }, path: '/leistungen/gelbfieberimpfung' },
    { label: { de: 'FSME-Impfung', en: 'TBE (FSME) vaccination' }, path: '/leistungen/fsme-impfung' },
    { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
    { label: { de: 'Dengue-Fieber', en: 'Dengue fever' }, path: '/krankheitsbilder/dengue' },
    { label: { de: 'Chikungunya', en: 'Chikungunya' }, path: '/krankheitsbilder/chikungunya' },
    { label: { de: 'Risikogebiete', en: 'Risk areas' }, path: '/risikogebiete' },
    { label: { de: 'Kontakt & Anfahrt', en: 'Contact & directions' }, path: '/kontakt' },
  ],
};
