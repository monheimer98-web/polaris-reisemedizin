/**
 * Sprechstunde Ernährung, Gewicht und Stoffwechsel (DE/EN). Seit 20.11.2026 in zwei
 * Terminen: Ersttermin mit Gespräch, Messung, Untersuchung von Kopf bis Fuß und
 * Blutabnahme, danach Befund und Plan; Begleitung danach freiwillig.
 * Streng nach § 10 HWG und BGH I ZR 74/25 (schon die erkennbare Wirkstoffklasse
 * genügt): kein Arzneimittel, keine Wirkstoffgruppe, keine Andeutung einer
 * Behandlung mit Mitteln, keine Kilogramm- oder Gewichtsversprechen, keine
 * Vorher-nachher-Bilder, keine Patientenstimmen, keine Pakete.
 * Erlaubt: Beratung, Untersuchung, Blutwerte, Ernährung, Bewegung, Schlaf,
 * persönlicher Plan, Begleitung.
 */
import type { Localized } from '../../types';
import type { PreventionOffer } from '../types';
import { honorar, labor, laborCa, weg, zweiTermine, zweiTermineWeg, caDe, caEn, euroDe, euroEn, zzglLaborDe, zzglLaborEn } from '../preise';
import { erstattung, kostenVorab } from './zwei-termine';
import { BOEGEN_PFAD } from '../boegen';

/**
 * Name des Angebots – nur hier ändern (Kachel, Navigation, Überschrift, Verweise).
 * Leitsitzung 20.11.2026: „Ernährung, Gewicht und Stoffwechsel“, weil
 * „ernährungsberatung“ rund 90-mal so oft gesucht wird wie „abnehmen arzt“.
 * Nicht „Ernährungsmedizin“ (Zusatzbezeichnung der Kammer) und nicht
 * „Ernährungsberatung“ allein (klingt nach Kurs einer Ernährungsfachkraft);
 * im Text „ärztliche Beratung zu Ernährung“.
 */
const name: Localized = {
  de: 'Ernährung, Gewicht und Stoffwechsel',
  en: 'Nutrition, weight and metabolism',
};

export const gewichtUndStoffwechsel: PreventionOffer = {
  slug: 'gewicht-und-stoffwechsel',
  bookingType: 'pv-v4',
  group: 'begleitung',
  stage: 1,
  shortName: name,
  teaser: {
    de: 'Ärztliche Beratung mit Zeit: Untersuchung, Blutwerte, Ernährung, Bewegung und Schlaf – mit persönlichem Plan und Begleitung, wenn Sie möchten.',
    en: 'Medical advice with time to talk: examination, blood tests, diet, activity and sleep – with a personal plan and ongoing support if you wish.',
  },
  facts: {
    forWhom: {
      de: 'Erwachsene mit Übergewicht oder erhöhten Stoffwechselwerten, die mit ärztlicher Begleitung etwas ändern möchten – auch wenn Sie schon vieles ausprobiert haben.',
      en: 'Adults with excess weight or raised metabolic values who want to make changes with medical support – including those who have already tried a lot.',
    },
    appointments: {
      de: 'Ersttermin ca. 40 Min. in der Praxis, Befund und Plan ca. 30 Min., wenn alle Werte vorliegen, meist etwa eine Woche später. Danach drei Verlaufstermine je ca. 15 bis 20 Min.',
      en: 'First appointment approx. 40 min at the practice, results and plan approx. 30 min once all values are available, usually about a week later. After that, three follow-ups of approx. 15 to 20 min each.',
    },
    fee: {
      de: `Nach GOÄ, je nachdem, was Sie brauchen. Typisch für beide Termine zusammen: ${caDe(zweiTermineWeg.gewicht)}; ein Verlaufstermin ${caDe(honorar.verlauf)}, mit Blutabnahme und Besprechung der neuen Werte ${caDe(weg.verlaufMitBefund)}.`,
      en: `Under the GOÄ, depending on what you need. Typically for both appointments together: ${caEn(zweiTermineWeg.gewicht)}; a follow-up ${caEn(honorar.verlauf)}, with a blood sample and discussion of the new values ${caEn(weg.verlaufMitBefund)}.`,
    },
    lab: {
      de: `${zzglLaborDe(laborCa.gewicht)}, je nach Wert auf unserer Rechnung oder vom Labor`,
      en: `${zzglLaborEn(laborCa.gewicht)}, on our invoice or from the laboratory, depending on the test`,
    },
  },
  ruhig: {
    kicker: { de: 'Ärztliche Sprechstunde, in zwei Terminen', en: 'A medical consultation, in two appointments' },
    kurz: name,
    bild: {
      src: '/images/praevention/ernaehrung-kueche-1600.webp',
      width: 1600,
      height: 1067,
      alt: { de: 'Tomaten, Kräuter, Eier und Kohl auf einer Küchentheke aus Holz', en: 'Tomatoes, herbs, eggs and cabbage on a wooden kitchen counter' },
      position: '36% 50%',
    },
    fakten: [
      {
        label: { de: 'Für wen', en: 'Who it is for' },
        value: {
          de: 'Erwachsene mit Übergewicht oder erhöhten Stoffwechselwerten, die mit ärztlicher Begleitung etwas ändern möchten',
          en: 'Adults with excess weight or raised metabolic values who want to change something with medical support',
        },
      },
      {
        label: { de: 'Ihre Termine', en: 'Your appointments' },
        value: {
          de: 'Ersttermin mit Gespräch, Messung, Untersuchung und Blutabnahme, etwa 40 Minuten. Befund und Plan, etwa 30 Minuten, meist eine Woche später. Danach auf Wunsch Verlaufstermine.',
          en: 'First appointment with conversation, measurements, examination and blood sample, about 40 minutes. Results and plan, about 30 minutes, usually a week later. After that follow-up appointments if you wish.',
        },
      },
      {
        label: { de: 'Das nehmen Sie mit', en: 'What you take home' },
        value: {
          de: 'Ihren schriftlichen Befundbericht und, auf Wunsch, Ihren persönlichen Ernährungsplan',
          en: 'Your written report and, if you wish, your personal nutrition plan',
        },
      },
      {
        label: { de: 'Wer Sie betreut', en: 'Who looks after you' },
        value: {
          de: 'Unser ärztliches Team; in der Begleitung, wann immer es geht, dieselbe Ansprechperson',
          en: 'Our medical team; during follow-up, whenever possible, the same doctor',
        },
      },
      {
        label: { de: 'Kosten', en: 'Costs' },
        value: {
          de: `${caDe(zweiTermineWeg.gewicht)} für beide Termine, ${zzglLaborDe(laborCa.gewicht)}. Ein Verlaufstermin mit Gespräch und kurzer Untersuchung ${caDe(honorar.verlauf)}. Abrechnung nach GOÄ.`,
          en: `${caEn(zweiTermineWeg.gewicht)} for both appointments, ${zzglLaborEn(laborCa.gewicht)}. A follow-up with conversation and brief examination ${caEn(honorar.verlauf)}. Billed under the GOÄ.`,
        },
      },
    ],
    ablaufTitel: { de: 'Die Sprechstunde im Einzelnen', en: 'The consultation in detail' },
    weiter: [
      {
        titel: { de: 'Werte verstehen', en: 'Understanding your values' },
        links: [
          { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
          { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
          { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
        ],
      },
      {
        titel: { de: 'Weitere Angebote', en: 'More services' },
        links: [
          { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
          { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
          { label: { de: 'Kosten und Abrechnung', en: 'Fees and billing' }, path: '/kosten' },
        ],
      },
    ],
    abschluss: {
      title: { de: 'Ein Plan, der zu Ihrem Alltag passt', en: 'A plan that fits your everyday life' },
      lead: {
        de: 'Buchen Sie online den Ersttermin. Wenn Sie vorher eine Frage haben, rufen Sie uns an.',
        en: 'Book the first appointment online. If you have a question beforehand, give us a call.',
      },
    },
  },
  kurzAblaufTitel: { de: 'So läuft die Sprechstunde ab', en: 'How the consultation works' },
  kurzAblauf: [
    {
      de: 'Online den Ersttermin buchen. Fragebogen und Ernährungsprotokoll füllen Sie vorher zu Hause aus.',
      en: 'Book the first appointment online. You fill in the questionnaire and food diary at home beforehand.',
    },
    {
      de: 'Etwa 40 Minuten: Gespräch, Messung, Untersuchung und Blutabnahme.',
      en: 'About 40 minutes: conversation, measurements, examination and blood sample.',
    },
    {
      de: 'Etwa eine Woche später besprechen wir die Werte und machen mit Ihnen Ihren persönlichen Plan.',
      en: 'About a week later we discuss the results and draw up your personal plan with you.',
    },
  ],
  steps: [
    {
      // Nicki 05.12.2026: Bögen für zu Hause, damit im Termin mehr Zeit für Gespräch und Plan bleibt.
      title: { de: 'Vor dem Termin: Fragebogen und Ernährungsprotokoll', en: 'Before the appointment: questionnaire and food diary' },
      text: {
        de: 'Zu Hause füllen Sie in Ruhe einen Fragebogen aus und schreiben drei Tage lang auf, was Sie essen und trinken. Beides bringen Sie zum ersten Termin mit. So bleibt mehr Zeit für das Gespräch.',
        en: 'At home you fill in a questionnaire at your own pace and write down for three days what you eat and drink. You bring both to the first appointment. That leaves more time for the conversation.',
      },
      link: {
        label: { de: 'Fragebogen und Ernährungsprotokoll zum Ausdrucken', en: 'Questionnaire and food diary to print' },
        path: BOEGEN_PFAD,
      },
    },
    {
      title: { de: 'Ersttermin: Ihre Geschichte', en: 'First appointment: your story' },
      text: {
        de: 'Etwa 40 Minuten in der Praxis. Sie erzählen uns Ihre Gewichtsgeschichte: was Sie schon versucht haben, was geholfen hat und was nicht. Wir fragen nach Alltag, Essen, Bewegung, Schlaf und Belastung und nach Ihren Zielen.',
        en: 'About 40 minutes at the practice. You tell us your weight history: what you have tried, what helped and what did not. We ask about your everyday life, eating, activity, sleep and stress, and about your goals.',
      },
    },
    {
      title: { de: 'Messen und untersuchen', en: 'Measurements and examination' },
      text: {
        de: 'Wir messen Gewicht, Größe, Taille und Blutdruck und untersuchen Sie von Kopf bis Fuß. Aus Taille und Körpergröße ergibt sich ein Maß, das mehr über Ihr Risiko sagt als das Gewicht allein.',
        en: 'We measure weight, height, waist and blood pressure and examine you from head to toe. Waist and height together give a measure that says more about your risk than weight alone.',
      },
    },
    {
      title: { de: 'Blutabnahme im selben Termin', en: 'Blood sample in the same appointment' },
      text: {
        de: 'Am Ende des Ersttermins nehmen wir Blut ab: Blutzucker-Langzeitwert, Blutfette, Leber- und Nierenwerte, ein kleines Blutbild und, wenn er für Sie etwas aussagt, den Schilddrüsenwert. Sie müssen dafür in der Regel nicht nüchtern sein.',
        en: 'At the end of the first appointment we take a blood sample: long-term blood sugar, blood lipids, liver and kidney values, a basic blood count and, if it is informative for you, the thyroid value. You usually do not need to fast.',
      },
    },
    {
      title: { de: 'Befund und Plan', en: 'Results and plan' },
      text: {
        de: 'Wenn alle Werte vorliegen, besprechen wir sie mit Ihnen, in etwa 30 Minuten. Sie erhalten Ihren schriftlichen Plan: realistische Ziele nicht nur für die Waage, sondern auch für Taille, Blutdruck, Blutwerte, Kraft und Schlaf, und konkrete Schritte für Ernährung und Bewegung.',
        en: 'Once all values are available, we discuss them with you in about 30 minutes. You receive your written plan: realistic goals not only for the scales but also for waist, blood pressure, blood values, strength and sleep, and concrete steps for diet and activity.',
      },
    },
    {
      title: { de: 'Begleitung, wenn Sie möchten', en: 'Ongoing support if you wish' },
      text: {
        de: 'Auf Wunsch sehen wir uns danach etwa einmal im Monat: Was hat funktioniert, was nicht? Zu Hause halten Sie auf einem Wochenbogen fest, wie es läuft, und bringen ihn mit. Wir passen den Plan an, und ein Verlaufsbogen zeigt, was sich verändert. Blutwerte kontrollieren wir etwa nach drei und nach zwölf Monaten.',
        en: 'If you wish, we then meet about once a month: what worked, what did not? At home you keep a weekly sheet on how things are going and bring it along. We adjust the plan, and a progress chart shows what is changing. We recheck blood values after about three and twelve months.',
      },
      link: {
        label: { de: 'Wochenbogen zum Ausdrucken', en: 'Weekly sheet to print' },
        path: BOEGEN_PFAD,
        hash: 'wochenbogen',
      },
    },
  ],
  costs: {
    de: [
      `Ärztliches Honorar nach GOÄ (Regelsatz), je Termin: Ersttermin mit Gespräch, Messung, Untersuchung von Kopf bis Fuß und Blutabnahme ${euroDe(zweiTermine.gewichtErst)}, Befund und Plan mit eingehender Besprechung, schriftlichem Befundbericht und persönlichem Ernährungsplan ${euroDe(zweiTermine.gewichtBefund)}. Zusammen ${caDe(zweiTermineWeg.gewicht)}.`,
      `Jeder weitere Termin ist freiwillig. Ein Verlaufstermin mit Gespräch und kurzer Untersuchung kostet ${caDe(honorar.verlauf)}. Kontrollieren wir Blutwerte, sind es zwei Termine, die Blutabnahme und die Besprechung der neuen Werte mit Befundbericht: zusammen ${caDe(weg.verlaufMitBefund)}, ${zzglLaborDe()}.`,
      `Dazu kommen die Laborkosten, je nachdem, welche Werte wir gemeinsam auswählen. Kontrollen im Verlauf bestimmen wir nur, wenn sie für Ihren Plan etwas ändern.`,
      kostenVorab.de,
      erstattung.de,
    ],
    en: [
      `Medical fee under the GOÄ (standard rate), per appointment: first appointment with conversation, measurements, head-to-toe examination and blood sample ${euroEn(zweiTermine.gewichtErst)}, results and plan with a detailed discussion, a written report and a personal nutrition plan ${euroEn(zweiTermine.gewichtBefund)}. Together ${caEn(zweiTermineWeg.gewicht)}.`,
      `Every further appointment is optional. A follow-up with a conversation and brief examination costs ${caEn(honorar.verlauf)}. If we recheck blood values, there are two appointments, the blood sample and the discussion of the new values with a written report: together ${caEn(weg.verlaufMitBefund)}, ${zzglLaborEn()}.`,
      `Lab costs come on top, depending on which tests we choose together. We only recheck values later if this changes something in your plan.`,
      kostenVorab.en,
      erstattung.en,
    ],
  },
  page: {
    meta: {
      title: {
        de: `${name.de}: ärztlich begleitet`,
        en: `${name.en}: medical support`,
      },
      description: {
        de: 'Ärztliche Beratung zu Ernährung, Gewicht und Stoffwechsel in Langenfeld bei Düsseldorf: Untersuchung, Blutwerte, Bewegung, Schlaf und ein persönlicher Plan.',
        en: 'Medical advice on nutrition, weight and metabolic health in Langenfeld near Düsseldorf: examination, blood tests, activity, sleep and a personal plan.',
      },
      eyebrow: { de: 'Prävention', en: 'Prevention' },
      lead: {
        de: 'Gewicht ist mehr als eine Zahl auf der Waage. Im Ersttermin hören wir zu, messen, untersuchen Sie und nehmen Blut ab. Im zweiten Termin besprechen wir die Ergebnisse und Ihren persönlichen Plan für Ernährung, Bewegung und Schlaf. Wenn Sie möchten, begleiten wir Sie danach mit regelmäßigen Terminen.',
        en: 'Weight is more than a number on the scales. In the first appointment we listen, take measurements, examine you and take a blood sample. In the second appointment we discuss the results and your personal plan for diet, activity and sleep. If you wish, we then support you with regular appointments.',
      },
    },
    sections: [
      {
        id: 'schon-vieles-probiert',
        heading: { de: 'Wenn Sie schon vieles probiert haben', en: 'If you have already tried a lot' },
        body: {
          de: [
            'Viele Menschen haben Diäten, Apps und Programme hinter sich – und das Gefühl, damit allein gelassen worden zu sein. Wir fangen nicht bei null an: Wir sehen uns gemeinsam an, was bisher geholfen hat, was nicht und warum. Daraus entsteht ein Plan, der zu Ihrem Alltag passt.',
            'Wenn Sie möchten, begleiten wir Sie danach mit festen Terminen und derselben ärztlichen Ansprechperson. Ein Verlaufsbogen zeigt auch Veränderungen, die keine Waage misst.',
          ],
          en: [
            'Many people have been through diets, apps and programmes – and feel they were left on their own. We do not start from scratch: together we look at what has helped so far, what has not, and why. This becomes a plan that fits your everyday life.',
            'If you wish, we then support you with fixed appointments and the same doctor each time. A progress chart also shows changes no scales can measure.',
          ],
        },
      },
      {
        id: 'was-wir-ansehen',
        heading: { de: 'Was wir uns im Ersttermin ansehen', en: 'What we look at in the first appointment' },
        body: {
          de: ['Wir nehmen uns Zeit für Ihre Geschichte und sehen uns an, was für Ihren Plan zählt:'],
          en: ['We take time for your story and look at what matters for your plan:'],
        },
        list: {
          de: [
            'Gewicht, Größe, Taillenumfang und das Verhältnis von Taille zu Körpergröße,',
            'Blutdruck, mehrfach in Ruhe gemessen, und eine Untersuchung von Kopf bis Fuß,',
            'Blutzucker-Langzeitwert (HbA1c), Blutfette, Leber- und Nierenwerte, kleines Blutbild, bei Bedarf der Schilddrüsenwert,',
            'Essen, Bewegung, Schlaf, Belastung und was Sie bisher versucht haben.',
          ],
          en: [
            'weight, height, waist circumference and waist-to-height ratio,',
            'blood pressure, measured several times at rest, and a head-to-toe examination,',
            'long-term blood sugar (HbA1c), blood lipids, liver and kidney values, a basic blood count and, if needed, the thyroid value,',
            'eating, activity, sleep, stress and what you have tried so far.',
          ],
        },
        links: [{ label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' }],
      },
      {
        id: 'ernaehrung',
        heading: { de: 'Ernährung mit Plan', en: 'Nutrition with a plan' },
        body: {
          de: [
            'Statt eines starren Diätplans geht es um Ziele und Beispiele aus Ihrem Alltag: genug Eiweiß, damit die Muskeln erhalten bleiben, ballaststoffreiche Kost, feste Mahlzeiten, Einkauf und Essen unterwegs. Grundlage sind die Empfehlungen der Deutschen Gesellschaft für Ernährung.',
            'Auf Wunsch erhalten Sie einen persönlichen Ernährungsplan. Dafür schreiben Sie zwischen den beiden Terminen drei Tage lang auf, was Sie essen und trinken.',
            'Wer eine ausführliche Ernährungstherapie über mehrere Sitzungen möchte, kann sie zusätzlich bei einer qualifizierten Ernährungsfachkraft Ihrer Wahl machen. Bei bestimmten Diagnosen beteiligen sich Krankenkassen an den Kosten; eine ärztliche Bescheinigung stellen wir aus, wenn eine behandlungsbedürftige Erkrankung vorliegt.',
          ],
          en: [
            'Instead of a rigid diet plan, it is about goals and examples from your everyday life: enough protein to preserve muscle, a diet rich in fibre, regular meals, shopping and eating on the go. It is based on the recommendations of the German Nutrition Society (DGE).',
            'If you wish, you receive a personal nutrition plan. For this, you note for three days between the two appointments what you eat and drink.',
            'If you would like more detailed nutrition therapy over several sessions, you can also see a qualified nutrition professional of your choice. For certain diagnoses health insurers contribute to the costs; we issue a medical certificate if there is a condition that requires treatment.',
          ],
        },
      },
      {
        id: 'bewegung',
        heading: { de: 'Bewegung und Muskeln', en: 'Activity and muscles' },
        body: {
          de: [
            'Krafttraining an zwei bis drei Tagen pro Woche erhält die Muskulatur und hilft Herz, Stoffwechsel und Knochen. Wir besprechen, welche Bewegung zu Ihrem Alltag und Ihrem Ausgangspunkt passt und womit Sie am besten anfangen.',
          ],
          en: [
            'Strength training on two to three days a week preserves muscle and helps the heart, metabolism and bones. We discuss which kind of activity fits your everyday life and your starting point, and what to begin with.',
          ],
        },
      },
      {
        id: 'schlaf',
        heading: { de: 'Schlaf und Alltag', en: 'Sleep and everyday life' },
        body: {
          de: [
            'Schlaf, Stress und Schichtarbeit wirken auf Hunger, Energie und Bewegung. Wir fragen danach und beziehen sie in Ihren Plan ein.',
            'Lautes Schnarchen, beobachtete Atemaussetzer und starke Tagesmüdigkeit können auf eine schlafbezogene Atmungsstörung hinweisen. Dann nennen wir Ihnen den Weg zur schlafmedizinischen Abklärung.',
          ],
          en: [
            'Sleep, stress and shift work affect hunger, energy and activity. We ask about them and include them in your plan.',
            'Loud snoring, observed breathing pauses and severe daytime sleepiness can indicate a sleep-related breathing disorder. We then tell you how to get a sleep-medicine assessment.',
          ],
        },
      },
      {
        id: 'nach-leitlinie',
        heading: { de: 'Nach Leitlinie, mit Ihnen gemeinsam', en: 'Guideline-based, decided together' },
        body: {
          de: [
            'Grundlage ist die S3-Leitlinie zur Prävention und Therapie der Adipositas. Sie stellt Ernährung, Bewegung und Verhalten in den Mittelpunkt. Darauf baut Ihr Plan auf, angepasst an Ihren Ausgangspunkt und Ihren Alltag. Die Ziele legen wir gemeinsam fest.',
          ],
          en: [
            'The basis is the German S3 guideline on the prevention and treatment of obesity. It puts nutrition, physical activity and behaviour at the centre. Your plan builds on this, adapted to your starting point and your everyday life. We set the goals together.',
          ],
        },
      },
      {
        // 05.12.2026 (Nicki: Nutzen zuerst, nichts kleinreden): sagt, worauf man sich verlassen
        // kann, statt aufzuzählen, was es nicht gibt. Weiter ohne Arzneimittel, ohne
        // Gewichtsversprechen, ohne Pakete (§ 10 HWG, siehe Dateikopf).
        id: 'verlassen',
        heading: { de: 'Darauf können Sie sich verlassen', en: 'What you can rely on' },
        body: { de: [], en: [] },
        list: {
          de: [
            'In der Begleitung haben Sie feste Termine und, wann immer es geht, dieselbe ärztliche Ansprechperson.',
            'Die Ziele legen wir gemeinsam fest, und Sie erhalten Ihren Plan schriftlich.',
            'Ihr Plan baut auf normalen Lebensmitteln auf und passt zu Ihrem Alltag.',
            'Sie zahlen je Termin und nur für das, was stattfindet. Nach jedem Termin entscheiden Sie, ob und wie es weitergeht.',
            'Belastet Sie das Essen selbst, zum Beispiel durch Essanfälle, helfen wir Ihnen, die passende Behandlung zu finden.',
          ],
          en: [
            'During follow-up you have fixed appointments and, whenever possible, the same doctor.',
            'We set the goals together, and you receive your plan in writing.',
            'Your plan is built on ordinary foods and fits your everyday life.',
            'You pay per appointment and only for what takes place. After each appointment you decide whether and how to continue.',
            'If eating itself is a burden for you, for example through binge eating, we help you find the right treatment.',
          ],
        },
      },
    ],
    sourceIds: ['awmfAdipositas', 'dgeEmpfehlungen', 'dgeProtein', 'whoBewegung2020', 'awmfSchlafapnoe', 'escPraevention2021'],
    lastReviewed: new Date('2026-11-20'),
    related: [
      { label: { de: 'Fragebogen und Ernährungsprotokoll zum Ausdrucken', en: 'Questionnaire and food diary to print' }, path: BOEGEN_PFAD },
      { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
      { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
      { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
      { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
      { label: { de: 'Kosten & Abrechnung', en: 'Fees & billing' }, path: '/kosten' },
    ],
    faq: [
      {
        q: { de: 'Wie viel werde ich abnehmen?', en: 'How much weight will I lose?' },
        a: {
          de: 'Das versprechen wir nicht. Jeder Körper und jeder Alltag ist anders. Wir achten nicht nur auf die Waage, sondern auch auf Taille, Blutdruck, Blutwerte, Kraft und Schlaf.',
          en: 'We do not promise that. Every body and every everyday life is different. We look not only at the scales but also at waist, blood pressure, blood values, strength and sleep.',
        },
      },
      {
        q: { de: 'Was bringe ich zum ersten Termin mit?', en: 'What should I bring to the first appointment?' },
        a: {
          de: 'Den ausgefüllten Fragebogen und Ihr Ernährungsprotokoll über drei Tage; beide Bögen finden Sie auf unserer Seite zum Ausdrucken. Dazu eine Liste Ihrer Medikamente und frühere Blutwerte, wenn Sie welche haben.',
          en: 'The completed questionnaire and your three-day food diary; you will find both sheets on our website to print. Also a list of your medication and earlier blood results if you have any.',
        },
      },
      {
        q: { de: 'Warum zwei Termine?', en: 'Why two appointments?' },
        a: {
          de: 'Im Ersttermin lernen wir Sie kennen, untersuchen Sie und nehmen Blut ab. Bis alle Werte vorliegen, dauert es einige Tage. Im zweiten Termin liegen alle Ergebnisse vor, und Ihr Plan baut auf ihnen auf.',
          en: 'In the first appointment we get to know you, examine you and take a blood sample. It takes a few days until all values are available. In the second appointment all results are ready, and your plan builds on them.',
        },
      },
      {
        q: { de: 'Muss ich mich für längere Zeit verpflichten?', en: 'Do I have to commit for a longer period?' },
        a: {
          de: 'Nein. Jeder Termin wird einzeln abgerechnet. Nach Befund und Plan entscheiden Sie, ob Sie weitere Termine möchten. Sie können jederzeit aufhören oder in Ihre Hausarztpraxis wechseln.',
          en: 'No. Each appointment is billed individually. After the results and plan appointment you decide whether you would like further appointments. You can stop at any time or return to your GP.',
        },
      },
      {
        q: { de: 'Sind auch Termine per Video möglich?', en: 'Are video appointments possible?' },
        a: {
          de: 'Der Ersttermin mit Untersuchung findet immer in der Praxis statt. Ob einzelne Verlaufsgespräche später auch per Video möglich sind, sagen wir Ihnen, sobald dieser Weg eingerichtet ist.',
          en: 'The first appointment with examination always takes place at the practice. We will let you know once individual follow-up conversations can also be held by video.',
        },
      },
    ],
  },
};
