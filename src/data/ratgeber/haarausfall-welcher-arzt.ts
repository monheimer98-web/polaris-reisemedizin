/**
 * Ratgeber „Haarausfall: Zu welchem Arzt gehen?" (DE/EN), Bereich Prävention.
 * Antwort auf „haarausfall arzt" und „haarausfall welcher arzt" (Vorschläge
 * der Google-Suche, 20.11.2026: „haarausfall arzt düsseldorf" an erster
 * Stelle). Seit 05.12.2026 steht zuerst, was die Haarsprechstunde leistet
 * (Nicki: Nutzen zuerst, Hinweise sachlich und kurz); die Warnzeichen für die
 * Hautarztpraxis bleiben als ärztliche Sorgfalt stehen.
 *
 * Sprachregeln wie auf den Haar-Seiten (keine Arzneimittel- oder Wirkstoff-
 * namen, kein „auf Rezept", keine Wirkversprechen).
 */
import type { ClinicalPage, Localized } from '../types';
import { zweiTermineWeg, caDe, caEn } from '../praevention/preise';

/** Kurzbeschreibung für die Ratgeber-Übersicht. */
export const haarausfallArztSummary: Localized = {
  de: 'Wer bei Haarausfall hilft, was untersucht wird und wann es eilt: Haarsprechstunde, Hautarzt, Hausarzt oder Frauenarzt.',
  en: 'Who helps with hair loss, what is examined and when it is urgent: hair consultation, dermatologist, GP or gynaecologist.',
};

export const haarausfallArztGuide: ClinicalPage = {
  meta: {
    title: {
      de: 'Haarausfall: Zu welchem Arzt gehen?',
      en: 'Hair loss: which doctor should you see?',
    },
    description: {
      de: 'Haarausfall: zu welchem Arzt? Was untersucht wird, wann die Hautarztpraxis richtig ist und was die Haarsprechstunde in Langenfeld bei Düsseldorf bietet.',
      en: 'Hair loss: which doctor? What is examined, when a dermatologist is right and what the hair consultation in Langenfeld near Düsseldorf offers.',
    },
    eyebrow: { de: 'Ratgeber Prävention', en: 'Prevention guide' },
    lead: {
      de: 'Jeden Tag fallen Haare aus, bis etwa 100 am Tag gelten als normal. Fallen deutlich mehr aus oder wird das Haar sichtbar dünner, lohnt sich ein Arztbesuch. Hier lesen Sie, wer wobei hilft und was bei der Untersuchung passiert.',
      en: 'Some hair falls out every day; up to about 100 hairs a day is considered normal. If noticeably more falls out or your hair becomes visibly thinner, it is worth seeing a doctor. Here you can read who helps with what and what happens during the examination.',
    },
  },
  sections: [
    {
      id: 'haarsprechstunde',
      heading: { de: 'Haarsprechstunde: Untersuchung, Blutwerte und Plan an einem Ort', en: 'Hair consultation: examination, blood values and plan in one place' },
      body: {
        de: [
          'Wird Ihr Haar dünner oder fallen seit Wochen deutlich mehr Haare aus, brauchen Sie eine Ärztin oder einen Arzt, der sich Kopfhaut und Haare ansieht, die passenden Blutwerte bestimmt und Ihnen sagt, was zu tun ist. Genau das ist unsere Haarsprechstunde in Langenfeld: etwa 30 Minuten für Gespräch, Untersuchung von Kopfhaut, Haaren und Nägeln mit dem Auflichtmikroskop, Fotos und Blutabnahme. Rund eine Woche später besprechen wir den Befund, auf Wunsch am Telefon, und Sie erhalten einen schriftlichen Behandlungsplan.',
          'Sie brauchen keine Überweisung. Wer zuerst nur sprechen möchte, bucht das Erstgespräch Haarausfall.',
        ],
        en: [
          'If your hair is getting thinner or noticeably more hair has been falling out for weeks, you need a doctor who looks at scalp and hair, measures the relevant blood values and tells you what to do. That is exactly what our hair consultation in Langenfeld is: about 30 minutes for a conversation, examination of scalp, hair and nails with a dermatoscope, photos and a blood sample. About a week later we discuss the results, by phone if you wish, and you receive a written treatment plan.',
          'You do not need a referral. If you would first just like to talk, book the first consultation on hair loss.',
        ],
      },
      links: [{ label: { de: 'Zur Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' }],
    },
    {
      id: 'was-passiert',
      heading: { de: 'Was bei der Untersuchung passiert', en: 'What happens during the examination' },
      body: { de: [], en: [] },
      list: {
        de: [
          'ein Gespräch über Verlauf, Familie, Medikamente, Ernährung und Belastungen der letzten Monate,',
          'ein Blick auf Kopfhaut, Haare und Nägel, bei uns vergrößert mit dem Auflichtmikroskop,',
          'ein leichter Zug an den Haaren, um zu prüfen, wie fest sie sitzen,',
          'Blutwerte, meist Ferritin (Eisenspeicher), kleines Blutbild und TSH (Schilddrüse).',
        ],
        en: [
          'a conversation about the course, family, medication, diet and strains of recent months,',
          'a look at scalp, hair and nails, with us under magnification with a dermatoscope,',
          'a gentle pull on the hair to check how firmly it is anchored,',
          'blood tests, usually ferritin (iron stores), basic blood count and TSH (thyroid).',
        ],
      },
      links: [
        { label: { de: 'Haarausfall: Ursachen', en: 'Hair loss: causes' }, path: '/ratgeber/haarausfall-ursachen' },
      ],
    },
    {
      id: 'hautarzt',
      heading: { de: 'Wann die Hautarztpraxis die richtige Adresse ist', en: 'When a dermatologist is the right place' },
      body: {
        de: ['Einige Formen von Haarausfall behandelt die Hautarztpraxis. Das gilt, wenn:'],
        en: ['Some forms of hair loss are treated by a dermatologist. That applies if:'],
      },
      list: {
        de: [
          'runde, kahle Stellen entstehen,',
          'die Kopfhaut gerötet, entzündet oder stark schuppig ist, juckt oder Pusteln hat,',
          'an kahlen Stellen Narben zu sehen sind,',
          'auch Augenbrauen oder Wimpern ausfallen.',
        ],
        en: [
          'round bald patches appear,',
          'the scalp is red, inflamed or very flaky, itches or has pustules,',
          'scars are visible in bald areas,',
          'eyebrows or eyelashes are also falling out.',
        ],
      },
      nachsatz: {
        de: 'Fällt uns so etwas in der Haarsprechstunde auf, bekommen Sie von uns einen kurzen Bericht für die Weiterbehandlung.',
        en: 'If we notice anything like this in the hair consultation, you receive a short report from us for further treatment.',
      },
    },
    {
      id: 'hausarzt',
      heading: { de: 'Hausarztpraxis und Frauenarztpraxis', en: 'Your GP and your gynaecologist' },
      body: {
        de: [
          'Fühlen Sie sich zugleich müde oder krank, kann auch Ihre Hausarztpraxis erste Blutwerte wie Eisen und Schilddrüse bestimmen. Fällt der Haarausfall mit Zyklusstörungen, unreiner Haut, vermehrter Körperbehaarung, einer Geburt oder den Wechseljahren zusammen, ist die Frauenarztpraxis eine gute Ansprechpartnerin.',
        ],
        en: [
          'If you also feel tired or unwell, your GP can measure first blood values such as iron and thyroid. If the hair loss coincides with irregular periods, blemished skin, increased body hair, childbirth or the menopause, your gynaecologist is a good person to talk to.',
        ],
      },
    },
    {
      id: 'wann-eilt',
      heading: { de: 'Wann es eilt', en: 'When it is urgent' },
      body: {
        de: [
          'Gehen Sie zeitnah zur Ärztin oder zum Arzt, wenn Haare in Büscheln ausfallen, kahle Stellen schnell größer werden oder die Kopfhaut schmerzt oder entzündet ist. Verliert ein Kind Haare, ist die Kinderarztpraxis oder die Hautarztpraxis der richtige Weg.',
        ],
        en: [
          'See a doctor promptly if hair falls out in clumps, bald patches grow quickly or the scalp hurts or is inflamed. If a child is losing hair, a paediatrician or a dermatologist is the right place.',
        ],
      },
    },
    {
      id: 'kosten',
      heading: { de: 'Was es kostet', en: 'What it costs' },
      body: {
        de: [
          `Wir sind eine Privatpraxis und rechnen nach der Gebührenordnung für Ärzte (GOÄ) ab. Die Haarsprechstunde mit Untersuchung, Mikroskopie und Blutabnahme und der Termin für Befund und Behandlungsplan kosten zusammen ${caDe(zweiTermineWeg.haare)}, zzgl. Laborkosten für die Blutwerte. Die Kosten nennen wir Ihnen vorher schriftlich.`,
          'Gut zu wissen: Bei Beschwerden übernimmt die gesetzliche Krankenkasse die Abklärung in einer Kassenpraxis. Mittel gegen erblich bedingten Haarausfall und PRP zahlen Sie in der Regel überall selbst.',
        ],
        en: [
          `We are a private practice and bill under the German fee schedule for doctors (GOÄ). The hair consultation with examination, microscopy and blood sample and the appointment for results and treatment plan cost ${caEn(zweiTermineWeg.haare)} together, plus lab costs for the blood tests. We tell you the costs in writing beforehand.`,
          'Good to know: if you have symptoms, statutory health insurance covers the investigation at a practice that bills the insurer. You usually pay for treatments for inherited hair loss and for PRP yourself everywhere.',
        ],
      },
    },
  ],
  sourceIds: ['daeHaarKopfhaut', 's3AndrogenetischeAlopezie', 'goae'],
  lastReviewed: new Date('2026-11-20'),
  bild: {
    src: '/images/praevention/haarbuerste-farn-1600.webp',
    width: 1600,
    height: 1000,
    alt: {
      de: 'Haarbürste aus Holz auf hellem Stein, daneben Farnzweige',
      en: 'Wooden hairbrush on light stone next to fern sprigs',
    },
  },
  related: [
    { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
    { label: { de: 'Haarausfall: Was tun? Alle Möglichkeiten', en: 'Hair loss: what to do? All options' }, path: '/ratgeber/haarausfall-was-tun' },
    { label: { de: 'Haarausfall: Ursachen', en: 'Hair loss: causes' }, path: '/ratgeber/haarausfall-ursachen' },
    { label: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' }, path: '/praevention/haare/prp' },
    { label: { de: 'Welche Blutwerte wofür?', en: 'Which blood values for what?' }, path: '/ratgeber/blutwerte-erklaert' },
  ],
  faq: [
    {
      q: { de: 'Welcher Arzt ist bei Haarausfall zuständig?', en: 'Which doctor deals with hair loss?' },
      a: {
        de: 'Wird das Haar dünner oder fallen seit Wochen mehr Haare aus, hilft eine Ärztin oder ein Arzt, der Kopfhaut und Haare untersucht und die Blutwerte bestimmt. Das tun wir in unserer Haarsprechstunde in Langenfeld, ohne Überweisung. Bei runden kahlen Stellen oder einer entzündeten Kopfhaut ist die Hautarztpraxis richtig.',
        en: 'If your hair is getting thinner or more hair has been falling out for weeks, a doctor who examines scalp and hair and measures the blood values can help. We do this in our hair consultation in Langenfeld, without a referral. For round bald patches or an inflamed scalp, a dermatologist is the right place.',
      },
    },
    {
      q: { de: 'Wachsen die Haare nach einem Infekt wieder?', en: 'Does hair grow back after an infection?' },
      a: {
        de: 'Meist ja. Haarausfall nach Fieber, Geburt oder großer Belastung bessert sich oft innerhalb einiger Monate von selbst. Hält er länger an, lohnt sich eine Abklärung.',
        en: 'Usually yes. Hair loss after fever, childbirth or major stress often improves on its own within a few months. If it lasts longer, it is worth having it checked.',
      },
    },
    {
      q: { de: 'Hilft Biotin gegen Haarausfall?', en: 'Does biotin help against hair loss?' },
      a: {
        de: 'Nur bei einem Mangel, und der ist selten. Vor einer Blutabnahme sollten Sie Biotin drei Tage weglassen, weil es manche Werte verfälscht.',
        en: 'Only if there is a deficiency, and that is rare. Stop biotin three days before blood is taken, because it falsifies some values.',
      },
    },
    {
      q: { de: 'Brauche ich eine Überweisung für die Haarsprechstunde?', en: 'Do I need a referral for the hair consultation?' },
      a: {
        de: 'Nein. Sie können die Haarsprechstunde direkt bei uns buchen. Als Privatpraxis rechnen wir nach GOÄ ab, auch bei gesetzlich Versicherten.',
        en: 'No. You can book the hair consultation directly with us. As a private practice we bill under the GOÄ, also for people with statutory insurance.',
      },
    },
  ],
};
