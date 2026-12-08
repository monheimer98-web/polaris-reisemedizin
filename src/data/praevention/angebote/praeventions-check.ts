/**
 * Gesundheitscheck (DE/EN). Nickis Ablauf vom 20.11.2026 (ca. 18:50):
 * Termin 1 = Gesundheitsuntersuchung (Nr. 29 + 250, Ruhe-EKG Nr. 651 auf
 * Wunsch): Anamnese, Risikoprofil, Untersuchung von Kopf bis Fuß, Messungen,
 * Blutabnahme („Kleiner Check“, seit 07.12.2026). Termin 2 = Befundbesprechung mit schriftlichem
 * Befundbericht (Nr. 1 + 75; seit 05.12.2026, damit beide Termine ohne Labor
 * unter 100 € bleiben). Nüchternwerte: eigener kurzer Termin.
 * Seit 05.12.2026 abends (Preiskonzept Fassung 3) zwei Stufen: der Gesundheitscheck
 * (ca. 91 €, Kleiner Check) und der „Gesundheitscheck mit Ruhe-EKG“ (ca. 127 €: Nr. 29 +
 * 250 + 651, Termin 2 Nr. 3 + 75, „Großer Check“; Patienten kommen nicht eigens nüchtern, s. Frage „nüchtern?“) mit eigenem Buchungsknopf (`pv-v1-ekg`).
 * Der Befundbericht ist das sichtbare Ergebnis und steht deshalb oben.
 * Kein Festpreis, kein „inklusive", kein Heilversprechen. Kein Abschnitt „Was nicht dazugehört“
 * (Nicki 04./05.12.2026: positiv formulieren, nichts kleinreden).
 */
import type { PreventionOffer } from '../types';
import { honorar, labor, laborCa, zweiTermine, zweiTermineWeg, caDe, caEn, zzglLaborDe, zzglLaborEn, euroDe, euroEn } from '../preise';
import { kostenVorab } from './zwei-termine';
import { gewichtUndStoffwechsel } from './gewicht-und-stoffwechsel';

export const praeventionsCheck: PreventionOffer = {
  slug: 'gesundheitscheck',
  bookingType: 'pv-v1',
  bookingLabel: { de: 'Gesundheitscheck buchen', en: 'Book the health check-up' },
  secondaryBooking: { type: 'pv-v1-ekg', label: { de: 'Gesundheitscheck mit Ruhe-EKG buchen', en: 'Book the check-up with resting ECG' } },
  group: 'checks',
  stage: 1,
  shortName: { de: 'Gesundheitscheck', en: 'Health check-up' },
  teaser: {
    de: 'Zwei Termine: Gesundheitsuntersuchung von Kopf bis Fuß mit Messungen und Blutabnahme, dann die Besprechung aller Werte und Ihr schriftlicher Befundbericht.',
    en: 'Two appointments: a head-to-toe health examination with measurements and blood sample, then a discussion of all results and your written report.',
  },
  facts: {
    forWhom: {
      de: 'Erwachsene ohne Beschwerden, privat versichert oder als Selbstzahler, die wissen möchten, wo sie gesundheitlich stehen.',
      en: 'Adults without symptoms, privately insured or self-paying, who want to know where they stand with their health.',
    },
    appointments: {
      de: 'Termin 1 ca. 40 Min. mit Gespräch, Untersuchung, Messungen und Blutabnahme, mit Ruhe-EKG ca. 45 Min.; etwa eine Woche später Besprechung der Werte ca. 20 Min. Beide Termine in der Praxis.',
      en: 'Appointment 1 approx. 40 min with consultation, examination, measurements and blood sample, approx. 45 min with a resting ECG; about a week later discussion of results approx. 20 min. Both appointments at the practice.',
    },
    fee: {
      de: `Nach GOÄ, je nachdem, was Sie brauchen. Typisch für beide Termine zusammen: ${caDe(zweiTermineWeg.check)}. Gesundheitscheck mit Ruhe-EKG und großem Labor: ${caDe(zweiTermineWeg.checkMitEkg)}.`,
      en: `Under the GOÄ, depending on what you need. Typically for both appointments together: ${caEn(zweiTermineWeg.check)}. Health check-up with resting ECG and extended lab panel: ${caEn(zweiTermineWeg.checkMitEkg)}.`,
    },
    lab: {
      de: `${zzglLaborDe(laborCa.check)}, mit Ruhe-EKG und großem Labor ${zzglLaborDe(laborCa.checkMitEkg)}; auf Wunsch einmalig Lp(a). Die Werte legen wir im Termin gemeinsam fest und nennen Ihnen den Betrag vorher`,
      en: `${zzglLaborEn(laborCa.check)}, with resting ECG and extended lab panel ${zzglLaborEn(laborCa.checkMitEkg)}; a one-off Lp(a) test if you wish. We decide together at the appointment which values to measure and tell you the amount beforehand`,
    },
  },
  ruhig: {
    kicker: { de: 'Vorsorge für Erwachsene, in zwei Terminen', en: 'Preventive care for adults, in two appointments' },
    kurz: { de: 'Gesundheitscheck', en: 'Health check-up' },
    bild: {
      src: '/images/praevention/vorsorge-stethoskop-1600.webp',
      width: 1600,
      height: 1066,
      alt: { de: 'Stethoskop auf einem hellen Tisch, dahinter eine kleine Pflanze', en: 'Stethoscope on a pale table with a small plant behind it' },
      position: '58% 70%',
    },
    fakten: [
      {
        label: { de: 'Für wen', en: 'Who it is for' },
        value: {
          de: 'Erwachsene, die wissen möchten, wo sie gesundheitlich stehen: privat versichert oder als Selbstzahler',
          en: 'Adults who want to know where they stand health-wise: privately insured or self-paying',
        },
      },
      {
        label: { de: 'Ihre Termine', en: 'Your appointments' },
        value: {
          de: 'Termin 1 mit Gespräch, Untersuchung, Messungen und Blutabnahme, etwa 40 Minuten, mit Ruhe-EKG etwa 45 Minuten. Rund eine Woche später Besprechung aller Werte, etwa 20 Minuten.',
          en: 'Appointment 1 with conversation, examination, measurements and blood sample, about 40 minutes, about 45 minutes with a resting ECG. About a week later a discussion of all results, about 20 minutes.',
        },
      },
      {
        label: { de: 'Das nehmen Sie mit', en: 'What you take home' },
        value: {
          de: 'Ihren schriftlichen Befundbericht: alle Werte mit Grafik und Einordnung',
          en: 'Your written report: all values with a chart and an assessment',
        },
      },
      {
        label: { de: 'Wer Sie betreut', en: 'Who looks after you' },
        value: { de: 'Unser ärztliches Team', en: 'Our medical team' },
      },
      {
        label: { de: 'Kosten', en: 'Costs' },
        value: {
          de: `${caDe(zweiTermineWeg.check)} für beide Termine, ${zzglLaborDe(laborCa.check)}. Mit Ruhe-EKG und großem Labor ${caDe(zweiTermineWeg.checkMitEkg)}, ${zzglLaborDe(laborCa.checkMitEkg)}. Abrechnung nach GOÄ.`,
          en: `${caEn(zweiTermineWeg.check)} for both appointments, ${zzglLaborEn(laborCa.check)}. With resting ECG and extended lab panel ${caEn(zweiTermineWeg.checkMitEkg)}, ${zzglLaborEn(laborCa.checkMitEkg)}. Billed under the GOÄ.`,
        },
      },
    ],
    ablaufTitel: { de: 'Der Gesundheitscheck im Einzelnen', en: 'The health check-up in detail' },
    weiter: [
      {
        titel: { de: 'Blutwerte verstehen', en: 'Understanding blood values' },
        links: [
          { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
          { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
          { label: { de: 'Lipoprotein(a)', en: 'Lipoprotein(a)' }, path: '/ratgeber/lipoprotein-a' },
          { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
        ],
      },
      {
        titel: { de: 'Weitere Angebote', en: 'More services' },
        links: [
          { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
          { label: gewichtUndStoffwechsel.shortName, path: '/praevention/gewicht-und-stoffwechsel' },
          { label: { de: 'Kosten und Abrechnung', en: 'Fees and billing' }, path: '/kosten' },
        ],
      },
    ],
    abschluss: {
      title: { de: 'Wissen, wo Sie stehen', en: 'Know where you stand' },
      lead: {
        de: 'Buchen Sie online den ersten Termin des Gesundheitschecks. Wenn Sie unsicher sind, ob der Check oder einzelne Blutwerte besser passen, rufen Sie uns an.',
        en: 'Book the first appointment of the health check-up online. If you are unsure whether the check-up or individual blood tests suit you better, give us a call.',
      },
    },
  },
  // Nicki 08.12.2026: oben zeigen, dass wir die Werte gemeinsam besprechen, mit Beispielbericht.
  werteBesprechen: true,
  kurzAblaufTitel: { de: 'So läuft der Gesundheitscheck ab', en: 'How the health check-up works' },
  kurzAblauf: [
    {
      de: 'Online den ersten Termin buchen, auch abends oder samstags.',
      en: 'Book the first appointment online, also in the evening or on Saturday.',
    },
    {
      de: 'Etwa 40 Minuten: Gespräch, Untersuchung von Kopf bis Fuß, Messungen und Blutabnahme.',
      en: 'About 40 minutes: conversation, head-to-toe examination, measurements and blood sample.',
    },
    {
      de: 'Etwa eine Woche später besprechen wir alle Werte. Ihren Befundbericht bekommen Sie schriftlich.',
      en: 'About a week later we go through all results. You receive your written report.',
    },
  ],
  steps: [
    {
      title: { de: 'Termin 1: Gesundheitsuntersuchung', en: 'Appointment 1: health examination' },
      text: {
        de: 'Etwa 40 Minuten in der Praxis. Wir sprechen über Ihre Vorgeschichte, Ihre Familie, Ihren Alltag und Ihre Ziele, untersuchen Sie von Kopf bis Fuß und sehen in Ihren Impfpass. Wir besprechen, welche Blutwerte bei Ihnen etwas aussagen und was das kostet.',
        en: 'About 40 minutes at the practice. We talk about your medical history, your family, your everyday life and your goals, examine you from head to toe and look at your vaccination record. We discuss which blood tests are informative in your case and what this costs.',
      },
    },
    {
      title: { de: 'Noch in Termin 1: Messungen und Blutabnahme', en: 'Still in appointment 1: measurements and blood sample' },
      text: {
        de: 'Unser Praxisteam misst Blutdruck, Größe, Gewicht und Taillenumfang und nimmt Blut ab: Blutbild, Blutfette, Blutzucker-Langzeitwert (HbA1c), Nierenwert, Harnsäure und ein Leberwert, beim ersten Check auf Wunsch einmalig Lp(a). Nüchtern müssen Sie dafür nicht sein. Im Gesundheitscheck mit Ruhe-EKG schreiben wir außerdem ein EKG und bestimmen das große Labor.',
        en: 'Our practice team measures blood pressure, height, weight and waist circumference and takes a blood sample: blood count, blood lipids, long-term blood sugar (HbA1c), kidney value, uric acid and a liver value, and at the first check-up a one-off Lp(a) test if you wish. You do not need to fast for this. In the check-up with resting ECG we also record an ECG and run the extended lab panel.',
      },
    },
    {
      title: { de: 'Termin 2: Besprechung Ihrer Werte', en: 'Appointment 2: discussing your results' },
      text: {
        de: 'Etwa eine Woche später, wenn alle Werte vorliegen. In etwa 20 Minuten gehen wir alle Ergebnisse mit Ihnen durch: Untersuchung, Messungen, Blutwerte und, wenn gemacht, das Ruhe-EKG. Wir besprechen, was daraus folgt.',
        en: 'About a week later, once all results are in. In about 20 minutes we go through all results with you: examination, measurements, blood tests and, if recorded, the resting ECG. We discuss what follows from them.',
      },
    },
    {
      title: { de: 'Ihr Befundbericht zum Mitnehmen', en: 'Your written report to take home' },
      text: {
        de: 'Sie gehen mit Ihrem schriftlichen Befundbericht nach Hause: Ihre Werte mit Grafik und Einordnung und was daraus folgt.',
        en: 'You leave with your written report: your values with a chart and an assessment, and what follows from them.',
      },
    },
  ],
  costs: {
    de: [
      `Ärztliches Honorar nach GOÄ (Regelsatz), je Termin: Termin 1, Gesundheitsuntersuchung mit Blutabnahme, ${euroDe(zweiTermine.checkErst)}; Termin 2, Besprechung aller Werte mit Befundbericht, ${euroDe(zweiTermine.checkBefund)}. Zusammen ${caDe(zweiTermineWeg.check)}.`,
      `Gesundheitscheck mit Ruhe-EKG und großem Labor: Termin 1 wie oben, dazu das Ruhe-EKG ${euroDe(zweiTermine.ekg)}; Termin 2 als ausführliche Besprechung aller Werte und des EKG mit Befundbericht ${euroDe(zweiTermine.checkBefundEingehend)}. Zusammen ${caDe(zweiTermineWeg.checkMitEkg)}.`,
      `Dazu kommen die Laborkosten: für den Gesundheitscheck ca. ${laborCa.check.von} €, mit Ruhe-EKG und großem Labor ca. ${laborCa.checkMitEkg.von} €, auf Wunsch einmalig Lp(a). Sie hängen davon ab, welche Werte wir im Termin gemeinsam auswählen; den Betrag nennen wir Ihnen vorher. Einfache Werte rechnen wir über unsere Laborgemeinschaft auf unserer Rechnung ab, die übrigen berechnet das Labor selbst. Weitere Werte bestimmen wir nur, wenn wir sie gemeinsam für sinnvoll halten.`,
      `Eine Impfung im selben Termin wird zusätzlich nach GOÄ berechnet, ${caDe(honorar.impfung)}, dazu kommt der Impfstoff.`,
      kostenVorab.de,
      'Private Krankenversicherungen und Beihilfe erstatten Gesundheitsuntersuchungen je nach Tarif, häufig in den Abständen der gesetzlichen Gesundheitsuntersuchung (ab 35 Jahren alle drei Jahre). Bitte klären Sie die Erstattung vorab.',
    ],
    en: [
      `Medical fee under the GOÄ (standard rate), per appointment: appointment 1, health examination with blood sample, ${euroEn(zweiTermine.checkErst)}; appointment 2, discussion of all results with written report, ${euroEn(zweiTermine.checkBefund)}. Together ${caEn(zweiTermineWeg.check)}.`,
      `Health check-up with resting ECG and extended lab panel: appointment 1 as above, plus the resting ECG ${euroEn(zweiTermine.ekg)}; appointment 2 as a detailed discussion of all results and the ECG with written report ${euroEn(zweiTermine.checkBefundEingehend)}. Together ${caEn(zweiTermineWeg.checkMitEkg)}.`,
      `Lab costs come on top: approx. €${laborCa.check.von} for the health check-up, approx. €${laborCa.checkMitEkg.von} with resting ECG and extended lab panel, plus a one-off Lp(a) test if you wish. They depend on which values we choose together at the appointment; we tell you the amount beforehand. Simple values appear on our invoice via our laboratory association, the others are invoiced by the laboratory itself. We only measure further values if we agree that they make sense.`,
      `A vaccination in the same appointment is billed additionally under the GOÄ, ${caEn(honorar.impfung)}, plus the vaccine.`,
      kostenVorab.en,
      'Private health insurers and civil-service allowances (Beihilfe) reimburse health check-ups depending on the tariff, often at the intervals of the statutory check-up (every three years from age 35). Please check reimbursement in advance.',
    ],
  },
  page: {
    meta: {
      title: {
        de: 'Gesundheitscheck in Langenfeld: zwei Termine, ein Befundbericht',
        en: 'Health check-up in Langenfeld: two appointments, one written report',
      },
      description: {
        de: 'Gesundheitscheck für Privatversicherte und Selbstzahler in Langenfeld bei Düsseldorf: Messungen, Blutwerte, Untersuchung von Kopf bis Fuß und Befundbericht.',
        en: 'Health check-up for privately insured and self-paying patients in Langenfeld near Düsseldorf: measurements, blood tests, a full examination and a report.',
      },
      eyebrow: {
        de: 'Prävention',
        en: 'Prevention',
      },
      lead: {
        de: 'Viele Menschen fühlen sich gesund und möchten wissen, wo sie stehen. Im Gesundheitscheck sehen wir uns in zwei Terminen an, was für Herz, Gefäße und Stoffwechsel nach heutigem Wissen besonders zählt. Am Ende erhalten Sie Ihren schriftlichen Befundbericht: alle Werte mit Grafik und Einordnung, zum Mitnehmen.',
        en: 'Many people feel healthy and want to know where they stand. In the health check-up we use two appointments to look at what, according to current knowledge, matters most for the heart, blood vessels and metabolism. At the end you receive your written report: all values with a chart and an assessment, to take home.',
      },
    },
    sections: [
      {
        id: 'befundbericht',
        heading: { de: 'Was in Ihrem Befundbericht steht', en: 'What your written report contains' },
        body: {
          de: [
            'Am Ende des Checks steht Ihr schriftlicher Befundbericht. Wir gehen ihn im zweiten Termin Punkt für Punkt mit Ihnen durch, und Sie nehmen ihn mit nach Hause. Darin steht:',
          ],
          en: [
            'The check-up ends with your written report. We go through it with you point by point in the second appointment, and you take it home. It contains:',
          ],
        },
        list: {
          de: [
            'alle Werte auf einen Blick, mit einer Grafik, die zeigt, wo jeder Wert liegt,',
            'zu jedem Wert eine ärztliche Einordnung in verständlichen Worten,',
            'Blutdruck, Gewicht, Taille und, wenn gemacht, das Ergebnis des Ruhe-EKG,',
            'ab 40 Jahren Ihr geschätztes Risiko für Herz-Kreislauf-Erkrankungen in den nächsten zehn Jahren, berechnet nach der europäischen Leitlinie,',
            'Ihren Impfschutz und welche Impfung gerade ansteht,',
            'was daraus folgt: nichts tun, später kontrollieren oder abklären lassen.',
          ],
          en: [
            'all values at a glance, with a chart that shows where each value lies,',
            'a medical assessment of each value in plain language,',
            'blood pressure, weight, waist and, if recorded, the result of the resting ECG,',
            'from age 40, your estimated ten-year risk of cardiovascular disease, calculated according to the European guideline,',
            'your vaccination status and which vaccination is due,',
            'what follows: do nothing, recheck later or investigate further.',
          ],
        },
        callout: {
          variant: 'info',
          title: { de: 'Beim nächsten Check: Ihr Verlauf', en: 'At your next check-up: your trend' },
          text: {
            de: 'Kommen Sie wieder zum Check, zeigt der Befundbericht Ihre früheren und neuen Werte nebeneinander. So sehen Sie, was sich verändert hat.',
            en: 'When you come back for a check-up, the report shows your earlier and new values side by side. That way you can see what has changed.',
          },
        },
      },
      {
        id: 'was-wir-ansehen',
        heading: { de: 'Was wir uns ansehen', en: 'What we look at' },
        body: {
          de: [
            'Der Check konzentriert sich auf das, woraus sich etwas ableiten lässt. Im ersten Termin untersuchen wir Sie, unser Praxisteam misst und nimmt Blut ab. Im zweiten Termin besprechen wir alles zusammen.',
          ],
          en: [
            'The check-up focuses on what leads to a decision. In the first appointment we examine you, and our practice team takes measurements and a blood sample. In the second appointment we discuss everything together.',
          ],
        },
        list: {
          de: [
            'Blutdruck, mehrfach in Ruhe gemessen, Größe, Gewicht, Taillenumfang und das Verhältnis von Taille zu Körpergröße,',
            'Blutfette, Blutzucker-Langzeitwert (HbA1c) und Nierenfunktion,',
            'Ihre Vorgeschichte und Erkrankungen in Ihrer Familie,',
            'Bewegung, Ernährung, Schlaf, Rauchen, Alkohol und Belastung im Alltag,',
            'eine Untersuchung von Kopf bis Fuß,',
            'Ihren Impfschutz anhand Ihres Impfpasses.',
          ],
          en: [
            'blood pressure, measured several times at rest, height, weight, waist circumference and waist-to-height ratio,',
            'blood lipids, long-term blood sugar (HbA1c) and kidney function,',
            'your medical history and conditions in your family,',
            'physical activity, diet, sleep, smoking, alcohol and everyday stress,',
            'a head-to-toe examination,',
            'your vaccination status based on your vaccination record.',
          ],
        },
      },
      {
        id: 'blutwerte',
        heading: { de: 'Welche Blutwerte wir bestimmen', en: 'Which blood tests we do' },
        body: {
          de: [
            'Zum Gesundheitscheck gehören das Blutbild, die Blutfette, der Blutzucker-Langzeitwert (HbA1c), der Nierenwert, die Harnsäure und ein Leberwert. Blutfette, HbA1c und Nierenwert fließen in die Einschätzung Ihres Herz-Kreislauf-Risikos ein. Nüchtern müssen Sie dafür nicht sein.',
            'Lipoprotein(a), kurz Lp(a), ist ein Blutfett, dessen Höhe vor allem vererbt ist. Ein hoher Wert erhöht das Risiko für Herz-Kreislauf-Erkrankungen, auch wenn die übrigen Blutfette unauffällig sind. Die Europäische Atherosklerose-Gesellschaft empfiehlt, Lp(a) bei Erwachsenen mindestens einmal zu bestimmen. Wurde der Wert schon einmal gemessen, ist keine Wiederholung nötig.',
            'Weitere Werte bestimmen wir nur, wenn sie für Ihre Frage etwas aussagen. Einzelne Werte auf Wunsch, etwa Eisenspeicher oder Vitamine, gibt es im Laborwerte-Check.',
          ],
          en: [
            'The health check-up includes the blood count, blood lipids, long-term blood sugar (HbA1c), the kidney value, uric acid and a liver value. Blood lipids, HbA1c and the kidney value feed into the assessment of your cardiovascular risk. You do not need to fast for these.',
            'Lipoprotein(a), Lp(a) for short, is a blood lipid whose level is largely inherited. A high level increases the risk of cardiovascular disease even when other lipids are normal. The European Atherosclerosis Society recommends measuring Lp(a) at least once in adults. If it has been measured before, there is no need to repeat it.',
            'We only measure further values if they are informative for your question. Single tests on request, such as iron stores or vitamins, are available in the blood test check.',
          ],
        },
        links: [
          { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      { label: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, path: '/ratgeber/cholesterin-blutfette' },
      { label: { de: 'Lipoprotein(a): einmal im Leben messen', en: 'Lipoprotein(a): measure once in a lifetime' }, path: '/ratgeber/lipoprotein-a' },
      { label: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, path: '/ratgeber/langzeitzucker-hba1c' },
          { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
        ],
      },
      {
        id: 'ekg',
        heading: { de: 'Gesundheitscheck mit Ruhe-EKG und großem Labor', en: 'Health check-up with resting ECG and extended lab panel' },
        body: {
          de: [
            'Sie möchten es genauer wissen? Dann buchen Sie den Gesundheitscheck mit Ruhe-EKG. Der Ablauf in zwei Terminen ist derselbe, dazu kommt:',
          ],
          en: [
            'Would you like a closer look? Then book the health check-up with resting ECG. The two appointments run the same way, with these additions:',
          ],
        },
        list: {
          de: [
            'ein Ruhe-EKG im ersten Termin: Es zeichnet im Liegen die elektrische Tätigkeit des Herzens auf, zum Beispiel Herzrhythmus und Herzfrequenz,',
            'das große Labor: alle Werte des Gesundheitschecks, dazu Blutzucker, weitere Leberwerte, Kalium und Calcium,',
            'im zweiten Termin eine ausführliche Besprechung aller Werte und des EKG, mit Ihrem schriftlichen Befundbericht.',
          ],
          en: [
            'a resting ECG in the first appointment: it records the electrical activity of the heart while you lie down, for example heart rhythm and heart rate,',
            'the extended lab panel: all values of the health check-up, plus blood sugar, further liver values, potassium and calcium,',
            'in the second appointment a detailed discussion of all results and the ECG, with your written report.',
          ],
        },
      },
      {
        id: 'impfschutz',
        heading: { de: 'Impfschutz gleich mit prüfen', en: 'Checking your vaccinations at the same time' },
        body: {
          de: [
            'Bringen Sie zum ersten Termin Ihren Impfpass mit. Wir prüfen die Standardimpfungen nach den Empfehlungen der Ständigen Impfkommission (STIKO). Fehlt eine Impfung, können Sie sie bei uns in der Praxis nachholen.',
          ],
          en: [
            'Please bring your vaccination record to the first appointment. We check your standard vaccinations against the recommendations of the German Standing Committee on Vaccination (STIKO). If a vaccination is missing, you can catch up on it at our practice.',
          ],
        },
      },
      {
        // 05.12.2026 (Nicki: Nutzen zuerst, nichts kleinreden): statt „Was nicht dazugehört“ steht
        // hier, wie es nach dem Check weitergeht; der Hinweis auf die gesetzliche Früherkennung bleibt.
        id: 'danach',
        heading: { de: 'Wie es nach dem Check weitergeht', en: 'What happens after the check-up' },
        body: {
          de: [
            'Der Gesundheitscheck konzentriert sich auf das, woraus sich für Sie etwas ableiten lässt: Herz, Gefäße, Stoffwechsel und Impfschutz. Zeigt sich dabei etwas, das eine weitere Untersuchung oder eine Behandlung braucht, nennen wir Ihnen den nächsten Schritt und schreiben, mit Ihrem Einverständnis, Ihrer Hausarztpraxis.',
            'Die gesetzlichen Früherkennungsuntersuchungen nehmen Sie weiter wie gewohnt wahr; der Check ergänzt sie.',
          ],
          en: [
            'The health check-up focuses on what you can actually act on: heart, blood vessels, metabolism and vaccination status. If it reveals something that needs further investigation or treatment, we tell you the next step and, with your consent, write to your GP.',
            'You continue to attend the statutory screening examinations as usual; the check-up complements them.',
          ],
        },
      },
    ],
    sourceIds: ['escPraevention2021', 'escEasLipide2019', 'easLpa2022', 'nvlHypertonie', 'gbaGesundheitsuntersuchung', 'whoBewegung2020', 'stikoImpfempfehlungen', 'goae'],
    lastReviewed: new Date('2026-11-20'),
    related: [
      { label: { de: 'Blutabnahme und Blutwerte', en: 'Blood tests' }, path: '/praevention/laborwerte-check' },
      { label: gewichtUndStoffwechsel.shortName, path: '/praevention/gewicht-und-stoffwechsel' },
      { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      { label: { de: 'Großes Blutbild: Kosten', en: 'Full blood count: costs' }, path: '/ratgeber/grosses-blutbild-kosten' },
      { label: { de: 'Reisemedizinische Beratung', en: 'Travel medicine consultation' }, path: '/leistungen/reiseberatung' },
      { label: { de: 'Reiseimpfungen im Überblick', en: 'Travel vaccinations at a glance' }, path: '/leistungen/reiseimpfungen' },
      { label: { de: 'Kosten & Abrechnung', en: 'Fees & billing' }, path: '/kosten' },
    ],
    faq: [
      {
        q: { de: 'Warum zwei Termine?', en: 'Why two appointments?' },
        a: {
          de: 'Damit im zweiten Termin alle Werte vorliegen. Im ersten Termin untersuchen wir Sie, messen und nehmen Blut ab. Etwa eine Woche später, wenn alle Werte vorliegen, besprechen wir alle Ergebnisse auf einmal, und Sie nehmen Ihren Befundbericht mit.',
          en: 'So that all results are available in the second appointment. In the first appointment we examine you, take measurements and a blood sample. About a week later, once all results are in, we discuss all results at once, and you take your report home.',
        },
      },
      {
        q: { de: 'Muss ich zur Blutentnahme nüchtern sein?', en: 'Do I need to fast for the blood test?' },
        a: {
          de: 'Nein. Sie können auch abends buchen und essen vorher ganz normal. Die Werte des Gesundheitschecks lassen sich ohne Nüchternheit bestimmen; nehmen Sie Ihre Medikamente wie gewohnt ein. Nur der Blutzucker im großen Labor des Gesundheitschecks mit Ruhe-EKG braucht Nüchternheit. Sind Sie zum Termin nicht nüchtern, besprechen wir mit Ihnen, ob wir dieses Blut in einem eigenen kurzen Termin abnehmen oder es bei den übrigen Werten bleibt.',
          en: 'No. You can book an evening appointment too and eat as usual beforehand. The values of the health check-up can be measured without fasting; take your medication as usual. Only the blood sugar in the extended panel of the check-up with resting ECG needs fasting. If you have eaten before the appointment, we discuss with you whether we take this blood in a separate short appointment or stick with the other values.',
        },
      },
      {
        q: { de: 'Was bringe ich zum ersten Termin mit?', en: 'What should I bring to the first appointment?' },
        a: {
          de: 'Ihren Impfpass, eine Liste Ihrer Medikamente und, wenn vorhanden, frühere Befunde.',
          en: 'Your vaccination record, a list of your medication and, if available, earlier test results.',
        },
      },
      {
        q: { de: 'Ich bin gesetzlich versichert. Kann ich trotzdem kommen?', en: 'I have statutory health insurance. Can I still come?' },
        a: {
          de: 'Ja. Polaris ist eine Privatpraxis; Sie zahlen das Honorar nach GOÄ selbst. Die gesetzliche Gesundheitsuntersuchung ab 35 Jahren erhalten Sie ohne Zuzahlung in Ihrer Hausarztpraxis.',
          en: 'Yes. Polaris is a private practice; you pay the fee under the GOÄ yourself. The statutory check-up from age 35 is available at no extra cost from your GP.',
        },
      },
    ],
  },
};
