/**
 * Ratgeber „Haarausfall bei Frauen“ (DE/EN), Bereich Prävention. Antwort auf
 * Suchen wie „haarausfall frauen ursachen“, „haarausfall frau was tun“,
 * „haarausfall nach schwangerschaft“, „haarausfall wechseljahre“. Stufe 2 des
 * Website-Umbaus (05.12.2026, Nicki: mehr Infomaterial). Die medizinischen
 * Aussagen stammen aus dem Ratgeber „Haarausfall: Ursachen“ und der Seite
 * Haarsprechstunde und sind hier für Frauen zusammengestellt. Vor
 * Veröffentlichung ärztlich gegenlesen. Sprachregeln wie auf den Haar-Seiten:
 * keine Arzneimittel- oder Wirkstoffnamen, keine Wirkversprechen.
 */
import type { ClinicalPage, Localized } from '../types';
import { zweiTermineWeg, laborCa, caDe, caEn, zzglLaborDe, zzglLaborEn } from '../praevention/preise';

/** Kurzbeschreibung für die Ratgeber-Übersicht. */
export const haarausfallFrauenSummary: Localized = {
  de: 'Breiterer Scheitel, Haarausfall nach der Geburt oder in den Wechseljahren: was bei Frauen häufig dahintersteckt, welche Blutwerte helfen und was Sie tun können.',
  en: 'A wider parting, hair loss after childbirth or during menopause: what is often behind it in women, which blood values help and what you can do.',
};

export const haarausfallFrauenGuide: ClinicalPage = {
  meta: {
    title: {
      de: 'Haarausfall bei Frauen: Ursachen, Blutwerte und was hilft',
      en: 'Hair loss in women: causes, blood values and what helps',
    },
    description: {
      de: 'Haarausfall bei Frauen: breiter Scheitel, nach Geburt oder in den Wechseljahren. Häufige Ursachen, sinnvolle Blutwerte und die Haarsprechstunde in Langenfeld.',
      en: 'Hair loss in women: a wider parting, after childbirth or during menopause. Common causes, useful blood values and the hair consultation in Langenfeld.',
    },
    eyebrow: { de: 'Ratgeber Prävention', en: 'Prevention guide' },
    lead: {
      de: 'Bis zu 40 von 100 Frauen bemerken im Laufe ihres Lebens, dass ihr Haar dünner wird. Meist lässt sich eine Ursache finden, und bei Frauen spielen Eisenmangel und die Schilddrüse häufiger eine Rolle als bei Männern. Hier lesen Sie, woran es liegen kann und wie die Abklärung abläuft.',
      en: 'Up to 40 in 100 women notice over the course of their lives that their hair is getting thinner. In most cases a cause can be found, and in women iron deficiency and the thyroid play a role more often than in men. Here you can read what may be behind it and how it is assessed.',
    },
  },
  sections: [
    {
      id: 'muster',
      heading: { de: 'Woran Sie die Form erkennen', en: 'How to recognise the type' },
      body: {
        de: ['Wie das Haar ausfällt, gibt einen ersten Hinweis auf die Ursache:'],
        en: ['The way hair is lost gives a first clue to the cause:'],
      },
      punkte: [
        {
          titel: { de: 'Der Scheitel wird breiter', en: 'The parting gets wider' },
          text: {
            de: 'Das spricht für erblich bedingten Haarausfall, die häufigste Form. Bei Frauen wird meist der Scheitel breiter, der vordere Haaransatz bleibt oft erhalten. Es geht langsam, über Jahre. Je früher man beginnt, desto mehr eigenes Haar ist noch da.',
            en: 'This points to inherited hair loss, the most common form. In women the parting usually widens while the front hairline is often preserved. It progresses slowly, over years. The earlier you start, the more of your own hair is still there.',
          },
        },
        {
          titel: { de: 'Plötzlich fallen überall mehr Haare aus', en: 'Suddenly more hair falls out everywhere' },
          text: {
            de: 'Zwei bis drei Monate nach einem Auslöser fallen viele Haare aus, gleichmäßig auf dem ganzen Kopf. Typische Auslöser sind eine Geburt, hohes Fieber oder eine schwere Infektion, eine Operation, eine starke Gewichtsabnahme, großer seelischer Druck oder das Absetzen der Pille. Das Haar wächst meist von selbst nach, innerhalb einiger Monate.',
            en: 'Two to three months after a trigger, a lot of hair falls out, evenly across the whole head. Typical triggers are childbirth, high fever or a severe infection, an operation, major weight loss, great emotional pressure or stopping the pill. The hair usually grows back by itself within a few months.',
          },
        },
        {
          titel: { de: 'Runde, kahle Stellen', en: 'Round bald patches' },
          text: {
            de: 'Beim kreisrunden Haarausfall entstehen plötzlich runde, kahle Stellen, oft so groß wie eine Münze. Diese Form behandelt die Hautarztpraxis.',
            en: 'In patchy hair loss, round bald patches appear suddenly, often the size of a coin. This form is treated by a dermatologist.',
          },
        },
      ],
      links: [{ label: { de: 'Alle Ursachen im Überblick', en: 'All causes at a glance' }, path: '/ratgeber/haarausfall-ursachen' }],
    },
    {
      id: 'ursachen-frauen',
      heading: { de: 'Was bei Frauen häufig dahintersteckt', en: 'What is often behind it in women' },
      body: { de: [], en: [] },
      punkte: [
        {
          titel: { de: 'Eisenmangel', en: 'Iron deficiency' },
          text: {
            de: 'Vor allem bei starker Regelblutung, bei pflanzlicher Ernährung oder nach Blutverlust. Der Eisenspeicher lässt sich mit dem Ferritin-Wert bestimmen.',
            en: 'Especially with heavy periods, a plant-based diet or after blood loss. The iron stores can be measured with the ferritin value.',
          },
          link: { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
        },
        {
          titel: { de: 'Schilddrüse', en: 'Thyroid' },
          text: {
            de: 'Eine Über- oder Unterfunktion der Schilddrüse kann Haarausfall auslösen. Das lässt sich messen und behandeln.',
            en: 'An overactive or underactive thyroid can trigger hair loss. This can be measured and treated.',
          },
          link: { label: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, path: '/ratgeber/schilddruesenwert-tsh' },
        },
        {
          titel: { de: 'Hormone', en: 'Hormones' },
          text: {
            de: 'Treten zum Haarausfall Zyklusstörungen, unreine Haut oder mehr Haare am Kinn auf, kann ein Überschuss an männlichen Hormonen dahinterstecken. Dann können weitere Hormonwerte sinnvoll sein.',
            en: 'If the hair loss comes with irregular periods, blemished skin or more hair on the chin, an excess of male hormones may be behind it. Further hormone values can then be useful.',
          },
        },
        {
          titel: { de: 'Geburt und Wechseljahre', en: 'Childbirth and menopause' },
          text: {
            de: 'Nach einer Geburt und in den Wechseljahren verändert sich das Haar oft. Nach einer Geburt erholt es sich meist von allein.',
            en: 'After childbirth and during menopause, hair often changes. After childbirth it usually recovers by itself.',
          },
        },
        {
          titel: { de: 'Frisur und Pflege', en: 'Hairstyle and care' },
          text: {
            de: 'Straffe Zöpfe, Dutts, Haarverlängerungen oder häufiges Glätten mit großer Hitze können vor allem am Haaransatz zu Haarausfall führen.',
            en: 'Tight braids, buns, hair extensions or frequent straightening with high heat can lead to hair loss, especially at the hairline.',
          },
        },
      ],
      callout: {
        variant: 'info',
        title: { de: 'Medikamente', en: 'Medication' },
        text: {
          de: 'Auch einige Medikamente können Haarausfall auslösen. Setzen Sie ein Medikament nie eigenmächtig ab; sprechen Sie mit der Ärztin oder dem Arzt, die oder der es verordnet hat.',
          en: 'Some medicines can also trigger hair loss. Never stop a medicine on your own; talk to the doctor who prescribed it.',
        },
      },
    },
    {
      id: 'selbst-tun',
      heading: { de: 'Was Sie selbst tun können', en: 'What you can do yourself' },
      body: { de: [], en: [] },
      list: {
        de: [
          'Sanft pflegen: milde Haarwäsche, nicht zu heiß föhnen, keine straffen Frisuren, nasses Haar nur vorsichtig kämmen.',
          'Ausgewogen essen und keine sehr strengen Diäten. Genug Eiweiß und Eisen sind wichtig für das Haar.',
          'Eisen und Vitamine nur nach einer Messung nehmen. Bei einem Mangel lohnt sich der Ausgleich; ohne Mangel helfen die Mittel dem Haar nicht.',
          'Fotos machen: Ein Foto vom Scheitel und vom Haaransatz alle paar Monate, immer im gleichen Licht, zeigt besser als der Spiegel, ob sich etwas verändert.',
        ],
        en: [
          'Gentle care: mild shampoo, not too hot when blow-drying, no tight hairstyles, comb wet hair carefully.',
          'Eat a balanced diet and avoid very strict diets. Enough protein and iron are important for the hair.',
          'Only take iron and vitamins after a test. If there is a deficiency, correcting it is worthwhile; without a deficiency these products do not help the hair.',
          'Take photos: a photo of the parting and the hairline every few months, always in the same light, shows better than the mirror whether anything is changing.',
        ],
      },
    },
    {
      id: 'abklaerung',
      heading: { de: 'So klären wir Haarausfall ab', en: 'How we assess hair loss' },
      body: {
        de: [
          'In unserer Haarsprechstunde in Langenfeld nehmen wir uns etwa 30 Minuten Zeit: Gespräch, Untersuchung von Kopfhaut, Haaren und Nägeln mit dem Auflichtmikroskop, Fotos für den späteren Vergleich und eine Blutabnahme. Meist bestimmen wir Ferritin, kleines Blutbild und den Schilddrüsenwert TSH.',
          'Rund eine Woche später besprechen wir den Befund mit Ihnen. Sie erhalten einen schriftlichen Behandlungsplan: welche Form von Haarausfall vorliegt, was die Blutwerte zeigen und was wir Ihnen empfehlen.',
          `Die Haarsprechstunde und der Termin für Befund und Behandlungsplan kosten zusammen ${caDe(zweiTermineWeg.haare)}, ${zzglLaborDe(laborCa.haare)}. Eine Überweisung brauchen Sie nicht.`,
        ],
        en: [
          'In our hair consultation in Langenfeld we take about 30 minutes: a conversation, examination of scalp, hair and nails with a dermatoscope, photos for later comparison and a blood sample. We usually measure ferritin, a basic blood count and the thyroid value TSH.',
          'About a week later we discuss the findings with you. You receive a written treatment plan: which type of hair loss you have, what the blood values show and what we recommend.',
          `The hair consultation and the appointment for results and treatment plan together cost ${caEn(zweiTermineWeg.haare)}, ${zzglLaborEn(laborCa.haare)}. You do not need a referral.`,
        ],
      },
      links: [
        { label: { de: 'Zur Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
        { label: { de: 'Haarausfall: Was tun?', en: 'Hair loss: what to do?' }, path: '/ratgeber/haarausfall-was-tun' },
      ],
    },
    {
      id: 'wann-eilt',
      heading: { de: 'Wann Sie bald zur Ärztin oder zum Arzt gehen', en: 'When to see a doctor soon' },
      body: {
        de: [
          'Gehen Sie zeitnah zur Ärztin oder zum Arzt, wenn Haare in Büscheln ausfallen, kahle Stellen entstehen oder schnell größer werden oder die Kopfhaut schmerzt, stark schuppt oder entzündet ist.',
        ],
        en: [
          'See a doctor promptly if hair falls out in clumps, bald patches appear or grow quickly, or the scalp hurts, is very flaky or inflamed.',
        ],
      },
    },
  ],
  sourceIds: ['s3AndrogenetischeAlopezie', 'daeHaarKopfhaut', 'gesundBundHaarausfall', 'akdaeBiotin', 'goae'],
  lastReviewed: new Date('2026-12-05'),
  bild: {
    src: '/images/praevention/haar-1600.webp',
    width: 1600,
    height: 2000,
    alt: {
      de: 'Langes, glattes Haar von hinten über einer weißen Bluse',
      en: 'Long, straight hair seen from behind over a white blouse',
    },
  },
  related: [
    { label: { de: 'Haarsprechstunde', en: 'Hair consultation' }, path: '/praevention/haare' },
    { label: { de: 'Haarausfall: Ursachen', en: 'Hair loss: causes' }, path: '/ratgeber/haarausfall-ursachen' },
    { label: { de: 'Haarausfall: zu welchem Arzt?', en: 'Hair loss: which doctor to see?' }, path: '/ratgeber/haarausfall-welcher-arzt' },
    { label: { de: 'Ferritin und Eisenmangel', en: 'Ferritin and iron deficiency' }, path: '/ratgeber/ferritin-eisenmangel' },
    { label: { de: 'PRP bei Haarausfall', en: 'PRP for hair loss' }, path: '/praevention/haare/prp' },
  ],
  faq: [
    {
      q: { de: 'Ist Haarausfall bei Frauen anders als bei Männern?', en: 'Is hair loss different in women and men?' },
      a: {
        de: 'Die Ursachen sind ähnlich, das Muster ist oft anders. Bei Frauen wird meist der Scheitel breiter, und Eisenmangel und die Schilddrüse spielen häufiger eine Rolle. Dazu kommen Hormone, eine Geburt und die Wechseljahre.',
        en: 'The causes are similar, the pattern is often different. In women the parting usually widens, and iron deficiency and the thyroid play a role more often. Hormones, childbirth and menopause come on top.',
      },
    },
    {
      q: { de: 'Wächst das Haar nach einer Geburt wieder nach?', en: 'Does hair grow back after childbirth?' },
      a: {
        de: 'Meist ja. Haarausfall nach einer Geburt bessert sich oft innerhalb einiger Monate von selbst. Hält er länger an, lohnt sich eine Abklärung.',
        en: 'Usually yes. Hair loss after childbirth often improves by itself within a few months. If it lasts longer, it is worth having it assessed.',
      },
    },
    {
      q: { de: 'Welche Blutwerte sind bei Haarausfall sinnvoll?', en: 'Which blood values make sense for hair loss?' },
      a: {
        de: 'Häufig hilfreich sind das Ferritin (Eisenspeicher), das kleine Blutbild und der Schilddrüsenwert TSH. Welche Werte bei Ihnen etwas aussagen, klären wir im Gespräch.',
        en: 'Ferritin (iron stores), a basic blood count and the thyroid value TSH are often helpful. Which values are informative for you is something we clarify in a conversation.',
      },
    },
    {
      q: { de: 'Helfen Biotin oder Haarvitamine?', en: 'Do biotin or hair vitamins help?' },
      a: {
        de: 'Nur wenn ein Mangel besteht, und der ist selten. Biotin kann außerdem Laborwerte verfälschen. Lassen Sie es drei Tage vor einer Blutabnahme weg.',
        en: 'Only if there is a deficiency, and that is rare. Biotin can also falsify lab values. Leave it out for three days before a blood sample.',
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
