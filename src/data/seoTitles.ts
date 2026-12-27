/**
 * Suchmaschinen-Titel (<title>) für die wichtigsten Seiten – mit Ortsbezug
 * „Langenfeld", damit lokale Suchen („Reiseimpfung Langenfeld") die Praxis
 * finden. Schlüssel = logischer Pfad ohne Sprachpräfix und ohne Slash am Ende.
 * Seiten ohne Eintrag behalten den Standard „{Seitentitel} · Polaris".
 * Die sichtbare Überschrift (H1) der Seite bleibt davon unberührt.
 */
import type { Localized } from './types';
import { NACHWEISE_IM_ANGEBOT } from './ausland/stand';

export const seoTitles: Record<string, Localized> = {
  '/': {
    de: 'Reisemedizin & Reiseimpfungen in Langenfeld | Polaris',
    en: 'English-speaking Travel Clinic near Düsseldorf | Polaris',
  },
  '/praevention': {
    de: 'Gesundheitscheck & Prävention, Langenfeld bei Düsseldorf | Polaris',
    en: 'Preventive Health & Check-ups near Düsseldorf | Polaris',
  },
  // 05.12.2026: „Blutentnahme“ stand in keinem Titel; die Seite ist die Leistungsseite für
  // „Blutentnahme/Blutabnahme Langenfeld“, der Ratgeber unten beantwortet „Blut abnehmen lassen“.
  '/praevention/laborwerte-check': {
    de: 'Blutentnahme & Blutwerte in Langenfeld bei Düsseldorf | Polaris',
    en: 'Blood Tests in Langenfeld near Düsseldorf, No Referral | Polaris',
  },
  // 27.12.2026: Blut-Check-up (festes Paket, online gebucht); gesucht wird „blutwerte checken lassen“.
  '/praevention/blut-check-up': {
    de: 'Blut-Check-up in Langenfeld: Blutwerte checken lassen | Polaris',
    en: 'Blood Check-up in Langenfeld near Düsseldorf | Polaris',
  },
  // 04.12.2026: Gesucht wird „haarausfall arzt“, kaum „haarsprechstunde“; beides steht jetzt vorn.
  '/praevention/haare': {
    de: 'Haarausfall: Arzt & Haarsprechstunde in Langenfeld | Polaris',
    en: 'Hair Loss Consultation in Langenfeld near Düsseldorf | Polaris',
  },
  // 04.12.2026: „blutabnahme“ und „blut abnehmen lassen“ standen in keinem Titel.
  // 05.12.2026: Der Ratgeber zielt auf die Frage („Blut abnehmen lassen: wo, Kosten, nüchtern“),
  // die Leistungsseite auf „Blutentnahme/Blutabnahme Langenfeld“; so stehen sich beide nicht im Weg.
  '/ratgeber/blut-abnehmen-lassen': {
    de: 'Blut abnehmen lassen in Langenfeld: Wo, Kosten, nüchtern? | Polaris',
    en: 'Blood Draw in Langenfeld near Düsseldorf, No Referral | Polaris',
  },
  '/praevention/haare/prp': {
    de: 'PRP bei Haarausfall, Langenfeld bei Düsseldorf: Kosten | Polaris',
    en: 'PRP for Hair Loss near Düsseldorf: Procedure, Costs | Polaris',
  },
  '/ratgeber/blutwerte-erklaert': {
    de: 'Welche Blutwerte wofür? Ärztlich erklärt | Polaris',
    en: 'Which Blood Values for What? Explained | Polaris',
  },
  '/praevention/gesundheitscheck': {
    de: 'Gesundheitscheck privat in Langenfeld bei Düsseldorf | Polaris',
    en: 'Private Health Check-up in Langenfeld | Polaris',
  },
  '/praevention/gewicht-und-stoffwechsel': {
    de: 'Ernährung, Gewicht & Stoffwechsel beim Arzt, Langenfeld | Polaris',
    en: 'Weight & Metabolic Health, Medically Guided | Polaris',
  },
  '/praevention/wechseljahre': {
    de: 'Sprechstunde Wechseljahre in Langenfeld | Polaris',
    en: 'Menopause Consultation in Langenfeld | Polaris',
  },
  '/praevention/maenner-check-up': {
    de: 'Check-up für Männer ab 40 in Langenfeld | Polaris',
    en: 'Men’s Health Check-up 40+ in Langenfeld | Polaris',
  },
  '/praevention/check-up-60-plus': {
    de: 'Gesund älter werden: Check-up 60+ in Langenfeld | Polaris',
    en: 'Health Check-up 60+ in Langenfeld | Polaris',
  },
  // Bluttest nach Thema (Seiten entstehen erst mit PUBLIC_LABORPROFILE=an, siehe src/data/labor/profile.ts)
  '/bluttest': {
    de: 'Bluttest in Langenfeld: welche Blutwerte wofür | Polaris',
    en: 'Blood Tests in Langenfeld: Which Values for What | Polaris',
  },
  '/praevention/kosten': {
    de: 'Kosten Gesundheitscheck & Prävention nach GOÄ | Polaris',
    en: 'Preventive Care: Example Fees under the GOÄ | Polaris',
  },
  '/praevention/termin': {
    de: 'Termin Prävention & Check-up in Langenfeld | Polaris',
    en: 'Book a Prevention Appointment in Langenfeld | Polaris',
  },
  '/praevention/schlaf-und-jetlag': {
    de: 'Sprechstunde Schlaf und Jetlag in Langenfeld | Polaris',
    en: 'Sleep & Jet Lag Consultation in Langenfeld | Polaris',
  },
  '/praevention/muskel-kompass': {
    de: 'Muskel-Kompass 40+: Kraft und Ausdauer in Langenfeld | Polaris',
    en: 'Muscle Check 40+: Strength & Fitness in Langenfeld | Polaris',
  },
  '/leistungen/gelbfieberimpfung': {
    de: 'Gelbfieberimpfung in Langenfeld – Termin & Kosten | Polaris',
    en: 'Yellow Fever Vaccination in Langenfeld | Polaris',
  },
  '/leistungen/reiseimpfungen': {
    de: 'Reiseimpfungen in Langenfeld: Was brauche ich? | Polaris',
    en: 'Travel Vaccinations in Langenfeld | Polaris',
  },
  '/leistungen/reiseberatung': {
    de: 'Reisemedizinische Beratung in Langenfeld | Polaris',
    en: 'Travel Health Consultation in Langenfeld | Polaris',
  },
  '/leistungen/fsme-impfung': {
    de: 'FSME-Impfung in Langenfeld | Polaris',
    en: 'TBE Vaccination in Langenfeld | Polaris',
  },
  // Entwurf 12.11.2026 (HPV, Gürtelrose)
  '/leistungen/hpv-impfung-erwachsene': {
    de: 'HPV-Impfung für Erwachsene in Langenfeld | Polaris',
    en: 'HPV Vaccination for Adults in Langenfeld | Polaris',
  },
  '/leistungen/guertelrose-impfung': {
    de: 'Gürtelrose-Impfung in Langenfeld – Termin & Kosten | Polaris',
    en: 'Shingles Vaccination in Langenfeld | Polaris',
  },
  '/leistungen/malaria': {
    de: 'Malariaprophylaxe & Malaria-Beratung in Langenfeld | Polaris',
    en: 'Malaria Prevention Advice in Langenfeld | Polaris',
  },
  '/ausland': {
    de: NACHWEISE_IM_ANGEBOT
      ? 'Impfungen & Nachweise fürs Ausland in Langenfeld | Polaris'
      : 'Impfungen & Beratung fürs Ausland in Langenfeld | Polaris',
    en: NACHWEISE_IM_ANGEBOT
      ? 'Vaccinations & Forms for Time Abroad, Langenfeld | Polaris'
      : 'Vaccinations & Advice for Time Abroad, Langenfeld | Polaris',
  },
  '/ausland/auslandssemester': {
    de: NACHWEISE_IM_ANGEBOT
      ? 'Impfnachweis Auslandssemester in Langenfeld | Polaris'
      : 'Impfungen vor dem Auslandssemester, Langenfeld | Polaris',
    en: NACHWEISE_IM_ANGEBOT
      ? 'Immunization Form for Study Abroad, Langenfeld | Polaris'
      : 'Vaccinations Before Study Abroad, Langenfeld | Polaris',
  },
  '/ausland/nachweise': {
    de: 'Englische Impfbescheinigung und Nachweise fürs Ausland | Polaris',
    en: 'English Vaccination Certificate & Forms, Langenfeld | Polaris',
  },
  '/ausland/pilgerreisen': {
    de: 'Pilgerreise: Impfungen & Beratung in Langenfeld | Polaris',
    en: 'Pilgrimage: Vaccinations & Advice, Langenfeld | Polaris',
  },
  '/ausland/pilgerreisen/umra-hadsch': {
    de: 'Umrah & Hadsch: Impfnachweis & Beratung, Langenfeld | Polaris',
    en: 'Umrah & Hajj: Vaccination Rules, Langenfeld | Polaris',
  },
  '/ausland/pilgerreisen/jakobsweg': {
    de: 'Jakobsweg: Impfungen und Gesundheit unterwegs | Polaris',
    en: 'Camino de Santiago: Health Advice, Langenfeld | Polaris',
  },
  '/ausland/auslandsjahr': {
    de: NACHWEISE_IM_ANGEBOT
      ? 'Auslandsjahr: Impfungen & Formular in Langenfeld | Polaris'
      : 'Auslandsjahr: Impfungen & Impfpass in Langenfeld | Polaris',
    en: NACHWEISE_IM_ANGEBOT
      ? 'Exchange Year: Vaccinations & Forms, Langenfeld | Polaris'
      : 'Exchange Year: Vaccinations & Advice, Langenfeld | Polaris',
  },
  '/ausland/au-pair': {
    de: NACHWEISE_IM_ANGEBOT
      ? 'Au-pair, auch USA: Gesundheitsformular und Impfungen | Polaris'
      : 'Au-pair: Impfungen & Impfpass in Langenfeld | Polaris',
    en: NACHWEISE_IM_ANGEBOT
      ? 'Au Pair Medical Form & Vaccinations, Langenfeld | Polaris'
      : 'Au Pair Vaccinations & Advice, Langenfeld | Polaris',
  },
  '/ausland/work-and-travel': {
    de: 'Work & Travel: Impfungen & Beratung in Langenfeld | Polaris',
    en: 'Work & Travel Vaccinations & Advice, Langenfeld | Polaris',
  },
  '/ausland/gesundheitszeugnis-visum': {
    de: 'Gesundheitszeugnis fürs Visum in Langenfeld | Polaris',
    en: 'Medical Certificate for a Visa in Langenfeld | Polaris',
  },
  '/ausland/flug-kreuzfahrt-attest': {
    de: 'Flugattest und Kreuzfahrt-Formular vom Arzt | Polaris',
    en: 'Fit-to-Fly Certificate & Cruise Forms, Langenfeld | Polaris',
  },
  '/gutschein': {
    de: 'Wertgutschein für die Praxis in Langenfeld | Polaris',
    en: 'Gift Voucher for the Practice in Langenfeld | Polaris',
  },
  // 05.12.2026 (Gesamtabgleich): allgemeine Seiten nennen das ganze Angebot. Reise-Titel unverändert.
  '/team': {
    de: 'Arztpraxis für Reisemedizin, Impfungen & Prävention | Polaris',
    en: 'Medical Practice for Travel Medicine & Prevention | Polaris',
  },
  '/leistungen': {
    de: 'Leistungen: Reisemedizin, Impfungen & Prävention | Polaris',
    en: 'Services: Travel Medicine, Vaccinations & Prevention | Polaris',
  },
  '/faq': {
    de: 'Häufige Fragen: Reiseimpfung, Blutabnahme, Kosten | Polaris',
    en: 'FAQ: Travel Vaccination, Blood Tests, Costs | Polaris',
  },
  '/kosten': {
    de: 'Preise nach GOÄ – Reisemedizin Langenfeld | Polaris',
    en: 'Fees & Billing – Travel Clinic Langenfeld | Polaris',
  },
  '/termin': {
    de: 'Reiseimpfung in Langenfeld: Termin buchen | Polaris',
    en: 'Book a Travel Vaccination Appointment | Polaris',
  },
  '/kontakt': {
    de: 'Anfahrt & Kontakt – Reisemedizin Langenfeld | Polaris',
    en: 'Directions & Contact – Travel Clinic Langenfeld | Polaris',
  },
  '/ratgeber': {
    de: 'Ratgeber Reiseimpfung & Reisemedizin | Polaris Langenfeld',
    en: 'Travel Vaccination & Travel Health Guides | Polaris',
  },
  '/ratgeber/reiseimpfung-kosten-krankenkasse': {
    de: 'Was kostet eine Reiseimpfung? Kosten & Kasse | Polaris',
    en: 'Travel Vaccination Costs & Reimbursement | Polaris',
  },
  '/ratgeber/wann-vor-der-reise-impfen': {
    de: 'Wann vor der Reise impfen? Vorlaufzeiten | Polaris',
    en: 'When to Get Travel Vaccinations Before a Trip | Polaris',
  },
  '/reiseziele/asien/thailand': {
    de: 'Impfungen für Thailand – Reisemedizin Langenfeld | Polaris',
    en: 'Thailand Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/asien/indien': {
    de: 'Impfungen für Indien: Typhus, Hepatitis A & mehr | Polaris',
    en: 'India Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/asien/indonesien-bali': {
    de: 'Impfungen für Bali & Indonesien | Polaris Langenfeld',
    en: 'Bali & Indonesia Travel Vaccinations | Polaris',
  },
  '/reiseziele/afrika/kenia': {
    de: 'Impfungen für Kenia: Gelbfieber, Malaria & mehr | Polaris',
    en: 'Kenya Travel Vaccinations & Malaria Advice | Polaris',
  },
  '/reiseziele/afrika/tansania-sansibar': {
    de: 'Impfungen für Tansania & Sansibar | Polaris Langenfeld',
    en: 'Tanzania & Zanzibar Travel Vaccinations | Polaris',
  },
  '/reiseziele/asien/vietnam': {
    de: 'Impfungen für Vietnam – Reisemedizin Langenfeld | Polaris',
    en: 'Vietnam Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/asien/sri-lanka': {
    de: 'Impfungen für Sri Lanka: Tollwut, Dengue & mehr | Polaris',
    en: 'Sri Lanka Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/asien/philippinen': {
    de: 'Impfungen für die Philippinen | Polaris Langenfeld',
    en: 'Philippines Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/lateinamerika/brasilien': {
    de: 'Impfungen für Brasilien: Gelbfieber & Malaria | Polaris',
    en: 'Brazil Travel Vaccinations & Yellow Fever | Polaris',
  },
  '/reiseziele/lateinamerika/peru': {
    de: 'Impfungen für Peru: Gelbfieber, Höhe & Malaria | Polaris',
    en: 'Peru Travel Vaccinations & Altitude Advice | Polaris',
  },
  '/reiseziele/lateinamerika/mexiko': {
    de: 'Impfungen für Mexiko – Reisemedizin Langenfeld | Polaris',
    en: 'Mexico Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/afrika/suedafrika': {
    de: 'Impfungen für Südafrika: Gelbfieber & Malaria | Polaris',
    en: 'South Africa Travel Vaccinations & Malaria | Polaris',
  },
  '/reiseziele/lateinamerika/dominikanische-republik': {
    de: 'Impfungen für die Dominikanische Republik | Polaris',
    en: 'Dominican Republic Travel Vaccinations | Polaris',
  },
  '/reiseziele/asien/japan': {
    de: 'Impfungen für Japan – Reisemedizin Langenfeld | Polaris',
    en: 'Japan Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/naher-osten-nordafrika/aegypten': {
    de: 'Impfungen für Ägypten: Gelbfieber, Polio & mehr | Polaris',
    en: 'Egypt Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/afrika/mauritius': {
    de: 'Impfungen für Mauritius: Gelbfieber & Chikungunya | Polaris',
    en: 'Mauritius Travel Vaccinations | Polaris Langenfeld',
  },
  '/reiseziele/afrika/namibia': {
    de: 'Impfungen für Namibia: Malaria, Tollwut & mehr | Polaris',
    en: 'Namibia Travel Vaccinations & Malaria | Polaris',
  },
  '/reiseziele/ozeanien/australien': {
    de: 'Impfungen für Australien, auch Work & Travel | Polaris',
    en: 'Australia Travel Vaccinations | Polaris Langenfeld',
  },
  '/ratgeber/gelbfieberimpfung-kosten': {
    de: 'Gelbfieberimpfung: Kosten & Gültigkeit | Polaris Langenfeld',
    en: 'Yellow Fever Vaccination: Cost & Validity | Polaris',
  },
  '/ratgeber/tollwutimpfung-vor-der-reise': {
    de: 'Tollwutimpfung vor der Reise: Schema & Kosten | Polaris',
    en: 'Rabies Vaccination Before Travel | Polaris Langenfeld',
  },
  // Ratgeberreihe zu einzelnen Blutwerten (04.12.2026)
  '/ratgeber/lipoprotein-a': {
    de: 'Lipoprotein(a): einmal im Leben messen? Kosten | Polaris',
    en: 'Lipoprotein(a): Test Once in a Lifetime? Costs | Polaris',
  },
  '/ratgeber/ferritin-eisenmangel': {
    de: 'Eisenmangel testen lassen: Ferritin & Kosten | Polaris Langenfeld',
    en: 'Iron Deficiency Test: Ferritin & Costs | Polaris Langenfeld',
  },
  '/ratgeber/schilddruesenwert-tsh': {
    de: 'Schilddrüse testen lassen: TSH-Wert & Kosten | Polaris Langenfeld',
    en: 'Thyroid Test: TSH Value & Costs | Polaris Langenfeld',
  },
  '/ratgeber/cholesterin-blutfette': {
    de: 'Cholesterin testen lassen: LDL, HDL & Kosten | Polaris Langenfeld',
    en: 'Cholesterol Test: LDL, HDL & Costs | Polaris Langenfeld',
  },
  '/ratgeber/langzeitzucker-hba1c': {
    de: 'HbA1c testen lassen: Langzeitzucker & Kosten | Polaris Langenfeld',
    en: 'HbA1c Test: Long-term Blood Sugar & Costs | Polaris',
  },
  '/ratgeber/grosses-blutbild-kosten': {
    de: 'Großes Blutbild: Kosten als Selbstzahler | Polaris Langenfeld',
    en: 'Full Blood Count: Costs for Self-Payers | Polaris Langenfeld',
  },
  '/ratgeber/vitamin-d-test-beim-arzt': {
    de: 'Vitamin D testen lassen in Langenfeld: Kosten & Nutzen | Polaris',
    en: 'Vitamin D Test at the Doctor: Cost & Benefit | Polaris',
  },
  // 04.12.2026: Überblick zu „was tun bei haarausfall“, „haarausfall behandlung“, „haarausfall untersuchung“.
  '/ratgeber/haarausfall-was-tun': {
    de: 'Haarausfall: Was tun? Ursachen, Untersuchung, Behandlung | Polaris',
    en: 'Hair Loss: What to Do? Causes, Tests, Treatments | Polaris',
  },
  // 05.12.2026 (Stufe 2): zwei neue Ratgeber
  '/ratgeber/haarausfall-frauen': {
    de: 'Haarausfall bei Frauen: Ursachen, Blutwerte, Abklärung | Polaris',
    en: 'Hair Loss in Women: Causes, Blood Values, Assessment | Polaris',
  },
  '/ratgeber/blutabnahme-nuechtern': {
    de: 'Blutabnahme: nüchtern oder nicht? Essen, Trinken | Polaris',
    en: 'Blood Test: Fasting or Not? Eating, Drinking | Polaris',
  },
  '/ratgeber/haarausfall-ursachen': {
    de: 'Haarausfall: Ursachen und was Sie tun können | Polaris',
    en: 'Hair Loss: Causes and What You Can Do | Polaris',
  },
  '/ratgeber/haarausfall-welcher-arzt': {
    de: 'Haarausfall: Zu welchem Arzt? Rat aus Langenfeld | Polaris',
    en: 'Hair Loss: Which Doctor to See? | Polaris Langenfeld',
  },
  '/ratgeber/malaria-tabletten-rezept': {
    de: 'Malaria-Tabletten: Rezept & Beratung in Langenfeld | Polaris',
    en: 'Malaria Tablets: Prescription & Advice | Polaris',
  },
  '/unternehmen': {
    de: 'Reisemedizin für Firmen im Rheinland | Polaris Langenfeld',
    en: 'Travel Medicine for Companies in the Rhineland | Polaris',
  },
  // Seiten für die Nachbarstädte (12/2026), Titel wie in staedte.ts.
  '/leistungen/reiseimpfung-monheim': {
    de: 'Reiseimpfung & Gelbfieberimpfung für Monheim | Polaris',
    en: 'Travel & Yellow Fever Vaccination for Monheim | Polaris',
  },
  '/leistungen/reiseimpfung-leverkusen': {
    de: 'Reiseimpfung & Gelbfieberimpfung für Leverkusen | Polaris',
    en: 'Travel & Yellow Fever Vaccination for Leverkusen | Polaris',
  },
  '/leistungen/reiseimpfung-hilden': {
    de: 'Reiseimpfung & Gelbfieberimpfung für Hilden | Polaris',
    en: 'Travel & Yellow Fever Vaccination for Hilden | Polaris',
  },
  '/leistungen/reiseimpfung-solingen': {
    de: 'Reiseimpfung & Gelbfieberimpfung für Solingen | Polaris',
    en: 'Travel & Yellow Fever Vaccination for Solingen | Polaris',
  },
  '/leistungen/reiseimpfung-leichlingen': {
    de: 'Reiseimpfung & Gelbfieberimpfung für Leichlingen | Polaris',
    en: 'Travel & Yellow Fever Vaccination for Leichlingen | Polaris',
  },
  '/leistungen/reiseimpfung-duesseldorf-sued': {
    de: 'Reiseimpfung & Gelbfieberimpfung Düsseldorf-Süd | Polaris',
    en: 'Travel & Yellow Fever Vaccination for South Düsseldorf | Polaris',
  },
};
