/**
 * Inhalt der Seite „Kosten & Abrechnung". Transparente Preisorientierung nach
 * der Gebührenordnung für Ärzte (GOÄ). Alle Beträge sind ausdrücklich
 * unverbindliche Richtwerte; der endgültige Betrag richtet sich nach dem
 * tatsächlichen Aufwand im Einzelfall (§ 5 GOÄ) und wird vor der Behandlung
 * vereinbart (§ 630c BGB). Bewusst HWG-konform: sachliche Preisinformation,
 * keine Heilversprechen, keine Werbeaussagen.
 */
import type { Localized } from './types';
import { GUTSCHEIN_IM_ANGEBOT, NACHWEISE_IM_ANGEBOT } from './ausland/stand';
import { sprechstundeSichtbar } from './praevention/sprechstunde';
import { sprechstundePreis, caDe, caEn } from './praevention/preise';

/** Eine Zeile in der Preisübersicht. */
export interface PriceItem {
  /** Bezeichnung der Leistung. */
  service: Localized;
  /** Was enthalten ist / wie sich der Posten erklärt. */
  detail: Localized;
  /** Preis-Richtwert, z. B. „ca. 50 €" oder „ca. 38 € + Impfstoff". */
  price: Localized;
}

/** Eine thematische Gruppe von Preiszeilen. */
export interface PriceGroup {
  id: string;
  heading: Localized;
  /** Optionaler erläuternder Vorspann zur Gruppe. */
  note?: Localized;
  /** Über die volle Breite statt halbe Spalte, z. B. bei vielen Zeilen. */
  wide?: boolean;
  items: PriceItem[];
}

export interface KostenPage {
  meta: {
    title: Localized;
    description: Localized;
    eyebrow: Localized;
    lead: Localized;
  };
  /** Einleitung: wie die Abrechnung funktioniert. */
  intro: Localized<string[]>;
  /** Spaltenüberschriften der Preistabelle. */
  tableHead: { service: Localized; price: Localized };
  groups: PriceGroup[];
  /** Erläuternde Hinweisblöcke unterhalb der Tabelle. */
  notes: { heading: Localized; body: Localized<string[]>; link?: { label: Localized; path: string } }[];
  /** Kompakter Schluss-Disclaimer (Richtwert-Charakter). */
  disclaimer: Localized;
  lastReviewed: Date;
}

/**
 * Beträge, die außer in der Tabelle auch als ruhige Zeile unter dem ersten Buchungsknopf stehen
 * (Agentur-Prüfung W4, Nicki 05.12.2026: Preis auffindbar, aber nicht im Mittelpunkt). Nur hier ändern.
 */
const betrag = {
  reiseberatung: { de: 'ca. 38 €', en: 'approx. €38' },
  beratungMitImpfung: { de: 'ca. 50 € + Impfstoff', en: 'approx. €50 + vaccine' },
  gelbfieber: { de: 'ca. 38 € + Impfstoff (derzeit ca. 73 €)', en: 'approx. €38 + vaccine (currently approx. €73)' },
} satisfies Record<string, Localized>;

/** Ruhige Preiszeile unter dem ersten Buchungsknopf (13 px, grau): nur Reiseimpfungen und Gelbfieberimpfung. */
export const preisHinweis = {
  reiseimpfungen: {
    de: `Reiseberatung ${betrag.reiseberatung.de}, mit Impfung im selben Termin ${betrag.beratungMitImpfung.de}. Häufige Impfstoffe haben wir vorrätig.`,
    en: `Travel consultation ${betrag.reiseberatung.en}, with vaccination in the same appointment ${betrag.beratungMitImpfung.en}. We keep common vaccines in stock.`,
  },
  gelbfieberimpfung: {
    de: `Gelbfieberimpfung ${betrag.gelbfieber.de}. Impfstoff vorrätig, Impfung im selben Termin.`,
    en: `Yellow-fever vaccination ${betrag.gelbfieber.en}. Vaccine in stock, vaccination in the same appointment.`,
  },
} satisfies Record<string, Localized>;

export const kostenPage: KostenPage = {
  meta: {
    title: {
      de: 'Kosten & Abrechnung',
      en: 'Fees & billing',
    },
    description: {
      de: 'Transparente Preisorientierung nach GOÄ für reisemedizinische Beratung und Impfungen: Richtwerte, Abrechnung, Kostenerstattung. Dazu Beispielkosten der Prävention.',
      en: 'Transparent fee guidance under the German GOÄ for travel-medicine consultations and vaccinations: guide prices, billing, reimbursement. Plus example fees for preventive care.',
    },
    eyebrow: { de: 'Kosten & Abrechnung', en: 'Fees & billing' },
    lead: {
      de: 'Reisemedizinische Beratung und Impfungen sind private Leistungen und werden nach der Gebührenordnung für Ärzte (GOÄ) abgerechnet. Wir legen die Kosten transparent offen und besprechen sie vor jeder Behandlung mit Ihnen. Für Gesundheitscheck, Blutwerte, Ernährung und Gewicht und die Haarsprechstunde finden Sie eigene Beispielkosten weiter unten.',
      en: 'Travel-medicine consultations and vaccinations are private-pay services billed under the German Medical Fee Schedule (GOÄ). We disclose costs transparently and discuss them with you before any treatment. For the health check-up, blood tests, nutrition and weight and the hair consultation you will find separate example fees further down.',
    },
  },

  intro: {
    de: [
      'Reisemedizinische Leistungen sind private bzw. individuelle Gesundheitsleistungen und werden nach der GOÄ abgerechnet – Sie erhalten dafür eine nachvollziehbare, einreichbare Rechnung.',
      'Vor jeder kostenpflichtigen Leistung besprechen wir mit Ihnen den Umfang und die voraussichtlichen Kosten. Reiseimpfungen sind individuelle Gesundheitsleistungen; über die voraussichtlichen Kosten informieren wir Sie vorab schriftlich (§ 630c Abs. 3 BGB).',
      'Die folgenden Beträge sind unverbindliche Richtwerte zur Orientierung. Der endgültige Betrag hängt vom tatsächlichen Aufwand im Einzelfall ab.',
    ],
    en: [
      'Travel-medicine services are private/individual health services and are billed under the GOÄ – you receive a clear, itemised invoice you can submit to your insurer.',
      'Before any chargeable service we discuss its scope and the expected cost with you. Travel vaccinations are individual health services, and we inform you of the expected costs in writing beforehand (Section 630c(3) German Civil Code).',
      'The amounts below are non-binding guide values for orientation. The final amount depends on the actual effort in each individual case.',
    ],
  },

  tableHead: {
    service: { de: 'Leistung', en: 'Service' },
    price: { de: 'Richtwert', en: 'Guide price' },
  },

  groups: [
    {
      id: 'beratung',
      heading: { de: 'Beratung & Impfplanung', en: 'Consultation & vaccination planning' },
      items: [
        {
          service: { de: 'Reisemedizinische Beratung – Fernreise oder mehrere Länder', en: 'Travel-medicine consultation – long-haul or multiple countries' },
          detail: {
            de: 'Eingehende Beratung (ca. 15–20 Minuten) für Fernreisen, mehrere Länder oder eine besondere Vorgeschichte – mit persönlichem, schriftlichem Reise- und Impfplan und, falls sinnvoll, Malaria-Rezept.',
            en: 'An in-depth consultation (approx. 15–20 minutes) for long-haul trips, multiple countries or a particular medical history – with a personal written travel and vaccination plan and, where useful, a malaria prescription.',
          },
          price: betrag.reiseberatung,
        },
        {
          service: { de: 'Reiseberatung kompakt (Europa)', en: 'Compact travel consultation (Europe)' },
          detail: {
            de: 'Kompakte Beratung für ein einzelnes Reiseland innerhalb Europas – mit persönlichem, schriftlichem Impf- und Reiseplan.',
            en: 'A compact consultation for a single destination country within Europe – with a personal written vaccination and travel plan.',
          },
          price: { de: 'ca. 28 €', en: 'approx. €28' },
        },
        {
          service: { de: 'Jede weitere mitreisende Person', en: 'Each additional travelling person' },
          detail: {
            de: 'Eigene Beratung und eigener Plan im selben Termin – als ganz normale, einzeln einreichbare Rechnung (gleiches Reiseziel, bis zu sechs Mitreisende).',
            en: 'Own consultation and own plan in the same appointment – as a regular, individually submittable invoice (same destination, up to six companions).',
          },
          price: { de: 'ca. 28 €', en: 'approx. €28' },
        },
        {
          service: { de: 'Malaria- oder Höhenberatung (allein)', en: 'Malaria or altitude consultation (on its own)' },
          detail: {
            de: 'Kurze, gezielte Beratung nur zum Malariaschutz oder nur zur Höhenmedizin – mit persönlichem Einnahme- und Schutzplan zum Mitnehmen und, wenn medizinisch angezeigt, Privatrezept.',
            en: 'A short, focused consultation on malaria protection only or altitude medicine only – with a personal medication and protection plan to take home and, where medically indicated, a private prescription.',
          },
          price: { de: 'ca. 28 €', en: 'approx. €28' },
        },
        {
          service: { de: 'Malaria und Höhe zusammen', en: 'Malaria and altitude together' },
          detail: {
            de: 'Eingehende Beratung zu Malariaschutz und Höhenmedizin in einem Termin – mit persönlichem Einnahme- und Schutzplan zum Mitnehmen und, wenn medizinisch angezeigt, Privatrezept.',
            en: 'An in-depth consultation on malaria protection and altitude medicine in one appointment – with a personal medication and protection plan to take home and, where medically indicated, a private prescription.',
          },
          price: { de: 'ca. 38 €', en: 'approx. €38' },
        },
      ],
    },
    {
      id: 'impftermine',
      heading: { de: 'Impfungen', en: 'Vaccinations' },
      items: [
        {
          service: { de: 'Beratung und Impfung im selben Termin', en: 'Consultation and vaccination in one appointment' },
          detail: {
            de: 'Ist der Impfstoff bei uns vorrätig, impfen wir auf Wunsch direkt im Anschluss an die Beratung – mit Reiseplan, kurzer Impf-Untersuchung und Impfung. Gilt für bis zu zwei Impfungen.',
            en: 'If the vaccine is in stock, we can vaccinate you directly after the consultation – including the travel plan, a brief pre-vaccination check and the vaccination. Applies to up to two vaccinations.',
          },
          price: betrag.beratungMitImpfung,
        },
        {
          service: { de: 'Impftermin (nach Ihrer Beratung)', en: 'Vaccination appointment (after your consultation)' },
          detail: {
            de: 'Die Impfung nach Ihrem Impfplan: Aufklärung, kurze Impf-Untersuchung, Impfung und Eintrag in den Impfausweis. Folgedosen derselben Impfserie innerhalb eines Monats berechnen wir günstiger.',
            en: 'The vaccination following your plan: briefing, a brief pre-vaccination check, injection and entry in your vaccination certificate. Follow-up doses of the same series within one month are charged at a lower rate.',
          },
          price: { de: 'ca. 32 € + Impfstoff', en: 'approx. €32 + vaccine' },
        },
        {
          service: { de: 'FSME-Impfung direkt (vor Ort, ein Termin)', en: 'TBE vaccination directly (on site, one appointment)' },
          detail: {
            de: 'FSME halten wir vor Ort vorrätig – dafür brauchen Sie kein Privatrezept und können den Termin direkt buchen. (Gelbfieber ist ebenfalls vor Ort möglich, siehe unten.)',
            en: 'We keep the TBE vaccine in stock on site – no private prescription needed, and you can book directly. (Yellow fever is also available on site, see below.)',
          },
          price: { de: 'ca. 32 € + Impfstoff', en: 'approx. €32 + vaccine' },
        },
        // ENTWURF vom 12.11.2026 (HPV, Gürtelrose): vor Veröffentlichung ärztlich gegenlesen.
        // Impfstoffpreise = Apothekenpreis Stand 11/2026 (Angabe der Praxis: 210,39 € bzw.
        // 282,51 € je Dosis); dieselben Werte stehen in termin.ts und auf den Leistungsseiten.
        {
          service: { de: 'HPV-Impfung für Erwachsene (je Impftermin)', en: 'HPV vaccination for adults (per vaccination appointment)' },
          detail: {
            de: 'Ärztliches Honorar für Aufklärung, Impf-Check und Impfung. Den Impfstoff besorgen wir für Ihren Termin und berechnen ihn zum Apothekenpreis ohne Aufschlag, derzeit ca. 210 €. Je Impftermin also rund 243 €. Die Impfserie umfasst laut Schema drei Impftermine.',
            en: 'Medical fee for information, the pre-vaccination check and the vaccination. We obtain the vaccine for your appointment and charge it at the pharmacy price without a mark-up, currently approx. €210. That makes about €243 per vaccination appointment. According to the schedule, the series comprises three vaccination appointments.',
          },
          price: { de: 'ca. 32 € + Impfstoff (derzeit ca. 210 €)', en: 'approx. €32 + vaccine (currently approx. €210)' },
        },
        {
          service: { de: 'Gürtelrose-Impfung (je Impftermin)', en: 'Shingles vaccination (per vaccination appointment)' },
          detail: {
            de: 'Ärztliches Honorar für Aufklärung, Impf-Check und Impfung. Den Impfstoff besorgen wir für Ihren Termin und berechnen ihn zum Apothekenpreis ohne Aufschlag, derzeit ca. 283 €. Je Impftermin also rund 315 €. Die Impfserie umfasst laut Schema zwei Impftermine.',
            en: 'Medical fee for information, the pre-vaccination check and the vaccination. We obtain the vaccine for your appointment and charge it at the pharmacy price without a mark-up, currently approx. €283. That makes about €315 per vaccination appointment. According to the schedule, the series comprises two vaccination appointments.',
          },
          price: { de: 'ca. 32 € + Impfstoff (derzeit ca. 283 €)', en: 'approx. €32 + vaccine (currently approx. €283)' },
        },
        {
          service: { de: 'Mehrere Impfungen im selben Termin', en: 'Several vaccinations in the same appointment' },
          detail: {
            de: 'Eine zweite Impfung im selben Termin kostet kein zusätzliches Honorar. Die dritte Impfung kostet ca. 3 € mehr, jede weitere ca. 7 €.',
            en: 'A second vaccination in the same appointment carries no additional fee. The third costs approx. €3 more, each further one approx. €7.',
          },
          price: { de: 'ab der 3.: zzgl. ca. 3 bzw. 7 €', en: 'from the 3rd: plus approx. €3 or €7' },
        },
        {
          service: { de: 'Termin am Samstag, Sonn- oder Feiertag', en: 'Appointment on a Saturday, Sunday or public holiday' },
          detail: {
            de: 'Für Termine am Wochenende und an Feiertagen sieht die GOÄ einen Zuschlag vor: samstags ca. 6 €, an Sonn- und Feiertagen ca. 13 €.',
            en: 'For appointments at weekends and on public holidays, the GOÄ provides for a surcharge: approx. €6 on Saturdays, approx. €13 on Sundays and public holidays.',
          },
          price: { de: 'zzgl. ca. 6 € bzw. 13 €', en: 'plus approx. €6 or €13' },
        },
        {
          service: { de: 'Neuer Impfausweis (falls noch keiner vorhanden)', en: 'New vaccination certificate (if you don’t have one yet)' },
          detail: {
            de: 'Ausstellung eines neuen Impfausweises.',
            en: 'Issuing a new vaccination certificate.',
          },
          price: { de: 'ca. 5 €', en: 'approx. €5' },
        },
      ],
    },
    {
      id: 'impfstoffe',
      heading: { de: 'Impfstoffe', en: 'Vaccines' },
      note: {
        de: 'Impfstoffe berechnen wir – wie in der GOÄ vorgesehen – 1:1 zum Einkaufspreis, ohne Aufschlag. Häufig benötigte Reiseimpfstoffe sowie den FSME- und den Gelbfieber-Impfstoff halten wir vorrätig – dann impfen wir auf Wunsch direkt im Termin. Seltener benötigte Impfstoffe besprechen wir in der Beratung; sie besorgen wir bzw. Sie erhalten ein Privatrezept für die Apotheke, und wir impfen beim nächsten Termin.',
        en: 'As provided for in the GOÄ, we charge vaccines 1:1 at cost, without mark-up. We keep commonly needed travel vaccines as well as the TBE and yellow-fever vaccines in stock – so we can vaccinate you directly in the appointment if you wish. Less commonly needed vaccines are discussed during the consultation; we obtain them or you receive a private prescription for the pharmacy, and we vaccinate at the next appointment.',
      },
      items: [
        {
          service: { de: 'Vorrätiger Impfstoff', en: 'Vaccine in stock' },
          detail: {
            de: 'Häufig benötigte Reiseimpfstoffe, FSME und Gelbfieber: Wir berechnen den Impfstoff zum tatsächlichen Bezugspreis ohne Aufschlag (Auslage nach § 10 GOÄ).',
            en: 'Commonly needed travel vaccines, TBE and yellow fever: we charge the vaccine at the actual cost price without mark-up (disbursement under § 10 GOÄ).',
          },
          price: { de: 'nach Bezugspreis', en: 'at cost price' },
        },
        {
          service: { de: 'Impfstoff per Privatrezept', en: 'Vaccine via private prescription' },
          detail: {
            de: 'Seltener benötigte Impfstoffe: Den Impfstoff bezahlen Sie direkt in der Apotheke – er erscheint nicht auf unserer Rechnung. Der Preis hängt vom jeweiligen Impfstoff ab.',
            en: 'Less commonly needed vaccines: you pay for the vaccine directly at the pharmacy – it does not appear on our invoice. The price depends on the respective vaccine.',
          },
          price: { de: 'Apothekenpreis', en: 'pharmacy price' },
        },
      ],
    },
    {
      id: 'gelbfieber',
      heading: { de: 'Gelbfieberimpfung', en: 'Yellow-fever vaccination' },
      note: {
        de: 'Als staatlich zugelassene Gelbfieberimpfstelle führen wir die Gelbfieberimpfung bei uns vor Ort durch und stellen den international gültigen Impfnachweis (ICVP) aus – in einem Termin bei uns vor Ort, auf Wunsch auch direkt im Rahmen der Reiseberatung.',
        en: 'As a state-authorised yellow-fever centre, we carry out the yellow-fever vaccination on site and issue the internationally valid certificate (ICVP) – in a single appointment on site, or directly as part of your travel consultation if you wish.',
      },
      items: [
        {
          service: { de: 'Gelbfieberimpfung inkl. internationalem Impfnachweis (ICVP)', en: 'Yellow-fever vaccination incl. international certificate (ICVP)' },
          detail: {
            de: 'Ärztliches Honorar für Aufklärung, kurze Impf-Untersuchung, Impfung und internationalen Impfnachweis. Den Gelbfieber-Impfstoff berechnen wir wie in der GOÄ vorgesehen 1:1 zum Einkaufspreis – derzeit ca. 73 €. Insgesamt also rund 110 €.',
            en: 'Medical fee for the briefing, a brief pre-vaccination check, the vaccination and the international certificate. As provided for in the GOÄ, we charge the yellow-fever vaccine 1:1 at cost – currently approx. €73. In total roughly €110.',
          },
          price: betrag.gelbfieber,
        },
      ],
    },
    {
      // Sprungmarke /kosten#ausland: Die Ausland-Seiten verlinken genau hierher.
      // Gegliedert nach Anlässen, Beispiele nach GOÄ Faktor 2,3 ohne Impfstoff.
      id: 'ausland',
      wide: true,
      heading: NACHWEISE_IM_ANGEBOT ? { de: 'Auslandsaufenthalt und Nachweise', en: 'Time abroad and certificates' } : { de: 'Auslandsaufenthalt', en: 'Time abroad' },
      note: {
        de: 'Beispiele nach GOÄ, Faktor 2,3, ohne Impfstoff. Die Kosten hängen davon ab, was Sie brauchen. Vor der Behandlung nennen wir Ihnen den Betrag schriftlich. Verlangt Ihr Formular Blutwerte, sagen Sie es uns vor dem Termin: Blut abnehmen und Werte bestimmen lassen ist bei uns möglich, die Kosten nennen wir Ihnen vorab.',
        en: 'Examples under the GOÄ, factor 2.3, excluding vaccine. The cost depends on what you need. Before treatment we tell you the amount in writing. If your form asks for blood tests, let us know before the appointment: we can take blood and have the values determined, and we tell you the costs in advance.',
      },
      items: [
        {
          service: { de: 'Beratung vor dem Auslandsjahr mit schriftlichem Plan', en: 'Consultation before a year abroad with a written plan' },
          detail: {
            de: 'Auch vor Austausch, Studium, Au-pair, Work & Travel oder Weltreise.',
            en: 'Also before an exchange, studies, an au pair stay, work & travel or a world trip.',
          },
          price: { de: 'ca. 38 €', en: 'approx. €38' },
        },
        {
          service: { de: 'Beratung vor dem Auslandsjahr mit Impfung im Termin', en: 'Consultation before a year abroad with vaccination in the same appointment' },
          detail: {
            de: 'Beratung mit schriftlichem Plan und Impfung im selben Termin, wenn der Impfstoff bei uns vorrätig ist.',
            en: 'Consultation with a written plan and vaccination in the same appointment, if the vaccine is in stock.',
          },
          price: { de: 'ca. 50 € + Impfstoff', en: 'approx. €50 + vaccine' },
        },
        ...(NACHWEISE_IM_ANGEBOT
          ? [
            {
              service: { de: 'Formular und Impfung am selben Tag (zwei Belege)', en: 'Form and vaccination on the same day (two receipts)' },
              detail: {
                de: 'Formular und Impfung erhalten Sie auf getrennten Belegen. Mit Untersuchung ca. 79 bis 117 € + Impfstoff.',
                en: 'You receive separate receipts for the form and the vaccination. With an examination approx. €79 to €117 + vaccine.',
              },
              price: { de: 'ca. 55 € + Impfstoff', en: 'approx. €55 + vaccine' },
            },
            {
              service: { de: 'Hochschulformular mit Impfpass-Abgleich und Nachholplan', en: 'University form with vaccination record check and catch-up plan' },
              detail: {
                de: 'Für Auslandssemester oder Studium im Ausland, auch auf Englisch.',
                en: 'For a semester or degree abroad, also in English.',
              },
              price: { de: 'ca. 34 €', en: 'approx. €34' },
            },
            {
              service: { de: 'Au-pair- oder Schulformular mit Untersuchung', en: 'Au pair or school form with examination' },
              detail: {
                de: 'Für das Formular der Agentur, der Gastfamilie oder der Schule, auch für die USA.',
                en: 'For the form from your agency, host family or school, also for the USA.',
              },
              price: { de: 'ca. 51 bis 89 €', en: 'approx. €51 to €89' },
            },
            {
              service: { de: 'Gesundheitszeugnis fürs Visum', en: 'Health certificate for a visa' },
              detail: {
                de: 'Mit Untersuchung, wenn das Land keine zugelassene Stelle vorschreibt.',
                en: 'With an examination, if the country does not require an appointed doctor.',
              },
              price: { de: 'ca. 51 bis 89 €', en: 'approx. €51 to €89' },
            },
            {
              service: { de: 'Kurze Bestätigung für Flug oder Kreuzfahrt', en: 'Short confirmation for a flight or cruise' },
              detail: {
                de: 'Wenn die Gesellschaft nur eine kurze ärztliche Bestätigung verlangt.',
                en: 'If the airline or cruise line only asks for a short medical confirmation.',
              },
              price: { de: 'ca. 27 €', en: 'approx. €27' },
            },
            {
              service: { de: 'Formular der Reederei oder Airline mit Untersuchung', en: 'Cruise line or airline form with examination' },
              detail: {
                de: 'Wir untersuchen Sie und füllen das Formular aus, soweit wir die Angaben bestätigen können.',
                en: 'We examine you and complete the form as far as we can confirm the details.',
              },
              price: { de: 'ca. 38 bis 51 €', en: 'approx. €38 to €51' },
            },
            ]
          : []),
        {
          service: { de: 'Impfpass prüfen lassen, mit Nachholplan', en: 'Vaccination record review with catch-up plan' },
          detail: {
            de: 'Schriftliche Bewertung Ihres Impfpasses und Plan für fehlende Impfungen.',
            en: 'A written assessment of your record and a plan for missing vaccinations.',
          },
          price: { de: 'ca. 28 €', en: 'approx. €28' },
        },
        {
          service: { de: 'Impftermin mit Nachweis', en: 'Vaccination appointment with proof' },
          detail: {
            de: 'Wenn Reiseziel und Vorgabe schon feststehen: kurzes Gespräch, Impfung und Eintrag in den internationalen Impfausweis.',
            en: 'If your destination and the requirement are already clear: a short talk, the vaccination and an entry in the international vaccination record.',
          },
          price: { de: 'ca. 32 € + Impfstoff', en: 'approx. €32 + vaccine' },
        },
        {
          service: { de: 'Meningokokken-Impfung ACWY mit Nachweis', en: 'Meningococcal ACWY vaccination with proof' },
          detail: {
            de: 'Zum Beispiel für Umra und Hadsch: Aufklärung, kurze Impf-Untersuchung, Impfung und Eintrag in den internationalen Impfausweis mit Angabe des Impfstoffs. Den Impfstoff berechnen wir zum Einkaufspreis, derzeit ca. 64 €. Insgesamt also rund 100 €.',
            en: 'For Umrah and Hajj, for example: information, a brief pre-vaccination check, the vaccination and an entry in the international vaccination record stating the vaccine. We charge the vaccine at cost price, currently approx. €64. That comes to around €100 in total.',
          },
          price: { de: 'ca. 38 € + Impfstoff', en: 'approx. €38 + vaccine' },
        },
        {
          service: { de: 'Pilgerreise', en: 'Pilgrimage' },
          detail: {
            de: 'Wie die Reiseberatung: ca. 28 € für ein Land in Europa, ca. 38 € für andere Ziele oder mehrere Länder. Fehlt nur die Meningokokken-Impfung, gilt die Zeile darüber.',
            en: 'As for a travel consultation: approx. €28 for one country in Europe, approx. €38 for other destinations or several countries. If only the meningococcal vaccination is missing, the row above applies.',
          },
          price: { de: 'ca. 28 oder 38 €', en: 'approx. €28 or €38' },
        },
      ],
    },
    // Privatärztliche Sprechstunde (Schalter PUBLIC_SPRECHSTUNDE), Formulierung B der Vorlage vom 07.12.2026.
    ...(sprechstundeSichtbar
      ? [
          {
            id: 'sprechstunde',
            heading: { de: 'Ärztliche Sprechstunde für Privatversicherte und Selbstzahler', en: 'Medical consultation for privately insured and self-paying patients' },
            note: {
              de: 'Beratung zu Ihren Gesundheitsfragen nach der GOÄ zum Regelsatz. Untersuchung, Blutdruck, Blutwerte und Ruhe-EKG sind bei uns möglich. Bei Notfällen und akuten Beschwerden wählen Sie bitte 112 oder den ärztlichen Bereitschaftsdienst 116117.',
              en: 'Advice on your health questions under the GOÄ at the standard rate. Examination, blood pressure, blood values and resting ECG are available with us. In an emergency or with acute symptoms, please call 112 or the medical on-call service on 116117.',
            },
            items: [
              {
                service: { de: 'Privatärztliche Sprechstunde, Gespräch', en: 'Private consultation, conversation' },
                detail: { de: 'Etwa 15 Minuten für Ihre Gesundheitsfrage, ohne Überweisung.', en: 'About 15 minutes for your health question, no referral needed.' },
                price: { de: caDe(sprechstundePreis.gespraech), en: caEn(sprechstundePreis.gespraech) },
              },
              {
                service: { de: 'Mit körperlicher Untersuchung', en: 'With physical examination' },
                detail: { de: 'Wenn eine Untersuchung nötig ist und in den Termin passt; wir sagen es vorher an.', en: 'If an examination is needed and fits into the appointment; we tell you beforehand.' },
                price: { de: caDe(sprechstundePreis.mitUntersuchung), en: caEn(sprechstundePreis.mitUntersuchung) },
              },
            ],
          },
        ]
      : []),
  ],

  notes: [
    {
      heading: { de: 'Wie sich die Kosten zusammensetzen', en: 'How the fees are calculated' },
      body: {
        de: [
          'Die Abrechnung folgt der amtlichen Gebührenordnung für Ärzte (GOÄ) und bleibt beim Regelsatz (ärztliche Leistungen 2,3-fach) – ohne erhöhte Faktoren und ohne gesonderte Honorarvereinbarung. Der ausgewiesene Betrag ergibt sich aus den einzelnen, tatsächlich erbrachten Leistungen. Einzige Ausnahme ist die PRP-Behandlung bei Haarausfall: Dafür erhalten Sie vor der ersten Sitzung eine schriftliche Honorarvereinbarung nach § 2 GOÄ.',
          'Die Beratung umfasst das ausführliche ärztliche Gespräch und den schriftlichen, individuellen Impf- und Reiseplan – den Sie unabhängig davon erhalten, ob Sie sich anschließend impfen lassen.',
        ],
        en: [
          'Billing follows the official German Medical Fee Schedule (GOÄ) and stays at the standard rate (2.3× for medical services) – without increased factors or a separate fee agreement. The amount shown reflects the individual services actually provided. The only exception is PRP treatment for hair loss: for this you receive a written fee agreement under section 2 GOÄ before the first session.',
          'The consultation comprises the in-depth medical conversation and the written, individual vaccination and travel plan – which you receive regardless of whether you go on to be vaccinated.',
        ],
      },
    },
    ...(GUTSCHEIN_IM_ANGEBOT
      ? [
        {
          heading: { de: 'Wertgutschein', en: 'Gift voucher' },
          body: {
            de: [
              'Einen Wertgutschein über einen Euro-Betrag erhalten Sie in der Praxis. Er wird auf Rechnungen angerechnet, die Rechnung selbst bleibt unverändert.',
            ],
            en: [
              'You can get a gift voucher for an amount in euros at the practice. It is credited against invoices; the invoice itself stays unchanged.',
            ],
          },
          link: { label: { de: 'So funktioniert der Wertgutschein', en: 'How the gift voucher works' }, path: '/gutschein' },
        },
        ]
      : []),
    {
      heading: { de: 'Erstattung durch Ihre Versicherung', en: 'Reimbursement by your insurer' },
      body: {
        de: [
          'Ist Ihr Auslandsaufenthalt beruflich oder durch die Ausbildung bedingt, etwa ein vorgeschriebenes Auslandssemester oder Pflichtpraktikum, sind die von der STIKO für Ihre Reise empfohlenen Impfungen eine Kassenleistung – allerdings in einer Kassenpraxis, nicht bei uns. Bei Dienstreisen trägt die Kosten oft auch der Arbeitgeber. Für private Reisen erstatten viele gesetzliche Krankenkassen Reiseimpfungen freiwillig als Satzungsleistung. Umfang und Bedingungen sind je Kasse sehr unterschiedlich: oft nur Impfstoff und/oder Impfleistung, die Reiseberatung meist nicht; manche Kassen erstatten nur Impfungen aus Kassenpraxen. Private Tarife regeln es individuell.',
          'Bitte klären Sie die Erstattung vorab mit Ihrer Kasse. Sie erhalten von uns eine aufgeschlüsselte Rechnung nach GOÄ zum Einreichen.',
        ],
        en: [
          'If your stay abroad is required for work or for your education, such as a compulsory semester abroad or internship, the vaccinations recommended by STIKO for your trip are a statutory benefit – but in a statutory-insurance practice, not with us. For business trips, employers often cover the cost too. For private trips, many statutory health insurers reimburse travel vaccinations voluntarily under their statutes. Scope and conditions vary widely: often only the vaccine and/or the vaccination itself, rarely the consultation; some insurers only reimburse vaccinations given in statutory-insurance practices. Private plans handle it individually.',
          'Please check reimbursement with your insurer in advance. You will receive an itemised GOÄ invoice from us to submit.',
        ],
      },
    },
    {
      heading: { de: 'Bezahlung in der Praxis', en: 'Payment at the practice' },
      body: {
        de: [
          'Die Bezahlung erfolgt vor Ort bargeldlos per Karte (girocard/EC- und gängige Kreditkarten). Eine Barzahlung ist nicht möglich – bitte denken Sie zu Ihrem Termin an Ihre Karte.',
        ],
        en: [
          'Payment is made on site by card (girocard/EC and common credit cards). Cash payment is not possible – please remember to bring your card to your appointment.',
        ],
      },
    },
  ],

  disclaimer: {
    de: 'Alle Beträge sind unverbindliche Richtwerte nach GOÄ und ersetzen keine individuelle Kostenaufstellung. Den verbindlichen Umfang und die Kosten besprechen wir vor der Behandlung mit Ihnen.',
    en: 'All amounts are non-binding guide values under the GOÄ and do not replace an individual cost estimate. We agree the binding scope and costs with you before treatment.',
  },

  lastReviewed: new Date('2026-10-28'),
};
