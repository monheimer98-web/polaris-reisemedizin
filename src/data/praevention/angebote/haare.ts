/**
 * Haarsprechstunde (DE/EN), Seite /praevention/haare, plus
 * die Unterseite /praevention/haare/prp als `haarePrp`. Quelle:
 * haare-seitentexte.md der Sitzung „PRP und Haarsprechstunde“, Stand
 * 20.11.2026, 19:30.
 *
 * Nickis Entscheidungen vom 20.11.: kein Auflichtgerät (Nr. 1 + 5 + 250 =
 * ca. 26 €), Haarsprechstunde online ab 29.11. (HAARE_AB), PRP direkt buchbar
 * und gleich mit der Website live; die ersten freien PRP-Termine liegen ab
 * 04.12. (PRP_AB, steuert die Praxissoftware). PRP ca. 260 € je Sitzung mit
 * Röhrchen (Honorarvereinbarung nach § 2 GOÄ, `prpPreis` in preise.ts).
 * Nicki 04.12.2026: eigenes „Erstgespräch Haarausfall“ (15 Min., nur Gespräch,
 * ca. 20 €, sofort buchbar, `pv-haare-erst`); die Haarsprechstunde dauert 30 Min.
 * mit Mikroskopie (Nr. 1 + 7 + 750 + 250) und ist online für Termine ab 10.12.
 * buchbar. Nicht mehr schreiben, dass wir „keinen Haartest“ machen.
 * Nicki 05.12.2026 (Preiskonzept Fassung 3): Verlaufstermin mit Auflichtmikroskop und
 * Fotovergleich (Nr. 1 + 5 + 750, ca. 37 €), empfohlen nach drei und sechs Monaten;
 * Laborkosten mit Betrag „(ca. 40 €)“.
 * Rezeptpflichtige Tabletten („für Männer, auf Rezept“) nicht genannt, weil
 * der Wirkstoff daraus erkennbar wäre (§ 10 HWG, BGH I ZR 74/25); es bleibt
 * „ein Mittel zum Auftragen“ oder „eine andere Behandlung“.
 */
import type { ClinicalPage } from '../../types';
import type { PreventionOffer } from '../types';
import { haarPreis, laborCa, prpPreis, caDe, caEn, zzglLaborDe, zzglLaborEn } from '../preise';
import { kostenVorab } from './zwei-termine';

const beideTermine = haarPreis.sprechstunde + haarPreis.befund;

export const haare: PreventionOffer = {
  slug: 'haare',
  bookingType: 'pv-haare-erst',
  bookingLabel: { de: 'Erstgespräch Haarausfall buchen', en: 'Book a first consultation on hair loss' },
  secondaryBooking: { type: 'pv-haare', label: { de: 'Haarsprechstunde mit Untersuchung buchen', en: 'Book the hair consultation with examination' } },
  group: 'begleitung',
  stage: 1,
  shortName: { de: 'Haarsprechstunde', en: 'Hair consultation' },
  teaser: {
    de: 'Ihr Haar wird dünner? In der Haarsprechstunde suchen wir nach der Ursache, mit Untersuchung der Kopfhaut und Blutwerten. Danach bekommen Sie einen Plan. PRP aus Eigenblut können Sie auch direkt buchen.',
    en: 'Is your hair getting thinner? In the hair consultation we look for the cause, with an examination of the scalp and blood tests. You then receive a plan. You can also book PRP from your own blood directly.',
  },
  facts: {
    forWhom: {
      de: 'Frauen und Männer, deren Haar langsam dünner wird oder bei denen seit einigen Wochen deutlich mehr Haare ausfallen.',
      en: 'Women and men whose hair is slowly getting thinner or who have noticeably more hair falling out for some weeks.',
    },
    appointments: {
      de: 'Erstgespräch Haarausfall ca. 15 Min., nur das Gespräch. Haarsprechstunde mit Untersuchung ca. 30 Min. in der Praxis, Termine ab dem 12.12.2026; etwa eine Woche später Befund und schriftlicher Behandlungsplan ca. 15 Min.',
      en: 'First consultation on hair loss approx. 15 min, conversation only. Hair consultation with examination approx. 30 min at the practice, appointments from 12 December 2026; about a week later results and written treatment plan approx. 15 min.',
    },
    fee: {
      de: `Nach GOÄ. Erstgespräch ${caDe(haarPreis.erstgespraech)}. Haarsprechstunde mit Befund und Behandlungsplan: ${caDe(beideTermine)} für beide Termine zusammen; ein späterer Verlaufstermin mit Auflichtmikroskop und Fotovergleich ${caDe(haarPreis.verlauf)}.`,
      en: `Under the GOÄ. First consultation ${caEn(haarPreis.erstgespraech)}. Hair consultation with results and treatment plan: ${caEn(beideTermine)} for both appointments together; a later follow-up with microscopy and photo comparison ${caEn(haarPreis.verlauf)}.`,
    },
    lab: {
      de: `${zzglLaborDe(laborCa.haare)} für Ferritin, kleines Blutbild und TSH, je nach Wert auf unserer Rechnung oder vom Labor`,
      en: `${zzglLaborEn(laborCa.haare)} for ferritin, basic blood count and TSH, on our invoice or from the laboratory, depending on the test`,
    },
  },
  ruhig: {
    kicker: { de: 'Haarausfall bei Frauen und Männern', en: 'Hair loss in women and men' },
    kurz: { de: 'Haarsprechstunde', en: 'Hair consultation' },
    bild: {
      src: '/images/praevention/haar-1600.webp',
      width: 1600,
      height: 2000,
      alt: { de: 'Langes, glattes Haar von hinten über einer weißen Bluse', en: 'Long, straight hair seen from behind over a white blouse' },
      position: '50% 30%',
    },
    fakten: [
      {
        label: { de: 'Für wen', en: 'Who it is for' },
        value: {
          de: 'Frauen und Männer, deren Haar dünner wird oder bei denen seit Wochen mehr Haare ausfallen',
          en: 'Women and men whose hair is getting thinner or who have been losing more hair for weeks',
        },
      },
      {
        label: { de: 'Ihre Termine', en: 'Your appointments' },
        value: {
          de: 'Haarsprechstunde mit Untersuchung, etwa 30 Minuten, Termine ab dem 12.12.2026. Rund eine Woche später Befund und Behandlungsplan, etwa 15 Minuten.',
          en: 'Hair consultation with examination, about 30 minutes, appointments from 12 December 2026. About a week later results and treatment plan, about 15 minutes.',
        },
      },
      {
        label: { de: 'Das nehmen Sie mit', en: 'What you take home' },
        value: {
          de: 'Ihren schriftlichen Befund mit Behandlungsplan und Fotos für den späteren Vergleich',
          en: 'Your written report with a treatment plan, and photos for later comparison',
        },
      },
      {
        label: { de: 'Wer Sie betreut', en: 'Who looks after you' },
        value: { de: 'Unser ärztliches Team, in Ruhe und ohne Zeitdruck', en: 'Our medical team, calmly and without time pressure' },
      },
      {
        label: { de: 'Kosten', en: 'Costs' },
        value: {
          de: `${caDe(beideTermine)} für beide Termine, ${zzglLaborDe(laborCa.haare)}. Erstgespräch ohne Untersuchung ${caDe(haarPreis.erstgespraech)}, späterer Verlaufstermin mit Auflichtmikroskop und Fotovergleich ${caDe(haarPreis.verlauf)}. Abrechnung nach GOÄ.`,
          en: `${caEn(beideTermine)} for both appointments, ${zzglLaborEn(laborCa.haare)}. First consultation without examination ${caEn(haarPreis.erstgespraech)}, a later follow-up with microscopy and photo comparison ${caEn(haarPreis.verlauf)}. Billed under the GOÄ.`,
        },
      },
    ],
    ablaufTitel: { de: 'So läuft die Haarsprechstunde ab', en: 'How the hair consultation works' },
    weiter: [
      {
        titel: { de: 'Haarausfall verstehen', en: 'Understanding hair loss' },
        links: [
          { label: { de: 'Haarausfall: Was tun?', en: 'Hair loss: what to do?' }, path: '/ratgeber/haarausfall-was-tun' },
          { label: { de: 'Ursachen von Haarausfall', en: 'Causes of hair loss' }, path: '/ratgeber/haarausfall-ursachen' },
          { label: { de: 'Haarausfall bei Frauen', en: 'Hair loss in women' }, path: '/ratgeber/haarausfall-frauen' },
          { label: { de: 'Haarausfall: zu welchem Arzt?', en: 'Hair loss: which doctor?' }, path: '/ratgeber/haarausfall-welcher-arzt' },
        ],
      },
      {
        titel: { de: 'Blutwerte und Behandlung', en: 'Blood values and treatment' },
        links: [
          { label: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' }, path: '/praevention/haare/prp' },
          { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
          { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
        ],
      },
    ],
    abschluss: {
      title: { de: 'Haarausfall in Ruhe abklären', en: 'Have your hair loss assessed properly' },
      lead: {
        de: 'Buchen Sie online das Erstgespräch oder gleich die Haarsprechstunde mit Untersuchung. Wenn Sie unsicher sind, welcher Termin passt, rufen Sie uns an.',
        en: 'Book the first consultation online, or the hair consultation with examination straight away. If you are unsure which appointment fits, give us a call.',
      },
    },
  },
  steps: [
    {
      title: { de: 'Vor dem Termin', en: 'Before the appointment' },
      text: {
        de: 'Sie füllen einen kurzen Fragebogen aus. Bringen Sie eine Liste Ihrer Medikamente mit und, wenn vorhanden, ältere Blutwerte und eigene Fotos von früher. Bitte waschen Sie die Haare am Vortag und nicht mehr am Termintag, und verzichten Sie auf Haarspray oder Gel.',
        en: 'You fill in a short questionnaire. Bring a list of your medication and, if available, earlier blood results and your own photos from the past. Please wash your hair the day before and not on the day of the appointment, and avoid hairspray or gel.',
      },
    },
    {
      title: { de: 'Das Gespräch', en: 'The conversation' },
      text: {
        de: 'Etwa 30 Minuten in der Praxis. Wir sprechen über Ihren Verlauf, über Haarausfall in der Familie, über Medikamente, Ernährung, Stress und Infekte der letzten Monate. Bei Frauen sprechen wir auch über Zyklus, Schwangerschaften und Wechseljahre.',
        en: 'About 30 minutes at the practice. We talk about how things have developed, hair loss in your family, medication, diet, stress and infections in recent months. With women we also talk about the menstrual cycle, pregnancies and menopause.',
      },
    },
    {
      title: { de: 'Untersuchung, Fotos und Blutabnahme', en: 'Examination, photos and blood sample' },
      text: {
        de: 'Wir untersuchen Kopfhaut, Haare und Nägel. Mit einem leichten Zug an den Haaren prüfen wir, wie fest sie sitzen, und mit dem Auflichtmikroskop sehen wir uns Kopfhaut und Haare vergrößert an. Wir machen Fotos von Scheitel, Stirn und Schläfen, immer mit gleichem Licht, damit sich der Verlauf später vergleichen lässt. Dann nehmen wir Blut ab.',
        en: 'We examine your scalp, hair and nails. With a gentle pull on the hair we check how firmly it is anchored, and with a dermatoscope we look at scalp and hair under magnification. We take photos of the parting, forehead and temples, always in the same light, so that changes can be compared later. Then we take a blood sample.',
      },
    },
    {
      title: { de: 'Befund und Behandlungsplan', en: 'Results and treatment plan' },
      text: {
        de: 'Etwa eine Woche später, rund 15 Minuten. Wir besprechen die Blutwerte und das Ergebnis der Untersuchung. Sie erhalten Ihren schriftlichen Befund mit Behandlungsplan: was die wahrscheinliche Ursache ist, was Sie tun können und wann wir den Verlauf vergleichen.',
        en: 'About a week later, around 15 minutes. We discuss the blood results and the findings of the examination. You receive your written report with a treatment plan: the likely cause, what you can do and when we compare progress.',
      },
    },
  ],
  costs: {
    de: [
      `Wir sind eine Privatpraxis und rechnen nach der Gebührenordnung für Ärzte (GOÄ) zum Regelsatz ab. Die Haarsprechstunde mit Untersuchung, Mikroskopie und Blutabnahme und der Termin für Befund und schriftlichen Behandlungsplan kosten zusammen ${caDe(beideTermine)}. Das Erstgespräch Haarausfall, nur das Gespräch, kostet ${caDe(haarPreis.erstgespraech)}, ein späterer Verlaufstermin mit Auflichtmikroskop und Fotovergleich ${caDe(haarPreis.verlauf)}. Die Beträge sind Richtwerte.`,
      'Dazu kommen die Laborkosten für Ferritin, kleines Blutbild und TSH. Bei Frauen mit unregelmäßigem Zyklus oder unreiner Haut können weitere Hormonwerte sinnvoll sein; was das kostet, sagen wir Ihnen vorher.',
      `PRP rechnen wir getrennt ab: ${caDe(prpPreis.sitzung)} je Sitzung, die Röhrchen eingeschlossen, nach GOÄ mit schriftlicher Honorarvereinbarung, die Sie vor der Behandlung erhalten.`,
      kostenVorab.de,
      'Private Krankenversicherungen und Beihilfe erstatten je nach Tarif. Gesetzlich Versicherte zahlen bei uns selbst.',
    ],
    en: [
      `We are a private practice and bill under the German fee schedule for doctors (GOÄ) at the standard rate. The hair consultation with examination, microscopy and blood sample and the appointment for results and written treatment plan together cost ${caEn(beideTermine)}. The first consultation on hair loss, conversation only, costs ${caEn(haarPreis.erstgespraech)}, a later follow-up with microscopy and photo comparison ${caEn(haarPreis.verlauf)}. The amounts are guide values.`,
      'Lab costs for ferritin, basic blood count and TSH come on top. For women with an irregular cycle or blemished skin, further hormone values can be useful; we tell you the cost beforehand.',
      `PRP is billed separately: ${caEn(prpPreis.sitzung)} per session, tubes included, under the GOÄ with a written fee agreement, which you receive before the treatment.`,
      kostenVorab.en,
      'Private health insurers and Beihilfe reimburse depending on the tariff. People with statutory insurance pay themselves.',
    ],
  },
  page: {
    meta: {
      title: { de: 'Haarsprechstunde in Langenfeld: Haarausfall ärztlich abklären', en: 'Hair consultation in Langenfeld: hair loss assessed by a doctor' },
      description: {
        de: 'Haarausfall ärztlich abklären in Langenfeld bei Düsseldorf: Untersuchung der Kopfhaut mit Auflichtmikroskop, Blutwerte und schriftlicher Behandlungsplan.',
        en: 'Hair loss assessed by a doctor in Langenfeld near Düsseldorf: conversation, scalp examination with dermatoscope, blood tests and a written treatment plan.',
      },
      eyebrow: { de: 'Prävention', en: 'Prevention' },
      lead: {
        de: 'Ihr Haar wird dünner, oder es fallen seit einigen Wochen deutlich mehr Haare aus? Meist lässt sich eine Ursache finden. In der Haarsprechstunde untersuchen wir Kopfhaut und Haare, bestimmen die wichtigen Blutwerte und geben Ihnen einen schriftlichen Behandlungsplan mit.',
        en: 'Is your hair getting thinner, or has noticeably more hair been falling out for some weeks? In most cases a cause can be found. In the hair consultation we examine scalp and hair, measure the relevant blood values and give you a written treatment plan to take home.',
      },
    },
    sections: [
      {
        id: 'ursachen',
        heading: { de: 'Haarausfall hat meist eine erkennbare Ursache', en: 'Hair loss usually has an identifiable cause' },
        body: {
          de: [
            'Jeder Mensch verliert täglich Haare, meist 50 bis 100. Fallen über Wochen deutlich mehr aus, wird der Scheitel breiter oder weicht die Stirn zurück, lohnt sich eine ärztliche Abklärung. Denn welche Behandlung sinnvoll ist, hängt von der Ursache ab. Diese drei Formen sehen wir am häufigsten:',
          ],
          en: [
            'Everyone loses hair every day, usually 50 to 100 hairs. If noticeably more fall out over weeks, the parting widens or the hairline recedes, it is worth having it assessed by a doctor, because the right treatment depends on the cause. These are the three forms we see most often:',
          ],
        },
        punkte: [
          {
            titel: { de: 'Erblich bedingter Haarausfall', en: 'Hereditary hair loss' },
            text: {
              de: 'Die häufigste Form, bei Frauen wie bei Männern. Das Haar wird über Jahre dünner, bei Männern meist an Stirn und Oberkopf, bei Frauen am Scheitel. Je früher die Form feststeht, desto mehr Möglichkeiten gibt es.',
              en: 'The most common form, in women as in men. The hair becomes thinner over years, in men mostly at the hairline and crown, in women along the parting. The earlier the type is identified, the more options there are.',
            },
          },
          {
            titel: { de: 'Vermehrter Haarausfall über Wochen', en: 'Increased shedding over weeks' },
            text: {
              de: 'Zwei bis drei Monate nach einem Infekt, einer Geburt, einer strengen Diät oder einer belastenden Zeit fallen oft deutlich mehr Haare aus, gleichmäßig am ganzen Kopf. Auch ein leerer Eisenspeicher, die Schilddrüse oder ein Medikament können dahinterstecken.',
              en: 'Two to three months after an infection, a birth, a strict diet or a stressful period, noticeably more hair often falls out, evenly across the whole head. Empty iron stores, the thyroid or a medication can also be behind it.',
            },
          },
          {
            titel: { de: 'Veränderungen in den Wechseljahren', en: 'Changes during menopause' },
            text: {
              de: 'Mit der Hormonumstellung verändert sich das Haar bei vielen Frauen. Wir klären, ob zusätzlich etwas anderes mitspielt, zum Beispiel Eisen oder die Schilddrüse.',
              en: 'With the hormonal transition, hair changes for many women. We find out whether something else is also involved, for example iron or the thyroid.',
            },
          },
        ],
        links: [{ label: { de: 'Alle Ursachen im Überblick', en: 'All causes at a glance' }, path: '/ratgeber/haarausfall-ursachen' }],
      },
      {
        id: 'untersuchung',
        heading: { de: 'Was wir in der Haarsprechstunde untersuchen', en: 'What we examine in the hair consultation' },
        body: {
          de: [
            'Die Haarsprechstunde ist eine ärztliche Untersuchung, für die wir uns etwa 30 Minuten Zeit nehmen. Am Ende wissen Sie, welche Form von Haarausfall bei Ihnen vorliegt und was als Nächstes sinnvoll ist.',
          ],
          en: [
            'The hair consultation is a medical examination for which we take about 30 minutes. At the end you know which type of hair loss you have and what makes sense next.',
          ],
        },
        punkte: [
          {
            titel: { de: 'Gespräch', en: 'Conversation' },
            text: {
              de: 'Seit wann, wo und wie schnell? Wir fragen nach Haarausfall in der Familie, nach Medikamenten, Ernährung, Infekten und belastenden Zeiten der letzten Monate.',
              en: 'Since when, where and how fast? We ask about hair loss in your family, medication, diet, infections and stressful periods in recent months.',
            },
          },
          {
            titel: { de: 'Kopfhaut und Haare unter dem Auflichtmikroskop', en: 'Scalp and hair under the dermatoscope' },
            text: {
              de: 'Wir untersuchen Kopfhaut, Haare und Nägel und sehen uns die Kopfhaut vergrößert an. So erkennen wir, ob die Haare dünner werden, wie dicht sie stehen und ob die Kopfhaut gesund ist. Wir zeigen Ihnen, was wir sehen.',
              en: 'We examine scalp, hair and nails and look at the scalp under magnification. This shows whether the hairs are getting thinner, how densely they grow and whether the scalp is healthy. We show you what we see.',
            },
          },
          {
            titel: { de: 'Fotos für den Verlauf', en: 'Photos to track progress' },
            text: {
              de: 'Scheitel, Stirn und Schläfen fotografieren wir immer mit gleichem Licht. So lässt sich nach einigen Monaten sachlich vergleichen, was sich verändert hat.',
              en: 'We photograph the parting, forehead and temples always in the same light. After a few months this allows an objective comparison of what has changed.',
            },
          },
        ],
      },
      {
        id: 'blutwerte',
        heading: { de: 'Diese Blutwerte bestimmen wir bei Haarausfall', en: 'The blood values we measure for hair loss' },
        body: {
          de: ['Die Blutabnahme gehört zur Haarsprechstunde. Drei Werte helfen, häufige und gut behandelbare Ursachen zu erkennen:'],
          en: ['The blood sample is part of the hair consultation. Three values help to identify common causes that can be treated well:'],
        },
        punkte: [
          {
            titel: { de: 'Ferritin, der Eisenspeicher', en: 'Ferritin, the iron store' },
            text: {
              de: 'Ein leerer Speicher kann zu vermehrtem Haarausfall beitragen, zum Beispiel nach einer Schwangerschaft, bei starker Regelblutung oder wenn Sie wenig Fleisch essen.',
              en: 'Empty stores can contribute to increased hair loss, for example after a pregnancy, with heavy periods or if you eat little meat.',
            },
            link: { label: { de: 'Mehr zu Ferritin', en: 'More about ferritin' }, path: '/ratgeber/ferritin-eisenmangel' },
          },
          {
            titel: { de: 'Kleines Blutbild', en: 'Basic blood count' },
            text: {
              de: 'Es zählt rote und weiße Blutkörperchen und Blutplättchen und zeigt eine Blutarmut. Die Zahl der Blutplättchen ist außerdem wichtig, falls später PRP in Frage kommt.',
              en: 'It counts red and white blood cells and platelets and shows anaemia. The platelet count also matters in case PRP comes into question later.',
            },
          },
          {
            titel: { de: 'TSH, der Schilddrüsenwert', en: 'TSH, the thyroid value' },
            text: {
              de: 'Eine Über- oder Unterfunktion der Schilddrüse kann Haarausfall auslösen und lässt sich gut behandeln.',
              en: 'An overactive or underactive thyroid can trigger hair loss and can be treated well.',
            },
            link: { label: { de: 'Mehr zum TSH-Wert', en: 'More about TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
          },
        ],
        callout: {
          variant: 'info',
          title: { de: 'Vor der Blutabnahme', en: 'Before the blood test' },
          text: {
            de: 'Nüchtern müssen Sie für diese Werte nicht sein. Bitte nehmen Sie nur in den drei Tagen davor kein Biotin ein, es verfälscht manche Laborwerte.',
            en: 'You do not need to fast for these values. Just please do not take biotin in the three days before, as it distorts some lab values.',
          },
        },
      },
      {
        id: 'behandlungsplan',
        heading: { de: 'Ihr Befund und Ihr Behandlungsplan', en: 'Your results and your treatment plan' },
        body: {
          de: [
            'Etwa eine Woche nach der Untersuchung besprechen wir alles mit Ihnen. Sie erhalten einen schriftlichen Befund: welche Form von Haarausfall vorliegt, was die Blutwerte zeigen und was wir Ihnen empfehlen.',
            'Was in Ihren Plan gehört, hängt von der Ursache ab. Das kann Eisen bei einem Mangel sein, ein Mittel zum Auftragen auf die Kopfhaut oder eine andere ärztliche Behandlung, die zu Ihrer Form von Haarausfall passt. Wenn es passt, sprechen wir auch über PRP. Wir sagen Ihnen offen, was eine Behandlung leisten kann, wie lange es bis zu einem Ergebnis dauert und welche Nebenwirkungen möglich sind.',
            'Wir empfehlen Kontrollen nach drei und nach sechs Monaten. Dann sehen wir uns die Kopfhaut wieder mit dem Auflichtmikroskop an und vergleichen sie mit den Fotos vom ersten Termin.',
          ],
          en: [
            'About a week after the examination we go through everything with you. You receive a written report: which type of hair loss you have, what the blood values show and what we recommend.',
            'What goes into your plan depends on the cause. It may be iron if you are deficient, a product to apply to the scalp or another medical treatment that suits your type of hair loss. If appropriate, we also talk about PRP. We tell you openly what a treatment can achieve, how long it takes to see a result and which side effects are possible.',
            'We recommend follow-ups after three and after six months. We then look at the scalp again under the microscope and compare it with the photos from the first appointment.',
          ],
        },
      },
      {
        id: 'erstgespraech',
        heading: { de: 'Erst einmal nur sprechen: das Erstgespräch Haarausfall', en: 'Just talk first: the first consultation on hair loss' },
        body: {
          de: [
            `Sie möchten zuerst wissen, was bei Haarausfall möglich ist? Dafür gibt es das Erstgespräch: 15 Minuten nur für Ihre Fragen, für ${caDe(haarPreis.erstgespraech)}. Wir besprechen, welche Ursachen bei Ihnen in Frage kommen, was sich untersuchen lässt und welche Behandlungen es gibt.`,
            `Wenn Sie danach mehr möchten, folgt die Haarsprechstunde mit Untersuchung, Mikroskopie und Blutwerten: ${caDe(beideTermine)} für beide Termine, ${zzglLaborDe(laborCa.haare)}. Sie können sie auch gleich buchen.`,
          ],
          en: [
            `Would you first like to know what is possible for hair loss? That is what the first consultation is for: 15 minutes just for your questions, for ${caEn(haarPreis.erstgespraech)}. We discuss which causes may apply to you, what can be examined and which treatments exist.`,
            `If you would like more afterwards, the hair consultation with examination, microscopy and blood tests follows: ${caEn(beideTermine)} for both appointments, ${zzglLaborEn(laborCa.haare)}. You can also book it straight away.`,
          ],
        },
      },
      {
        id: 'prp',
        heading: { de: 'PRP: Behandlung mit Plasma aus dem eigenen Blut', en: 'PRP: treatment with plasma from your own blood' },
        body: {
          de: [
            'PRP ist eine Behandlung mit Plasma aus Ihrem eigenen Blut, das wir in der Praxis aufbereiten. Sie können einen PRP-Termin direkt buchen oder zuerst in der Haarsprechstunde die Ursache klären. Vor der ersten Behandlung klären wir Sie auf und prüfen, ob PRP zu Ihrem Haarausfall passt.',
          ],
          en: [
            'PRP is a treatment with plasma from your own blood, which we prepare at the practice. You can book a PRP appointment directly or first clarify the cause in the hair consultation. Before the first treatment we explain everything and check whether PRP suits your hair loss.',
          ],
        },
        links: [{ label: { de: 'PRP bei Haarausfall: Ablauf, Studienlage, Kosten', en: 'PRP for hair loss: procedure, evidence, costs' }, path: '/praevention/haare/prp' }],
      },
      {
        id: 'hautarzt',
        heading: { de: 'Wenn wir etwas anderes finden', en: 'If we find something else' },
        body: {
          de: [
            'Manche Formen von Haarausfall gehören in eine Hautarztpraxis: runde, kahle Stellen, eine gerötete, entzündete oder stark schuppende Kopfhaut, Narben an kahlen Stellen, abbrechende Haare oder der Verlust von Augenbrauen und Wimpern. Fällt uns so etwas bei der Untersuchung auf, bekommen Sie von uns einen kurzen Bericht für die Weiterbehandlung, damit dort niemand von vorn anfangen muss.',
          ],
          en: [
            'Some forms of hair loss belong in a dermatology practice: round bald patches, a red, inflamed or very scaly scalp, scars in bald areas, hairs that break off, or loss of eyebrows and eyelashes. If we notice anything like this during the examination, you receive a short report from us for further treatment, so that nobody there has to start from scratch.',
          ],
        },
      },
    ],
    sourceIds: ['goae'],
    lastReviewed: new Date('2026-11-20'),
    related: [
      { label: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' }, path: '/praevention/haare/prp' },
      { label: { de: 'Haarausfall: Was tun? Alle Möglichkeiten', en: 'Hair loss: what to do? All options' }, path: '/ratgeber/haarausfall-was-tun' },
      { label: { de: 'Haarausfall: Ursachen', en: 'Hair loss: causes' }, path: '/ratgeber/haarausfall-ursachen' },
      { label: { de: 'Haarausfall: zu welchem Arzt?', en: 'Hair loss: which doctor?' }, path: '/ratgeber/haarausfall-welcher-arzt' },
      { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
      { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
    ],
    faq: [
      {
        q: { de: 'Zu welchem Arzt gehe ich bei Haarausfall?', en: 'Which doctor should I see for hair loss?' },
        a: {
          de: 'Zu einer Ärztin oder einem Arzt, der Kopfhaut und Haare untersucht und die passenden Blutwerte bestimmt. In unserer Haarsprechstunde in Langenfeld tun wir beides und geben Ihnen einen schriftlichen Behandlungsplan mit. Eine Überweisung brauchen Sie nicht.',
          en: 'A doctor who examines scalp and hair and measures the relevant blood values. In our hair consultation in Langenfeld we do both and give you a written treatment plan. You do not need a referral.',
        },
      },
      {
        q: { de: 'Was kostet die Haarsprechstunde?', en: 'What does the hair consultation cost?' },
        a: {
          de: `Haarsprechstunde mit Untersuchung und der Termin für Befund und Behandlungsplan kosten zusammen ${caDe(beideTermine)}, ${zzglLaborDe(laborCa.haare)}. Das Erstgespräch ohne Untersuchung kostet ${caDe(haarPreis.erstgespraech)}. Wir rechnen nach GOÄ ab und nennen Ihnen die Kosten vorher schriftlich.`,
          en: `The hair consultation with examination and the appointment for results and treatment plan together cost ${caEn(beideTermine)}, ${zzglLaborEn(laborCa.haare)}. The first consultation without examination costs ${caEn(haarPreis.erstgespraech)}. We bill under the GOÄ and tell you the costs in writing beforehand.`,
        },
      },
      {
        q: { de: 'Zahlt meine Krankenversicherung?', en: 'Does my health insurance pay?' },
        a: {
          de: 'Sie erhalten eine Rechnung nach GOÄ. Ob Ihre private Krankenversicherung oder die Beihilfe etwas erstattet, hängt von Ihrem Vertrag ab. Als gesetzlich Versicherte oder Versicherter zahlen Sie die Leistung selbst.',
          en: 'You receive an invoice under the GOÄ. Whether your private health insurance or Beihilfe reimburses anything depends on your contract. With statutory insurance you pay for the service yourself.',
        },
      },
      {
        q: { de: 'Muss ich zur Blutabnahme nüchtern kommen?', en: 'Do I need to fast for the blood test?' },
        a: {
          de: 'Für Ferritin, kleines Blutbild und TSH nicht. Bitte nehmen Sie nur in den drei Tagen davor kein Biotin ein.',
          en: 'Not for ferritin, basic blood count and TSH. Just please do not take biotin in the three days before.',
        },
      },
      {
        q: { de: 'Was soll ich zum Termin mitbringen?', en: 'What should I bring to the appointment?' },
        a: {
          de: 'Eine Liste Ihrer Medikamente und, wenn vorhanden, ältere Blutwerte. Hilfreich sind auch eigene Fotos von früher. Bitte waschen Sie die Haare am Vortag und nicht mehr am Termintag, und verzichten Sie auf Haarspray oder Gel.',
          en: 'A list of your medication and, if available, earlier blood results. Your own photos from the past are also helpful. Please wash your hair the day before and not on the day of the appointment, and avoid hairspray or gel.',
        },
      },
      {
        q: { de: 'Welche Behandlung kommt in Frage?', en: 'Which treatment is an option?' },
        a: {
          de: 'Das hängt von der Form Ihres Haarausfalls und von Ihren Blutwerten ab. Wir besprechen mit Ihnen, was eine Behandlung leisten kann, wie lange sie dauert und welche Nebenwirkungen sie haben kann. Die Empfehlung steht in Ihrem schriftlichen Behandlungsplan.',
          en: 'That depends on your type of hair loss and your blood values. We discuss with you what a treatment can achieve, how long it takes and which side effects it can have. The recommendation is set out in your written treatment plan.',
        },
      },
      {
        q: { de: 'Kann ich PRP direkt buchen?', en: 'Can I book PRP directly?' },
        a: {
          de: 'Ja, auch ohne Haarsprechstunde davor. Vor der ersten Behandlung klären wir Sie auf und prüfen, ob PRP zu Ihnen passt.',
          en: 'Yes, even without a hair consultation beforehand. Before the first treatment we explain everything and check whether PRP suits you.',
        },
      },
      {
        q: { de: 'Kann ich auch aus Düsseldorf, Monheim oder Hilden in die Haarsprechstunde kommen?', en: 'Can I come to the hair consultation from Düsseldorf, Monheim or Hilden?' },
        a: {
          de: 'Ja. Unsere Praxis liegt in Langenfeld-Richrath zwischen Düsseldorf und Köln, nah an der A59 und der A3, und ist mit der S6 gut erreichbar.',
          en: 'Yes. Our practice is in Langenfeld-Richrath between Düsseldorf and Cologne, close to the A59 and A3 motorways, and easy to reach with the S6.',
        },
      },
    ],
  },
};

/**
 * Unterseite /praevention/haare/prp (DE/EN), Texte aus haare-seitentexte.md,
 * Stand 20.11.2026, 19:30. PRP ist direkt buchbar (Terminart pv-prp-erst).
 * Seit 21.11.2026 ohne Haarsprechstunde davor (Nicki: „prp haare als termin
 * ohne sprechstunde soll buchbar sein direkt“); Aufklärung, Prüfung auf
 * Gegenanzeigen und die schriftliche Honorarvereinbarung bleiben vor der ersten
 * Behandlung im selben Termin. Welche Termine online frei sind,
 * steuert die Praxissoftware (PRP_AB: erste Termine ab 04.12.2026); die Seite
 * nennt deshalb kein Datum. Preis ca. 260 € je Sitzung (Nicki 20.11. abends,
 * prpPreis in preise.ts). Bewusst ohne „Tabletten auf Rezept“
 * (§ 10 HWG): „Mittel zum Auftragen“ und „andere ärztliche Behandlungen“.
 */
const prpKostenDe = [
  `${caDe(prpPreis.sitzung)} je Sitzung, die PRP-Röhrchen eingeschlossen.`,
  `Für drei Sitzungen rechnen Sie mit ${caDe(prpPreis.dreiSitzungenRund)}.`,
  'Abrechnung nach GOÄ mit schriftlicher Honorarvereinbarung, die Sie vor der Behandlung erhalten.',
  'Es gibt keine Pakete. Sie zahlen jede Sitzung einzeln und können nach jeder Sitzung entscheiden, ob Sie weitermachen.',
  'Passt PRP nicht zu Ihrem Haarausfall, behandeln wir nicht. Dann zahlen Sie keine PRP-Sitzung.',
  'Rechnen Sie damit, dass Sie PRP selbst zahlen.',
];
const prpKostenEn = [
  `${caEn(prpPreis.sitzung)} per session, including the PRP tubes.`,
  `For three sessions, expect ${caEn(prpPreis.dreiSitzungenRund)}.`,
  'Billed under the GOÄ with a written fee agreement, which you receive before the treatment.',
  'There are no packages. You pay for each session individually and can decide after each session whether to continue.',
  'If PRP does not suit your hair loss, we do not treat. You then do not pay for a PRP session.',
  'Expect to pay for PRP yourself.',
];

export const haarePrp: ClinicalPage = {
  meta: {
    title: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' },
    description: {
      de: 'PRP aus Eigenblut bei Haarausfall in Langenfeld bei Düsseldorf: Ablauf, Studienlage und Kosten. Am ersten Termin prüfen wir ärztlich, ob PRP zu Ihnen passt.',
      en: 'PRP from your own blood for hair loss in Langenfeld near Düsseldorf: procedure, evidence and costs. At the first appointment a doctor checks whether PRP suits you.',
    },
    eyebrow: { de: 'Prävention', en: 'Prevention' },
    lead: {
      de: 'PRP heißt plättchenreiches Plasma. Wir nehmen Ihnen etwas Blut ab. Eine Zentrifuge trennt daraus den Teil mit vielen Blutplättchen ab. Diesen Teil spritzen wir mit einer sehr feinen Nadel in die Kopfhaut. Die Idee: Wachstumsstoffe aus den Blutplättchen sollen die Haarwurzeln anregen. PRP ergänzt andere Behandlungen. Vor der ersten Behandlung prüfen wir, ob PRP zu Ihrem Haarausfall passt. Sie können den Termin direkt buchen, auch ohne Haarsprechstunde davor.',
      en: 'PRP stands for platelet-rich plasma. We take a little of your blood. A centrifuge separates out the part with many platelets. We inject this part into the scalp with a very fine needle. The idea: growth factors from the platelets are meant to stimulate the hair roots. PRP complements other treatments. Before the first treatment we check whether PRP suits your hair loss. You can book the appointment directly, even without a hair consultation beforehand.',
    },
  },
  sections: [
    {
      id: 'studien',
      heading: { de: 'Was Studien zeigen', en: 'What studies show' },
      body: { de: [], en: [] },
      list: {
        de: [
          'In Studien hatten Menschen mit erblich bedingtem Haarausfall nach PRP im Mittel etwas mehr Haare als nach einer Scheinbehandlung.',
          'Die Studien sind klein und sehr unterschiedlich aufgebaut, ihre Aussagekraft ist deshalb begrenzt. Eine sorgfältig verblindete Studie fand keinen klaren Unterschied.',
          'Die europäische Leitlinie zum erblich bedingten Haarausfall spricht sich weder für noch gegen PRP aus.',
          'Für Frauen gibt es zu wenige gute Studien für eine klare Aussage.',
          'Die Wirkung ist nach etwa drei Monaten am größten und lässt danach wieder nach, wenn man nicht auffrischt.',
          'Besser untersucht sind Mittel zum Auftragen auf die Kopfhaut und andere ärztliche Behandlungen, die wir Ihnen in der Sprechstunde erklären. PRP kann diese ergänzen, ersetzt sie aber nicht.',
        ],
        en: [
          'In studies, people with inherited hair loss had on average slightly more hair after PRP than after a sham treatment.',
          'The studies are small and designed very differently, so their evidential value is limited. One carefully blinded study found no clear difference.',
          'The European guideline on inherited hair loss makes no recommendation for or against PRP.',
          'For women there are too few good studies for a clear statement.',
          'The effect is greatest after about three months and then wears off again unless it is refreshed.',
          'Better studied are products to apply to the scalp and other medical treatments, which we explain to you in the consultation. PRP can complement them but does not replace them.',
        ],
      },
    },
    {
      id: 'grenzen',
      heading: { de: 'Was Sie von PRP erwarten können', en: 'What you can expect from PRP' },
      body: {
        de: [
          'PRP richtet sich an Haar, das dünner geworden, aber noch vorhanden ist. Auf Stellen, die schon lange kahl sind, lässt es keine neuen Haare wachsen, und es ersetzt keine Haartransplantation. Ob PRP bei Ihnen etwas bringt, kann vorher niemand sicher sagen. Deshalb vergleichen wir nach etwa drei Monaten die Fotos mit Ihnen, und Sie entscheiden nach jeder Sitzung neu.',
        ],
        en: [
          'PRP is aimed at hair that has become thinner but is still there. It does not make new hair grow on areas that have been bald for a long time, and it does not replace a hair transplant. Nobody can say for certain beforehand whether PRP will help you. That is why we compare the photos with you after about three months, and you decide anew after each session.',
        ],
      },
    },
    {
      id: 'fuer-wen',
      heading: { de: 'Für wen PRP in Frage kommt', en: 'Who PRP may be suitable for' },
      body: {
        de: [
          'Für Frauen und Männer ab 18 Jahren mit erblich bedingtem Haarausfall, bei denen das Haar dünner geworden, aber noch nicht ganz verloren ist. Ob das bei Ihnen so ist, klären wir am ersten Termin.',
        ],
        en: [
          'For women and men aged 18 and over with inherited hair loss whose hair has become thinner but is not completely lost. Whether this applies to you, we clarify at the first appointment.',
        ],
      },
    },
    {
      id: 'nicht-passend',
      heading: { de: 'Was wir vor der Behandlung prüfen', en: 'What we check before treatment' },
      body: {
        de: ['Am ersten Termin fragen wir nach Vorerkrankungen und Medikamenten und sehen uns Kopfhaut und Haare an. Nicht geeignet ist PRP zum Beispiel bei:'],
        en: ['At the first appointment we ask about previous illnesses and medication and look at your scalp and hair. PRP is not suitable, for example, with:'],
      },
      list: {
        de: [
          'zu wenigen Blutplättchen oder einer Störung ihrer Funktion,',
          'blutverdünnenden Medikamenten (bitte vorher mit uns besprechen),',
          'einer Entzündung oder Infektion der Kopfhaut,',
          'einer aktiven Krebserkrankung,',
          'Schwangerschaft und Stillzeit,',
          'vernarbendem oder kreisrundem Haarausfall.',
        ],
        en: [
          'too few platelets or a disorder of their function,',
          'blood-thinning medication (please discuss this with us beforehand),',
          'inflammation or infection of the scalp,',
          'active cancer,',
          'pregnancy and breastfeeding,',
          'scarring hair loss or patchy hair loss (alopecia areata).',
        ],
      },
    },
    {
      id: 'erster-termin',
      heading: { de: 'So läuft der erste Termin ab (ca. 60 Minuten)', en: 'How the first appointment works (approx. 60 minutes)' },
      body: {
        de: ['Die zweite und dritte Sitzung dauern je ca. 45 Minuten. Die Termine vereinbaren wir am ersten Termin mit Ihnen.'],
        en: ['The second and third sessions take approx. 45 minutes each. We arrange these dates with you at the first appointment.'],
      },
      list: {
        de: [
          'Kurzes Gespräch: Wir fragen nach Gegenanzeigen und sehen uns Kopfhaut und Haare an. Dazu Fotos für den späteren Vergleich.',
          'Wir sagen Ihnen, ob PRP passt. Wenn ja, klären wir Sie über Ablauf, Nutzen und Risiken auf. Sie bekommen die Kosten schriftlich.',
          'Wir nehmen etwas Blut aus der Armvene ab, wie bei einer Blutabnahme.',
          'Die Zentrifuge trennt das Plasma ab. Das dauert etwa zehn Minuten.',
          'Die Ärztin oder der Arzt spritzt das Plasma mit einer sehr feinen Nadel an vielen kleinen Stellen in die Kopfhaut.',
          'Danach können Sie direkt nach Hause oder zur Arbeit. Was Sie am selben Tag meiden sollten, steht auf einem Merkblatt, das Sie mitbekommen.',
        ],
        en: [
          'Short conversation: we ask about contraindications and look at your scalp and hair, with photos for later comparison.',
          'We tell you whether PRP suits you. If so, we explain the procedure, benefits and risks. You receive the costs in writing.',
          'We take a little blood from a vein in your arm, as for a blood test.',
          'The centrifuge separates the plasma. This takes about ten minutes.',
          'The doctor injects the plasma into the scalp with a very fine needle at many small points.',
          'Afterwards you can go straight home or to work. What to avoid on the same day is on an information sheet you take with you.',
        ],
      },
    },
    {
      id: 'vorbereitung',
      heading: { de: 'Vorbereitung', en: 'Preparation' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Bitte nehmen Sie in den zwei Tagen vorher keine Schmerzmittel wie ASS oder Ibuprofen ein, außer sie sind Ihnen ärztlich verordnet. Blutverdünner setzen Sie bitte nie selbst ab.',
          'Essen und trinken Sie vorher normal.',
          'Waschen Sie die Haare am Vortag und nicht mehr am Termintag.',
        ],
        en: [
          'Please do not take painkillers such as aspirin or ibuprofen in the two days before, unless a doctor has prescribed them for you. Never stop blood thinners on your own.',
          'Eat and drink normally beforehand.',
          'Wash your hair the day before and not on the day of the appointment.',
        ],
      },
    },
    {
      id: 'wie-oft',
      heading: { de: 'Wie oft', en: 'How often' },
      body: {
        de: [
          'Üblich sind drei Sitzungen im Abstand von etwa vier Wochen. Wer weitermachen möchte, frischt danach alle drei bis sechs Monate auf. Nach etwa drei Monaten vergleichen wir die Fotos. Dann entscheiden wir gemeinsam, ob sich die Behandlung für Sie lohnt.',
        ],
        en: [
          'Three sessions about four weeks apart are usual. If you want to continue, you then refresh every three to six months. After about three months we compare the photos. Then we decide together whether the treatment is worthwhile for you.',
        ],
      },
    },
    {
      id: 'nebenwirkungen',
      heading: { de: 'Nebenwirkungen', en: 'Side effects' },
      body: {
        de: [
          'Häufig sind Schmerzen beim Spritzen, ein Spannungsgefühl und eine leichte Schwellung der Kopfhaut für ein bis zwei Tage. An den Einstichstellen können kleine Blutergüsse entstehen. Selten sind eine Entzündung, kleine Narben, eine schuppende Reaktion der Kopfhaut oder für kurze Zeit mehr Haarausfall.',
        ],
        en: [
          'Common are pain during the injections, a feeling of tightness and slight swelling of the scalp for one to two days. Small bruises can form at the injection sites. Rare are inflammation, small scars, a scaly reaction of the scalp or more hair loss for a short time.',
        ],
      },
    },
    {
      id: 'kosten',
      heading: { de: 'Kosten', en: 'Costs' },
      body: { de: [], en: [] },
      list: { de: prpKostenDe, en: prpKostenEn },
    },
    {
      id: 'termin',
      heading: { de: 'So kommen Sie zu einem PRP-Termin', en: 'How to get a PRP appointment' },
      body: {
        de: ['In der Buchung sehen Sie die nächsten freien PRP-Termine.'],
        en: ['The booking shows you the next free PRP appointments.'],
      },
      list: {
        de: [
          'Sie buchen den PRP-Termin direkt über unsere Website, ohne Haarsprechstunde davor. Oder Sie buchen zuerst die Haarsprechstunde, wenn Sie erst die Ursache klären möchten.',
          'Am ersten Termin klären wir zuerst, ob PRP passt. Wenn ja, behandeln wir direkt.',
          'Die zweite und dritte Sitzung vereinbaren wir mit Ihnen vor Ort.',
        ],
        en: [
          'You book the PRP appointment directly on our website, without a hair consultation beforehand. Or you book the hair consultation first if you would like to clarify the cause first.',
          'At the first appointment we first clarify whether PRP suits you. If so, we treat you straight away.',
          'We arrange the second and third sessions with you at the practice.',
        ],
      },
    },
  ],
  sourceIds: ['goae'],
  lastReviewed: new Date('2026-11-20'),
  related: [
    { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
    { label: { de: 'Haarausfall: Was tun? Alle Möglichkeiten', en: 'Hair loss: what to do? All options' }, path: '/ratgeber/haarausfall-was-tun' },
    { label: { de: 'Haarausfall: Ursachen', en: 'Hair loss: causes' }, path: '/ratgeber/haarausfall-ursachen' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
    { label: { de: 'Kosten & Abrechnung', en: 'Fees & billing' }, path: '/kosten' },
  ],
  faq: [
    {
      q: { de: 'Tut PRP weh?', en: 'Does PRP hurt?' },
      a: {
        de: 'Die vielen kleinen Einstiche sind unangenehm. Die meisten beschreiben ein Pieksen oder Brennen. Wir sprechen vorher mit Ihnen ab, wie wir es Ihnen leichter machen.',
        en: 'The many small injections are unpleasant. Most people describe a pricking or burning feeling. We agree with you beforehand how we can make it easier for you.',
      },
    },
    {
      q: { de: 'Wann sieht man etwas?', en: 'When will I see something?' },
      a: {
        de: 'Wenn PRP bei Ihnen wirkt, frühestens nach etwa drei Monaten. Deshalb machen wir Fotos und vergleichen sie dann mit Ihnen.',
        en: 'If PRP works for you, after about three months at the earliest. That is why we take photos and then compare them with you.',
      },
    },
    {
      q: { de: 'Hält das Ergebnis?', en: 'Does the result last?' },
      a: {
        de: 'Nicht von allein. Ohne Auffrischung lässt die Wirkung nach einigen Monaten wieder nach.',
        en: 'Not on its own. Without refreshing, the effect wears off again after a few months.',
      },
    },
    {
      q: { de: 'Kann ich PRP mit anderen Mitteln verbinden?', en: 'Can I combine PRP with other products?' },
      a: {
        de: 'Ja, das ist oft sinnvoll. Studien deuten an, dass PRP zusätzlich zu einem Mittel zum Auftragen etwas mehr bringt. Belegt ist das aber nur schwach.',
        en: 'Yes, that often makes sense. Studies suggest that PRP in addition to a product applied to the scalp helps a little more. However, the evidence for this is weak.',
      },
    },
    {
      q: { de: 'Ist PRP auch etwas für Frauen?', en: 'Is PRP also an option for women?' },
      a: {
        de: 'Es kann eine Möglichkeit sein. Für Frauen gibt es aber noch weniger gute Studien als für Männer. Das besprechen wir offen mit Ihnen.',
        en: 'It can be an option. However, there are even fewer good studies for women than for men. We discuss this openly with you.',
      },
    },
    {
      q: { de: 'Was passiert, wenn PRP bei mir nicht passt?', en: 'What happens if PRP is not right for me?' },
      a: {
        de: 'Dann behandeln wir nicht, und Sie zahlen keine PRP-Sitzung. Wir sagen Ihnen, was bei Ihrer Form von Haarausfall besser helfen kann; die Ursache klären wir gern in der Haarsprechstunde. Wenn nötig, schicken wir Sie mit einem kurzen Bericht zur Hautärztin oder zum Hautarzt.',
        en: 'Then we do not treat, and you do not pay for a PRP session. We tell you what may help better with your type of hair loss; we are happy to clarify the cause in the hair consultation. If necessary, we refer you to a dermatologist with a short report.',
      },
    },
    {
      q: { de: 'Brauche ich vorher Blutwerte?', en: 'Do I need blood tests beforehand?' },
      a: {
        de: 'Nicht unbedingt. Wenn Sie Blutverdünner nehmen oder eine Störung der Blutgerinnung haben, sagen Sie es uns bitte vor dem Termin. Auf Wunsch bestimmen wir Eisen, Blutbild und Schilddrüse mit.',
        en: 'Not necessarily. If you take blood thinners or have a blood clotting disorder, please tell us before the appointment. On request we also test iron, blood count and thyroid.',
      },
    },
  ],
};
