/**
 * Ratgeber „Haarausfall: Was tun?" (DE/EN), Bereich Prävention.
 *
 * Nicki, 04.12.2026 (über die Leitsitzung): Die Website soll bei Haarausfall
 * zeigen, „was es theoretisch alles für Möglichkeiten gibt" – Ursachen,
 * Untersuchungen, Behandlungen – lesbar wie ein Ratgeber. Nächster Schritt seit 07.12.2026
 * (Nicki): die Haarsprechstunde; das Erstgespräch Haarausfall (`pv-haare-erst`) ist der
 * ruhige zweite Weg für alle, die erst reden möchten.
 *
 * Suchbefund 04.12.2026 (Google-Vorschläge): „was tun bei haarausfall" mit
 * Wechseljahre, Frau, nach Schwangerschaft, durch Medikamente, wegen Stress;
 * „haarausfall behandlung" (Männer, Frauen, in der Nähe, Krankenkasse);
 * „haarausfall untersuchung" (welche, Kosten); „haarausfall blutwerte" (welche,
 * Kosten, „in Ordnung"). Diese Seite ist der Überblick; die Einzelheiten stehen
 * in `haarausfall-ursachen` und `haarausfall-welcher-arzt`, das Angebot auf
 * /praevention/haare.
 *
 * Medizinische Aussagen wie in `haarausfall-ursachen` (gleiche Quellen), keine
 * Wirkstoff- und Markennamen, kein Versprechen (§ 3, § 10 HWG): „Mittel zum
 * Auftragen" und „weitere ärztliche Behandlungen". Beträge nur aus `preise.ts`.
 * Vor dem Veröffentlichen ärztlich gegenlesen.
 */
import type { ClinicalPage, Localized } from '../types';
import { haarPreis, prpPreis, zweiTermineWeg, caDe, caEn } from '../praevention/preise';
import { kostenVorab } from '../praevention/angebote/zwei-termine';

/** Kurzbeschreibung für die Ratgeber-Übersicht. */
export const haarausfallWasTunSummary: Localized = {
  de: 'Alle Möglichkeiten im Überblick: welche Art von Haarausfall es ist, welche Untersuchungen und Blutwerte weiterhelfen und welche Behandlungen es gibt.',
  en: 'All options at a glance: which type of hair loss it is, which examinations and blood tests help and which treatments exist.',
};

export const haarausfallWasTunGuide: ClinicalPage = {
  meta: {
    title: {
      de: 'Haarausfall: Was tun? Ursachen, Untersuchungen und Behandlungen im Überblick',
      en: 'Hair loss: what to do? Causes, examinations and treatments at a glance',
    },
    description: {
      de: 'Was tun bei Haarausfall? Mögliche Ursachen, sinnvolle Untersuchungen und Blutwerte und alle Behandlungen im Überblick. Ärztlicher Rat aus Langenfeld.',
      en: 'What to do about hair loss? Possible causes, useful examinations and blood tests and all treatments at a glance. Medical advice from Langenfeld.',
    },
    eyebrow: { de: 'Ratgeber Haarausfall', en: 'Hair loss guide' },
    lead: {
      de: 'Ihr Haar wird dünner, oder es fallen mehr Haare aus als sonst? Dahinter steckt oft etwas, das man erkennen und behandeln kann. Hier finden Sie alle Möglichkeiten im Überblick: welche Art von Haarausfall es sein kann, welche Untersuchungen weiterhelfen und welche Behandlungen es gibt. Wenn Sie es für sich genau wissen möchten, klären wir es in unserer Haarsprechstunde.',
      en: 'Is your hair getting thinner, or is more hair falling out than usual? Often there is something behind it that can be identified and treated. Here you will find all options at a glance: which type of hair loss it may be, which examinations help and which treatments exist. If you want to know exactly what applies to you, we clarify it in our hair consultation.',
    },
  },
  sections: [
    {
      id: 'welche-art',
      heading: { de: 'Zuerst: Welche Art von Haarausfall ist es?', en: 'First: which type of hair loss is it?' },
      body: {
        de: ['Was hilft, hängt von der Ursache ab. Drei Muster sind am häufigsten:'],
        en: ['What helps depends on the cause. Three patterns are the most common:'],
      },
      list: {
        de: [
          'Das Haar wird über Monate oder Jahre langsam dünner, an Stirn, Schläfen oder Scheitel. Das spricht für erblich bedingten Haarausfall, die häufigste Form. Er betrifft im Laufe des Lebens bis zu 70 von 100 Männern und bis zu 40 von 100 Frauen.',
          'Es fallen plötzlich überall mehr Haare aus, meist zwei bis drei Monate nach einer Geburt, einem Infekt, einer Operation, einer strengen Diät, einer belastenden Zeit oder dem Absetzen der Pille. Das Haar erholt sich meist von allein.',
          'Ein Mangel oder eine Erkrankung steckt dahinter, zum Beispiel ein leerer Eisenspeicher oder die Schilddrüse. Auch manche Medikamente können Haarausfall auslösen. Das lässt sich messen und behandeln.',
        ],
        en: [
          'Your hair slowly gets thinner over months or years, at the forehead, temples or parting. This points to inherited hair loss, the most common form. Over a lifetime it affects up to 70 in 100 men and up to 40 in 100 women.',
          'Suddenly more hair falls out all over, usually two to three months after childbirth, an infection, an operation, a strict diet, a stressful period or stopping the pill. The hair usually recovers on its own.',
          'A deficiency or a condition is behind it, for example empty iron stores or the thyroid. Some medication can also trigger hair loss. This can be measured and treated.',
        ],
      },
      links: [{ label: { de: 'Alle Ursachen ausführlich erklärt', en: 'All causes explained in detail' }, path: '/ratgeber/haarausfall-ursachen' }],
      callout: {
        variant: 'caution',
        title: { de: 'Bitte zeitnah ärztlich ansehen lassen', en: 'Please have it checked soon' },
        text: {
          de: 'Wenn Haare in Büscheln ausfallen, runde kahle Stellen entstehen oder die Kopfhaut schmerzt oder entzündet ist, gehört das bald in eine Hautarztpraxis.',
          en: 'If hair falls out in clumps, round bald patches appear or the scalp is painful or inflamed, see a dermatologist soon.',
        },
      },
    },
    {
      id: 'situation',
      heading: { de: 'Was tun in Ihrer Situation?', en: 'What to do in your situation?' },
      body: {
        de: ['Je nach Auslöser sieht der sinnvolle erste Schritt anders aus:'],
        en: ['Depending on the trigger, the sensible first step looks different:'],
      },
      list: {
        de: [
          'Nach Schwangerschaft und Geburt: Vermehrter Haarausfall zwei bis drei Monate nach der Geburt ist häufig und geht meist von allein zurück. Sinnvoll ist ein Blick auf den Eisenspeicher.',
          'In den Wechseljahren: Das Haar verändert sich jetzt oft. Bei Frauen spielen Eisenmangel und die Schilddrüse häufiger eine Rolle; beides lässt sich mit einer Blutabnahme klären.',
          'Nach Stress, Infekt, Operation oder schnellem Abnehmen: Der Haarausfall beginnt meist mit Verzögerung. Wenn der Auslöser vorbei ist, erholt sich das Haar in der Regel. Fotos zeigen Ihnen den Verlauf.',
          'Durch Medikamente: Bringen Sie Ihre Medikamentenliste mit. Setzen Sie bitte nichts von sich aus ab; ob es eine Alternative gibt, klären wir mit Ihnen.',
          'Bei Männern mit lichter werdendem Oberkopf oder zurückweichendem Haaransatz: meist erblich bedingt. Die Behandlung zielt darauf, das vorhandene Haar zu erhalten. Deshalb lohnt es sich, früh zu klären, was passt.',
          'Bei Frauen mit breiter werdendem Scheitel: Auch hier ist die erbliche Form häufig, oft zusammen mit Eisenmangel oder Schilddrüse. Eine Untersuchung mit Blutwerten bringt Klarheit.',
        ],
        en: [
          'After pregnancy and childbirth: increased hair loss two to three months after giving birth is common and usually settles on its own. A look at your iron stores makes sense.',
          'During menopause: hair often changes now. In women, iron deficiency and the thyroid play a role more often; both can be clarified with a blood sample.',
          'After stress, an infection, an operation or rapid weight loss: hair loss usually starts with a delay. Once the trigger has passed, the hair generally recovers. Photos show you how things develop.',
          'Because of medication: bring your medication list. Please do not stop anything on your own; we clarify with you whether there is an alternative.',
          'In men with thinning on top or a receding hairline: usually inherited. Treatment aims to preserve existing hair, so it is worth clarifying early what suits you.',
          'In women with a widening parting: the inherited form is common here too, often together with iron deficiency or the thyroid. An examination with blood tests brings clarity.',
        ],
      },
    },
    {
      id: 'untersuchungen',
      heading: { de: 'Welche Untersuchungen es gibt', en: 'Which examinations exist' },
      body: {
        de: ['Eine gute Abklärung braucht kein großes Gerät, aber Zeit und einen genauen Blick:'],
        en: ['A good assessment does not need large equipment, but time and a close look:'],
      },
      list: {
        de: [
          'Gespräch: Seit wann, wie schnell, wo? Haarausfall in der Familie, Medikamente, Ernährung, Infekte und Belastungen der letzten Monate, bei Frauen Zyklus, Schwangerschaften und Wechseljahre.',
          'Untersuchung von Kopfhaut, Haaren und Nägeln. Ein leichter Zug an den Haaren zeigt, wie fest sie sitzen.',
          'Mikroskopie: Mit dem Auflichtmikroskop sehen wir uns Kopfhaut und Haare vergrößert an und zeigen Ihnen, was wir sehen.',
          'Blutwerte: Ferritin für den Eisenspeicher, kleines Blutbild und TSH für die Schilddrüse. Bei Frauen mit unregelmäßigem Zyklus können weitere Hormonwerte sinnvoll sein.',
          'Fotos von Scheitel, Stirn und Schläfen, immer im gleichen Licht. So sehen Sie später schwarz auf weiß, ob eine Behandlung wirkt.',
          'Selten nötig: eine kleine Gewebeprobe der Kopfhaut. Sie wird in der Hautarztpraxis entnommen.',
        ],
        en: [
          'Conversation: since when, how fast, where? Hair loss in the family, medication, diet, infections and stress in recent months; with women the cycle, pregnancies and menopause.',
          'Examination of the scalp, hair and nails. A gentle pull on the hair shows how firmly it is anchored.',
          'Microscopy: with a dermatoscope we look at scalp and hair under magnification and show you what we see.',
          'Blood tests: ferritin for iron stores, a basic blood count and TSH for the thyroid. For women with an irregular cycle, further hormone values can be useful.',
          'Photos of the parting, forehead and temples, always in the same light. Later you can see in black and white whether a treatment is working.',
          'Rarely needed: a small tissue sample from the scalp. It is taken by a dermatologist.',
        ],
      },
      links: [{ label: { de: 'Haarsprechstunde: so läuft die Untersuchung bei uns ab', en: 'Hair consultation: how the examination works with us' }, path: '/praevention/haare' }],
      callout: {
        variant: 'info',
        title: { de: 'Blutwerte in Ordnung, und die Haare fallen trotzdem aus?', en: 'Blood tests normal, and your hair is still falling out?' },
        text: {
          de: 'Das ist häufig. Dann liegt die Ursache meist in der erblichen Anlage oder in einer Belastung vor einigen Monaten. Genau dafür sind die Untersuchung der Kopfhaut und die Mikroskopie da.',
          en: 'That is common. The cause then usually lies in an inherited tendency or in a strain some months ago. This is exactly what the scalp examination and microscopy are for.',
        },
      },
    },
    {
      id: 'behandlungen',
      heading: { de: 'Welche Behandlungen es gibt', en: 'Which treatments exist' },
      body: {
        de: ['Es gibt mehr Möglichkeiten, als viele denken. Welche passt, richtet sich nach der Ursache:'],
        en: ['There are more options than many people think. Which one fits depends on the cause:'],
      },
      list: {
        de: [
          'Die Ursache beheben: Einen Eisenmangel gleicht man aus, eine Erkrankung der Schilddrüse wird behandelt. Danach erholt sich das Haar oft.',
          'Abwarten mit Plan: Nach einer Belastung wächst das Haar meist von allein nach. Wir sagen Ihnen, womit Sie rechnen können, und kontrollieren den Verlauf mit Fotos.',
          'Mittel zum Auftragen auf die Kopfhaut: die Grundlage der Behandlung beim erblich bedingten Haarausfall.',
          'Weitere ärztliche Behandlungen des erblich bedingten Haarausfalls. Welche für Sie in Frage kommen, besprechen wir im Gespräch.',
          'PRP: Plasma aus dem eigenen Blut wird in die Kopfhaut gegeben. Wir bieten PRP in der Praxis an. Der Nutzen ist weniger gut belegt als bei den Mitteln zum Auftragen; wir besprechen offen, ob es zu Ihnen passt.',
          'Haartransplantation: eine Möglichkeit bei fortgeschrittenem erblich bedingtem Haarausfall, in darauf spezialisierten Zentren.',
          'Schonende Pflege: milde Haarwäsche, nicht zu heiß föhnen, keine straffen Frisuren.',
          'Eisen und Vitamine gezielt: Bei einem gemessenen Mangel lohnt sich der Ausgleich. Ohne Mangel helfen die Mittel dem Haar nicht.',
        ],
        en: [
          'Treating the cause: an iron deficiency is corrected, a thyroid condition is treated. The hair often recovers afterwards.',
          'Waiting with a plan: after a strain on the body, hair usually grows back on its own. We tell you what to expect and check progress with photos.',
          'Products applied to the scalp: the basis of treatment for inherited hair loss.',
          'Other medical treatments for inherited hair loss. We discuss with you which ones may be suitable.',
          'PRP: plasma from your own blood is placed into the scalp. We offer PRP at the practice. The benefit is less well established than for products applied to the scalp; we discuss openly whether it suits you.',
          'Hair transplantation: an option for advanced inherited hair loss, at specialised centres.',
          'Gentle care: mild shampoo, not blow-drying too hot, no tight hairstyles.',
          'Iron and vitamins where needed: if a deficiency has been measured, correcting it is worthwhile. Without a deficiency they do not help your hair.',
        ],
      },
      links: [
        { label: { de: 'PRP bei Haarausfall: Ablauf und Kosten', en: 'PRP for hair loss: procedure and costs' }, path: '/praevention/haare/prp' },
        { label: { de: 'Was Sie selbst tun können', en: 'What you can do yourself' }, path: '/ratgeber/haarausfall-ursachen' },
      ],
      callout: {
        variant: 'info',
        title: { de: 'Gut zu wissen', en: 'Good to know' },
        text: {
          de: 'Behandlungen des erblich bedingten Haarausfalls wirken, solange man sie fortsetzt. Ein Ergebnis zeigt sich frühestens nach einigen Monaten. Deshalb halten wir den Ausgangsbefund mit Fotos fest.',
          en: 'Treatments for inherited hair loss work as long as you continue them. Results show after a few months at the earliest. That is why we record the starting point with photos.',
        },
      },
    },
    {
      id: 'naechster-schritt',
      heading: { de: 'Ihr nächster Schritt: die Haarsprechstunde', en: 'Your next step: the hair consultation' },
      body: {
        de: [
          `In der Haarsprechstunde untersuchen wir Kopfhaut und Haare unter dem Mikroskop und nehmen Blut ab. Etwa eine Woche später besprechen wir den Befund, und Sie bekommen Ihren schriftlichen Behandlungsplan. Beide Termine zusammen ${caDe(zweiTermineWeg.haare)}, zzgl. Laborkosten. PRP kostet ${caDe(prpPreis.sitzung)} je Sitzung.`,
          `Sie möchten erst einmal nur sprechen? Dann beginnen Sie mit dem Erstgespräch: etwa 15 Minuten nur für Ihre Fragen. Sie schildern, was Sie beobachten. Wir ordnen ein, welche Form von Haarausfall wahrscheinlich ist, welche Untersuchung sich für Sie lohnt und welche Behandlungen in Frage kommen. Ärztliches Honorar nach GOÄ: ${caDe(haarPreis.erstgespraech)}.`,
          kostenVorab.de,
        ],
        en: [
          `In the hair consultation we examine scalp and hair under the microscope and take a blood sample. About a week later we discuss the findings, and you receive your written treatment plan. Both appointments together ${caEn(zweiTermineWeg.haare)}, plus lab costs. PRP costs ${caEn(prpPreis.sitzung)} per session.`,
          `Would you like to just talk first? Then start with the first consultation: about 15 minutes just for your questions. You describe what you have noticed. We assess which type of hair loss is likely, which examination is worthwhile for you and which treatments may be suitable. Medical fee under the GOÄ: ${caEn(haarPreis.erstgespraech)}.`,
          kostenVorab.en,
        ],
      },
      links: [
        { label: { de: 'Haarsprechstunde in Langenfeld', en: 'Hair consultation in Langenfeld' }, path: '/praevention/haare' },
        { label: { de: 'Haarausfall: zu welchem Arzt?', en: 'Hair loss: which doctor?' }, path: '/ratgeber/haarausfall-welcher-arzt' },
      ],
    },
  ],
  sourceIds: ['s3AndrogenetischeAlopezie', 'daeHaarKopfhaut', 'gesundBundHaarausfall', 'akdaeBiotin', 'goae'],
  lastReviewed: new Date('2026-12-04'),
  related: [
    { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
    { label: { de: 'Haarausfall: Ursachen', en: 'Hair loss: causes' }, path: '/ratgeber/haarausfall-ursachen' },
    { label: { de: 'Haarausfall: zu welchem Arzt?', en: 'Hair loss: which doctor?' }, path: '/ratgeber/haarausfall-welcher-arzt' },
    { label: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' }, path: '/praevention/haare/prp' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
  ],
  faq: [
    {
      q: { de: 'Was hilft wirklich bei Haarausfall?', en: 'What really helps with hair loss?' },
      a: {
        de: 'Das hängt von der Ursache ab. Einen Mangel gleicht man aus, eine Erkrankung der Schilddrüse wird behandelt. Nach einer Belastung erholt sich das Haar meist von allein. Beim erblich bedingten Haarausfall gibt es Mittel zum Auftragen und weitere ärztliche Behandlungen.',
        en: 'It depends on the cause. A deficiency is corrected, a thyroid condition is treated. After a strain on the body, hair usually recovers on its own. For inherited hair loss there are products applied to the scalp and other medical treatments.',
      },
    },
    {
      q: { de: 'Welche Blutwerte sind bei Haarausfall sinnvoll?', en: 'Which blood tests make sense for hair loss?' },
      a: {
        de: 'Meist drei: Ferritin für den Eisenspeicher, das kleine Blutbild und TSH für die Schilddrüse. Bei Frauen mit unregelmäßigem Zyklus können weitere Hormonwerte dazukommen.',
        en: 'Usually three: ferritin for iron stores, a basic blood count and TSH for the thyroid. For women with an irregular cycle, further hormone values may be added.',
      },
    },
    {
      q: { de: 'Meine Blutwerte sind in Ordnung. Warum fallen die Haare trotzdem aus?', en: 'My blood tests are normal. Why is my hair still falling out?' },
      a: {
        de: 'Das ist häufig. Die Ursache liegt dann meist in der erblichen Anlage oder in einer Belastung vor einigen Monaten. Die Untersuchung der Kopfhaut mit Mikroskopie zeigt, welche Form vorliegt.',
        en: 'That is common. The cause then usually lies in an inherited tendency or in a strain some months ago. Examining the scalp with microscopy shows which type it is.',
      },
    },
    {
      q: { de: 'Wächst das Haar wieder nach?', en: 'Will my hair grow back?' },
      a: {
        de: 'Nach einer Belastung wie Geburt, Infekt oder Diät erholt sich das Haar meist von allein. Beim erblich bedingten Haarausfall zielt die Behandlung darauf, das vorhandene Haar zu erhalten.',
        en: 'After a strain such as childbirth, an infection or a diet, hair usually recovers on its own. For inherited hair loss, treatment aims to preserve existing hair.',
      },
    },
    {
      q: { de: 'Helfen Vitamine gegen Haarausfall?', en: 'Do vitamins help against hair loss?' },
      a: {
        de: 'Bei einem gemessenen Mangel lohnt sich der Ausgleich, zum Beispiel bei einem leeren Eisenspeicher. Ohne Mangel helfen die Mittel dem Haar nicht. Biotin bitte drei Tage vor einer Blutabnahme weglassen, es kann Laborwerte verfälschen.',
        en: 'If a deficiency has been measured, correcting it is worthwhile, for example with empty iron stores. Without a deficiency they do not help your hair. Please leave out biotin for three days before a blood sample, as it can falsify lab results.',
      },
    },
    {
      q: { de: 'Was kostet das Erstgespräch Haarausfall?', en: 'What does the first consultation on hair loss cost?' },
      a: {
        de: `Das ärztliche Honorar beträgt ${caDe(haarPreis.erstgespraech)}, abgerechnet nach der Gebührenordnung für Ärzte (GOÄ). Das Erstgespräch ist nur das Gespräch; eine Untersuchung mit Mikroskopie und Blutwerten gehört zur Haarsprechstunde.`,
        en: `The medical fee is ${caEn(haarPreis.erstgespraech)}, billed under the German fee schedule for doctors (GOÄ). The first consultation is the conversation only; an examination with microscopy and blood tests is part of the hair consultation.`,
      },
    },
    {
      q: { de: 'Zahlt die Krankenkasse die Behandlung von Haarausfall?', en: 'Does health insurance pay for hair loss treatment?' },
      a: {
        de: 'Mittel gegen erblich bedingten Haarausfall und PRP zahlt man selbst. Bei uns als Privatpraxis rechnen wir nach GOÄ ab; dafür bekommen Sie Termine auch am Abend und am Samstag und Zeit für Ihre Fragen. Private Krankenversicherungen erstatten je nach Tarif.',
        en: 'Products against inherited hair loss and PRP are paid for privately. As a private practice we bill under the GOÄ; in return you get appointments in the evening and on Saturdays as well, and time for your questions. Private health insurers reimburse depending on the tariff.',
      },
    },
  ],
};
