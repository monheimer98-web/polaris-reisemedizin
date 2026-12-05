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
 * Rezeptpflichtige Tabletten („für Männer, auf Rezept“) nicht genannt, weil
 * der Wirkstoff daraus erkennbar wäre (§ 10 HWG, BGH I ZR 74/25); es bleibt
 * „ein Mittel zum Auftragen“ oder „eine andere Behandlung“.
 */
import type { ClinicalPage } from '../../types';
import type { PreventionOffer } from '../types';
import { haarPreis, prpPreis, caDe, caEn } from '../preise';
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
      de: 'Erstgespräch Haarausfall ca. 15 Min., nur das Gespräch. Haarsprechstunde mit Untersuchung ca. 30 Min. in der Praxis, Termine ab dem 10.12.2026; etwa eine Woche später Befund und schriftlicher Behandlungsplan ca. 15 Min., in der Praxis oder am Telefon.',
      en: 'First consultation on hair loss approx. 15 min, conversation only. Hair consultation with examination approx. 30 min at the practice, appointments from 10 December 2026; about a week later results and written treatment plan approx. 15 min, at the practice or by phone.',
    },
    fee: {
      de: `Nach GOÄ. Erstgespräch ${caDe(haarPreis.erstgespraech)}. Haarsprechstunde mit Befund und Behandlungsplan: ${caDe(beideTermine)} für beide Termine zusammen; ein späterer Verlaufstermin ${caDe(haarPreis.verlauf)}.`,
      en: `Under the GOÄ. First consultation ${caEn(haarPreis.erstgespraech)}. Hair consultation with results and treatment plan: ${caEn(beideTermine)} for both appointments together; a later follow-up ${caEn(haarPreis.verlauf)}.`,
    },
    lab: {
      de: 'zzgl. Laborkosten für Ferritin, kleines Blutbild und TSH, je nach Wert auf unserer Rechnung oder vom Labor',
      en: 'plus lab costs for ferritin, basic blood count and TSH, on our invoice or from the laboratory, depending on the test',
    },
  },
  steps: [
    {
      title: { de: 'Vorher: kurzer Fragebogen', en: 'Beforehand: a short questionnaire' },
      text: {
        de: 'Vorher füllen Sie einen kurzen Fragebogen aus. Bringen Sie eine Liste Ihrer Medikamente und, wenn vorhanden, ältere Blutwerte und eigene Fotos von früher mit. Bitte waschen Sie die Haare am Vortag und nicht mehr am Termintag, und verzichten Sie auf Haarspray oder Gel.',
        en: 'Beforehand you fill in a short questionnaire. Bring a list of your medication and, if available, earlier blood results and your own photos from the past. Please wash your hair the day before and not on the day of the appointment, and avoid hairspray or gel.',
      },
    },
    {
      title: { de: 'Haarsprechstunde: Gespräch', en: 'Hair consultation: conversation' },
      text: {
        de: 'Etwa 30 Minuten in der Praxis. Wir sprechen über Ihren Verlauf, über Haarausfall in der Familie, über Medikamente, Ernährung, Stress und Infekte der letzten Monate. Bei Frauen sprechen wir auch über Zyklus, Schwangerschaften und Wechseljahre.',
        en: 'About 30 minutes at the practice. We talk about how things have developed, hair loss in your family, medication, diet, stress and infections in recent months. With women we also talk about the menstrual cycle, pregnancies and menopause.',
      },
    },
    {
      title: { de: 'Untersuchung, Mikroskopie, Fotos und Blutabnahme', en: 'Examination, microscopy, photos and blood sample' },
      text: {
        de: 'Wir untersuchen Kopfhaut, Haare und Nägel. Mit einem leichten Zug an den Haaren prüfen wir, wie fest sie sitzen, und mit dem Auflichtmikroskop sehen wir uns Kopfhaut und Haare vergrößert an. Wir machen Fotos von Scheitel, Stirn und Schläfen, immer mit gleichem Licht, damit sich der Verlauf später vergleichen lässt. Dann nehmen wir Blut ab.',
        en: 'We examine your scalp, hair and nails. With a gentle pull on the hair we check how firmly it is anchored, and with a dermatoscope we look at scalp and hair under magnification. We take photos of the parting, forehead and temples, always in the same light, so that changes can be compared later. Then we take a blood sample.',
      },
    },
    {
      title: { de: 'Befund und Behandlungsplan', en: 'Results and treatment plan' },
      text: {
        de: 'Etwa eine Woche später, ca. 15 Minuten, in der Praxis oder am Telefon. Wir besprechen die Blutwerte und das Ergebnis der Untersuchung. Sie erhalten Ihren schriftlichen Befund mit Behandlungsplan: was die wahrscheinliche Ursache ist, was Sie tun können und wann wir den Verlauf vergleichen, zum Beispiel mit Eisen bei Mangel, einem Mittel zum Auftragen auf die Kopfhaut oder einer anderen Behandlung, die zu Ihrer Form von Haarausfall passt. Wenn es passt, sprechen wir auch über PRP.',
        en: 'About a week later, approx. 15 minutes, at the practice or by phone. We discuss the blood results and the findings of the examination. You receive your written report with a treatment plan: the likely cause, what you can do and when we compare progress, for example with iron if you are deficient, a product to apply to the scalp or another treatment that suits your type of hair loss. If appropriate, we also talk about PRP.',
      },
    },
  ],
  costs: {
    de: [
      `Wir sind eine Privatpraxis und rechnen nach der Gebührenordnung für Ärzte (GOÄ) ab. Ärztliches Honorar zum Regelsatz, je Termin: Erstgespräch Haarausfall, nur das Gespräch, ${caDe(haarPreis.erstgespraech)}; Haarsprechstunde mit Untersuchung, Mikroskopie und Blutabnahme und der Termin für Befund und schriftlichen Behandlungsplan zusammen ${caDe(beideTermine)}; ein späterer Verlaufstermin ${caDe(haarPreis.verlauf)}. Die Beträge sind Richtwerte.`,
      `Dazu kommen die Laborkosten für Ferritin, kleines Blutbild und TSH. Bei Frauen mit unregelmäßigem Zyklus oder unreiner Haut können weitere Hormonwerte sinnvoll sein; was das kostet, sagen wir Ihnen vorher.`,
      `PRP rechnen wir anders ab: ${caDe(prpPreis.sitzung)} je Sitzung, die Röhrchen eingeschlossen. Abrechnung nach GOÄ mit schriftlicher Honorarvereinbarung, die Sie vor der Behandlung erhalten.`,
      kostenVorab.de,
    ],
    en: [
      `We are a private practice and bill under the German fee schedule for doctors (GOÄ). Medical fee at the standard rate, per appointment: first consultation on hair loss, conversation only, ${caEn(haarPreis.erstgespraech)}; hair consultation with examination, microscopy and blood sample and the appointment for results and written treatment plan together ${caEn(beideTermine)}; a later follow-up ${caEn(haarPreis.verlauf)}. The amounts are guide values.`,
      `Lab costs for ferritin, basic blood count and TSH come on top. For women with an irregular cycle or blemished skin, further hormone values can be useful; we tell you the cost beforehand.`,
      `PRP is billed differently: ${caEn(prpPreis.sitzung)} per session, tubes included. Billed under the GOÄ with a written fee agreement, which you receive before the treatment.`,
      kostenVorab.en,
    ],
  },
  page: {
    meta: {
      title: { de: 'Haarsprechstunde in Langenfeld: Haarausfall ärztlich abklären', en: 'Hair consultation in Langenfeld: hair loss assessed by a doctor' },
      description: {
        de: 'Haarausfall ärztlich abklären in Langenfeld bei Düsseldorf: Gespräch, Untersuchung der Kopfhaut, Blutwerte und ein klarer Plan in zwei Terminen.',
        en: 'Hair loss assessed by a doctor in Langenfeld near Düsseldorf: conversation, scalp examination, blood tests and a clear plan in two appointments.',
      },
      eyebrow: { de: 'Prävention', en: 'Prevention' },
      lead: {
        de: 'Ihr Haar wird dünner, oder es fallen seit einigen Wochen deutlich mehr Haare aus? Dahinter steckt oft etwas, das man erkennen und behandeln kann. Das kann eine erbliche Anlage sein, ein leerer Eisenspeicher, die Schilddrüse oder eine belastende Zeit. In der Haarsprechstunde klären wir, was bei Ihnen dahintersteckt. Danach bekommen Sie einen Plan, der zu Ihnen passt.',
        en: 'Is your hair getting thinner, or has noticeably more hair been falling out for some weeks? Often there is something behind it that can be identified and treated. It may be an inherited tendency, empty iron stores, the thyroid or a stressful period. In the hair consultation we find out what lies behind it in your case. You then receive a plan that suits you.',
      },
    },
    sections: [
      {
        id: 'erstgespraech',
        heading: { de: 'Erst einmal nur sprechen: das Erstgespräch Haarausfall', en: 'Just talk first: the first consultation on hair loss' },
        body: {
          de: [
            `Sie möchten zuerst wissen, was bei Haarausfall überhaupt möglich ist? Dafür gibt es das Erstgespräch: 15 Minuten nur für das Gespräch, ${caDe(haarPreis.erstgespraech)}. Wir besprechen, welche Ursachen bei Ihnen in Frage kommen, was sich untersuchen lässt und welche Behandlungen es gibt.`,
            'Im Erstgespräch untersuchen wir noch nicht und nehmen kein Blut ab. Wenn Sie danach mehr möchten, folgt die Haarsprechstunde mit Untersuchung, Mikroskopie und Blutwerten.',
          ],
          en: [
            `Would you first like to know what is possible at all for hair loss? That is what the first consultation is for: 15 minutes for the conversation only, ${caEn(haarPreis.erstgespraech)}. We discuss which causes may apply to you, what can be examined and which treatments exist.`,
            'In the first consultation we do not examine you yet and do not take blood. If you would like more afterwards, the hair consultation with examination, microscopy and blood tests follows.',
          ],
        },
      },
      {
        id: 'fuer-wen',
        heading: { de: 'Für wen die Haarsprechstunde passt', en: 'Who the hair consultation is for' },
        body: { de: ['Die Haarsprechstunde passt, wenn:'], en: ['The hair consultation is right for you if:'] },
        list: {
          de: [
            'Ihr Haar langsam dünner wird, an Stirn, Schläfen oder Scheitel,',
            'seit einigen Wochen deutlich mehr Haare ausfallen, etwa nach einem Infekt, einer Geburt, einer Diät oder einer belastenden Zeit,',
            'Ihr Haar sich in den Wechseljahren verändert,',
            'Sie wissen möchten, ob PRP für Sie in Frage kommt.',
          ],
          en: [
            'your hair is slowly getting thinner, at the forehead, temples or parting,',
            'noticeably more hair has been falling out for some weeks, for example after an infection, a birth, a diet or a stressful period,',
            'your hair is changing during menopause,',
            'you would like to know whether PRP could be an option for you.',
          ],
        },
      },
      {
        id: 'untersuchung',
        heading: { de: 'Ärztliche Untersuchung mit Mikroskopie', en: 'A medical examination with microscopy' },
        body: {
          de: [
            'In der Haarsprechstunde untersuchen wir Sie ärztlich: Kopfhaut, Haare und Nägel, dazu Blutwerte. Mit dem Auflichtmikroskop sehen wir uns Kopfhaut und Haare vergrößert an und zeigen Ihnen, was wir sehen.',
          ],
          en: [
            'In the hair consultation we examine you medically: scalp, hair and nails, plus blood tests. With a dermatoscope we look at scalp and hair under magnification and show you what we see.',
          ],
        },
      },
      {
        id: 'blutwerte',
        heading: { de: 'Diese Blutwerte bestimmen wir', en: 'The blood tests we do' },
        body: {
          de: [
            'Drei Werte helfen, häufige Ursachen zu erkennen:',
          ],
          en: [
            'Three values help to identify common causes:',
          ],
        },
        list: {
          de: [
            'Ferritin zeigt, wie voll Ihr Eisenspeicher ist. Ein leerer Speicher kann zu vermehrtem Haarausfall beitragen, zum Beispiel nach einer Schwangerschaft, bei starker Regelblutung oder wenn Sie wenig Fleisch essen.',
            'Das kleine Blutbild zählt rote und weiße Blutkörperchen und Blutplättchen. Es zeigt eine Blutarmut. Außerdem zeigt es, ob genug Blutplättchen da sind, falls später PRP in Frage kommt.',
            'TSH ist der Steuerwert der Schilddrüse. Eine Über- oder Unterfunktion kann Haarausfall auslösen und lässt sich gut behandeln.',
          ],
          en: [
            'Ferritin shows how full your iron stores are. Empty stores can contribute to increased hair loss, for example after a pregnancy, with heavy periods or if you eat little meat.',
            'The basic blood count counts red and white blood cells and platelets. It shows anaemia. It also shows whether there are enough platelets, in case PRP comes into question later.',
            'TSH is the control value of the thyroid. An overactive or underactive thyroid can trigger hair loss and can be treated well.',
          ],
        },
        links: [{ label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' }],
        callout: {
          variant: 'info',
          title: { de: 'Vor der Blutabnahme', en: 'Before the blood test' },
          text: {
            de: 'Bitte nehmen Sie in den drei Tagen vor der Blutabnahme kein Biotin ein. Es verfälscht manche Laborwerte. Mittel wie Biotin oder Zink helfen den Haaren übrigens nur, wenn ein Mangel besteht. Bei Frauen mit unregelmäßigem Zyklus oder unreiner Haut können weitere Hormonwerte sinnvoll sein; was das kostet, sagen wir Ihnen vorher.',
            en: 'Please do not take biotin in the three days before the blood test. It distorts some lab values. Incidentally, products such as biotin or zinc only help the hair if there is a deficiency. For women with an irregular cycle or blemished skin, further hormone values can be useful; we tell you the cost beforehand.',
          },
        },
      },
      {
        id: 'hautarzt',
        heading: { de: 'Wann Sie besser direkt zur Hautärztin oder zum Hautarzt gehen', en: 'When to go straight to a dermatologist' },
        body: {
          de: [
            'Wir sind eine Privatpraxis für Reisemedizin und Prävention, keine Hautarztpraxis. Wir klären die häufigen Formen von Haarausfall und die Blutwerte. Direkt zur Hautärztin oder zum Hautarzt sollten Sie, wenn:',
          ],
          en: [
            'We are a private practice for travel medicine and prevention, not a dermatology practice. We clarify the common forms of hair loss and the blood values. You should go straight to a dermatologist if:',
          ],
        },
        list: {
          de: [
            'runde, kahle Stellen entstehen,',
            'die Kopfhaut gerötet, entzündet oder stark schuppig ist, juckt oder Pusteln hat,',
            'an kahlen Stellen Narben zu sehen sind,',
            'Haare abbrechen statt auszufallen,',
            'auch Augenbrauen oder Wimpern ausfallen.',
          ],
          en: [
            'round, bald patches appear,',
            'the scalp is red, inflamed or very scaly, itches or has pustules,',
            'scars are visible in bald areas,',
            'hairs break off rather than fall out,',
            'eyebrows or eyelashes are falling out too.',
          ],
        },
        callout: {
          variant: 'info',
          text: {
            de: 'Fällt uns so etwas in der Sprechstunde auf, schicken wir Sie mit einem kurzen Bericht weiter.',
            en: 'If we notice anything like this in the consultation, we refer you on with a short report.',
          },
        },
      },
      {
        id: 'prp',
        heading: { de: 'PRP: direkt buchen oder nach der Haarsprechstunde', en: 'PRP: book directly or after the hair consultation' },
        body: {
          de: [
            'PRP ist eine Behandlung mit Plasma aus Ihrem eigenen Blut. Sie können einen PRP-Termin direkt über unsere Website buchen, ohne Haarsprechstunde davor. Vor der ersten Behandlung klären wir Sie auf und prüfen kurz, ob PRP zu Ihrem Haarausfall passt. Passt es nicht, behandeln wir nicht. Wenn Sie zuerst die Ursache klären möchten, buchen Sie die Haarsprechstunde.',
          ],
          en: [
            'PRP is a treatment with plasma from your own blood. You can book a PRP appointment directly on our website, without a hair consultation beforehand. Before the first treatment we explain everything and briefly check whether PRP suits your hair loss. If it does not, we do not treat. If you would first like to clarify the cause, book the hair consultation.',
          ],
        },
        links: [{ label: { de: 'Mehr zu PRP: Ablauf, Studienlage, Kosten', en: 'More about PRP: procedure, evidence, costs' }, path: '/praevention/haare/prp' }],
      },
    ],
    sourceIds: ['goae'],
    lastReviewed: new Date('2026-11-20'),
    related: [
      { label: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' }, path: '/praevention/haare/prp' },
      { label: { de: 'Haarausfall: Was tun? Alle Möglichkeiten', en: 'Hair loss: what to do? All options' }, path: '/ratgeber/haarausfall-was-tun' },
      { label: { de: 'Haarausfall: Ursachen', en: 'Hair loss: causes' }, path: '/ratgeber/haarausfall-ursachen' },
      { label: { de: 'Haarausfall: zu welchem Arzt?', en: 'Hair loss: which doctor?' }, path: '/ratgeber/haarausfall-welcher-arzt' },
      { label: { de: 'Laborwerte-Check', en: 'Blood test check' }, path: '/praevention/laborwerte-check' },
      { label: { de: 'Gesundheitscheck', en: 'Health check-up' }, path: '/praevention/gesundheitscheck' },
      { label: { de: 'Welche Blutwerte wofür?', en: 'Blood tests explained' }, path: '/ratgeber/blutwerte-erklaert' },
      { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
      { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
      { label: { de: 'Kosten & Abrechnung', en: 'Fees & billing' }, path: '/kosten' },
    ],
    faq: [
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
          de: 'Das hängt von der Form Ihres Haarausfalls und von Ihren Blutwerten ab. Mittel zum Auftragen sind besser untersucht als PRP. Wir besprechen mit Ihnen ehrlich, was eine Behandlung bringen kann und welche Nebenwirkungen sie haben kann.',
          en: 'That depends on your type of hair loss and your blood values. Products to apply to the scalp have been studied better than PRP. We discuss honestly with you what a treatment can do and which side effects it can have.',
        },
      },
      {
        q: { de: 'Kann ich PRP direkt buchen?', en: 'Can I book PRP directly?' },
        a: {
          de: 'Ja, auch ohne Haarsprechstunde davor. Vor der ersten Behandlung klären wir Sie auf und prüfen kurz, ob PRP zu Ihnen passt. Passt es nicht, behandeln wir nicht, und Sie zahlen keine PRP-Sitzung.',
          en: 'Yes, even without a hair consultation beforehand. Before the first treatment we explain everything and briefly check whether PRP suits you. If it does not, we do not treat, and you do not pay for a PRP session.',
        },
      },
      {
        q: { de: 'Geht der Befundtermin auch am Telefon?', en: 'Can the results appointment take place by phone?' },
        a: {
          de: 'Ja. Den Befund besprechen wir in der Praxis oder am Telefon, wie es Ihnen lieber ist.',
          en: 'Yes. We discuss the results at the practice or by phone, whichever you prefer.',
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
      de: 'PRP aus Eigenblut bei Haarausfall in Langenfeld bei Düsseldorf: was es kann, was nicht, Ablauf und Kosten. Erster Termin mit ärztlicher Prüfung.',
      en: 'PRP from your own blood for hair loss in Langenfeld near Düsseldorf: what it can and cannot do, procedure and costs, with a medical assessment first.',
    },
    eyebrow: { de: 'Prävention', en: 'Prevention' },
    lead: {
      de: 'PRP heißt plättchenreiches Plasma. Wir nehmen Ihnen etwas Blut ab. Eine Zentrifuge trennt daraus den Teil mit vielen Blutplättchen ab. Diesen Teil spritzen wir mit einer sehr feinen Nadel in die Kopfhaut. Die Idee: Wachstumsstoffe aus den Blutplättchen sollen die Haarwurzeln anregen. PRP ist eine Ergänzung. Es ist nicht die erste Wahl bei Haarausfall. Deshalb prüfen wir vor der ersten Behandlung kurz, ob PRP zu Ihrem Haarausfall passt. Eine Haarsprechstunde vorher ist nicht nötig.',
      en: 'PRP stands for platelet-rich plasma. We take a little of your blood. A centrifuge separates out the part with many platelets. We inject this part into the scalp with a very fine needle. The idea: growth factors from the platelets are meant to stimulate the hair roots. PRP is an add-on. It is not the first choice for hair loss. That is why, before the first treatment, we briefly check whether PRP suits your hair loss. A hair consultation beforehand is not necessary.',
    },
  },
  sections: [
    {
      id: 'studien',
      heading: { de: 'Was Studien zeigen, ehrlich gesagt', en: 'What studies show, honestly' },
      body: { de: [], en: [] },
      list: {
        de: [
          'In Studien hatten Menschen mit erblich bedingtem Haarausfall nach PRP im Mittel etwas mehr Haare als nach einer Scheinbehandlung.',
          'Die Studien sind klein und sehr unterschiedlich gemacht. Ihre Aussagekraft ist gering. Eine sorgfältig verblindete Studie fand keinen klaren Unterschied.',
          'Die europäische Leitlinie zum erblich bedingten Haarausfall spricht sich weder für noch gegen PRP aus.',
          'Für Frauen gibt es zu wenige gute Studien für eine klare Aussage.',
          'Die Wirkung ist nach etwa drei Monaten am größten und lässt danach wieder nach, wenn man nicht auffrischt.',
          'Besser untersucht sind Mittel zum Auftragen auf die Kopfhaut und andere ärztliche Behandlungen, die wir Ihnen in der Sprechstunde erklären. PRP kann diese ergänzen, ersetzt sie aber nicht.',
        ],
        en: [
          'In studies, people with inherited hair loss had on average slightly more hair after PRP than after a sham treatment.',
          'The studies are small and conducted very differently. Their evidential value is low. One carefully blinded study found no clear difference.',
          'The European guideline on inherited hair loss makes no recommendation for or against PRP.',
          'For women there are too few good studies for a clear statement.',
          'The effect is greatest after about three months and then wears off again unless it is refreshed.',
          'Better studied are products to apply to the scalp and other medical treatments, which we explain to you in the consultation. PRP can complement them but does not replace them.',
        ],
      },
    },
    {
      id: 'grenzen',
      heading: { de: 'Was PRP nicht kann', en: 'What PRP cannot do' },
      body: {
        de: [
          'PRP lässt auf Stellen, die schon lange kahl sind, keine neuen Haare wachsen. Es ersetzt keine Haartransplantation. Ob es bei Ihnen etwas bringt, kann vorher niemand sicher sagen.',
        ],
        en: [
          'PRP does not make new hair grow on areas that have been bald for a long time. It does not replace a hair transplant. Nobody can say for certain beforehand whether it will help you.',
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
      heading: { de: 'Wann PRP nicht passt', en: 'When PRP is not suitable' },
      body: { de: ['PRP passt zum Beispiel nicht bei:'], en: ['PRP is not suitable, for example, with:'] },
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
