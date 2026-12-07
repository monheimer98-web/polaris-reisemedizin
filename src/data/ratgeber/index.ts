/**
 * Ratgeber-Bereich (/ratgeber): eigene Ratgeberseiten (ClinicalPage, dynamische
 * Route /ratgeber/[slug]) plus Verweise auf bestehende Ratgeber-Seiten.
 */
import type { ClinicalPage, Localized } from '../types';
import { kostenErstattungGuide } from './kosten-erstattung';
import { wannImpfenGuide } from './wann-impfen';
import { gelbfieberKostenGuide, gelbfieberKostenSummary } from './gelbfieber-kosten';
import { tollwutImpfungGuide, tollwutImpfungSummary } from './tollwut-impfung';
import { malariaRezeptGuide, malariaRezeptSummary } from './malaria-rezept';
import { grossesBlutbildGuide, grossesBlutbildSummary } from './grosses-blutbild-kosten';
import { vitaminTestGuide, vitaminTestSummary } from './vitamin-d-test-beim-arzt';
import { blutwerteGuide, blutwerteSummary } from './blutwerte-erklaert';
import { blutAbnehmenGuide, blutAbnehmenSummary } from './blut-abnehmen-lassen';
import { lipoproteinAGuide, lipoproteinASummary } from './lipoprotein-a';
import { ferritinGuide, ferritinSummary } from './ferritin-eisenmangel';
import { tshGuide, tshSummary } from './schilddruesenwert-tsh';
import { blutfetteGuide, blutfetteSummary } from './cholesterin-blutfette';
import { hba1cGuide, hba1cSummary } from './langzeitzucker-hba1c';
import { terminart } from './werte-bausteine';
import { haarausfallUrsachenGuide, haarausfallUrsachenSummary } from './haarausfall-ursachen';
import { haarausfallArztGuide, haarausfallArztSummary } from './haarausfall-welcher-arzt';
import { haarausfallWasTunGuide, haarausfallWasTunSummary } from './haarausfall-was-tun';
import { haarausfallFrauenGuide, haarausfallFrauenSummary } from './haarausfall-frauen';
import { nuechternGuide, nuechternSummary } from './blutabnahme-nuechtern';
import { preventionOffers } from '../praevention/index';
import { haarKnoepfe } from '../praevention/haare-einstieg';

/** Die Haarausfall-Ratgeber verweisen auf die Haarsprechstunde; ohne sie gibt es sie nicht. */
const hatHaare = preventionOffers.some((o) => o.slug === 'haare');

export interface Guide {
  /** URL-Slug unter /ratgeber/ (DE und EN gleich). */
  slug: string;
  summary: Localized;
  page: ClinicalPage;
  /** Ratgeber des Bereichs „Prävention": Salbei, Bereichsnavigation, eigene Terminseite. */
  area?: 'praevention';
  /** Terminart-ID, die der Buchungsknopf vorbelegt (`?art=`). */
  bookingType?: string;
  /** Eigener Text für den Buchungsknopf. */
  bookingLabel?: Localized;
  /** Zweiter, ruhiger Weg neben dem Hauptknopf (Textlink), z. B. das Erstgespräch. */
  secondaryBooking?: { type: string; label: Localized };
  /** Seite über einen einzelnen Blutwert: Name und Satz für die strukturierten Daten (`about` = MedicalTest). */
  test?: { name: Localized; description: Localized };
}

export const guides: Guide[] = [
  {
    slug: 'reiseimpfung-kosten-krankenkasse',
    summary: {
      de: 'Woraus sich die Kosten zusammensetzen, was Impfstoffe kosten und wann Kasse, Privatversicherung oder Arbeitgeber zahlen.',
      en: 'What the costs consist of, what vaccines cost and when insurers or employers pay.',
    },
    page: kostenErstattungGuide,
  },
  {
    slug: 'wann-vor-der-reise-impfen',
    summary: {
      de: 'Ideale Vorlaufzeit, Impfschemata im Überblick und was auch kurz vor der Abreise noch sinnvoll ist.',
      en: 'Ideal lead time, vaccination schedules at a glance and what still makes sense shortly before departure.',
    },
    page: wannImpfenGuide,
  },
  {
    slug: 'gelbfieberimpfung-kosten',
    summary: gelbfieberKostenSummary,
    page: gelbfieberKostenGuide,
  },
  {
    slug: 'tollwutimpfung-vor-der-reise',
    summary: tollwutImpfungSummary,
    page: tollwutImpfungGuide,
  },
  {
    slug: 'malaria-tabletten-rezept',
    summary: malariaRezeptSummary,
    page: malariaRezeptGuide,
  },
  {
    slug: 'blut-abnehmen-lassen',
    summary: blutAbnehmenSummary,
    page: blutAbnehmenGuide,
    area: 'praevention',
    bookingType: 'pv-e2',
  },
  {
    slug: 'blutabnahme-nuechtern',
    summary: nuechternSummary,
    page: nuechternGuide,
    area: 'praevention',
    bookingType: 'pv-e2',
  },
  {
    slug: 'grosses-blutbild-kosten',
    summary: grossesBlutbildSummary,
    page: grossesBlutbildGuide,
    area: 'praevention',
    bookingType: 'pv-e2',
  },
  {
    slug: 'vitamin-d-test-beim-arzt',
    summary: vitaminTestSummary,
    page: vitaminTestGuide,
    area: 'praevention',
    bookingType: 'pv-e2',
  },
  {
    slug: 'blutwerte-erklaert',
    summary: blutwerteSummary,
    page: blutwerteGuide,
    area: 'praevention',
    bookingType: 'pv-e2',
  },
  // Ratgeberreihe zu einzelnen Blutwerten (04.12.2026). Terminart aus den Angebotsdaten:
  // Werte fürs Herz führen in den Gesundheitscheck, die übrigen in den Laborwerte-Check.
  {
    slug: 'lipoprotein-a',
    summary: lipoproteinASummary,
    page: lipoproteinAGuide,
    area: 'praevention',
    bookingType: terminart('gesundheitscheck'),
    test: { name: { de: 'Lipoprotein(a)', en: 'Lipoprotein(a)' }, description: lipoproteinASummary },
  },
  {
    slug: 'ferritin-eisenmangel',
    summary: ferritinSummary,
    page: ferritinGuide,
    area: 'praevention',
    bookingType: terminart('laborwerte-check'),
    test: { name: { de: 'Ferritin (Eisenspeicher)', en: 'Ferritin (iron stores)' }, description: ferritinSummary },
  },
  {
    slug: 'schilddruesenwert-tsh',
    summary: tshSummary,
    page: tshGuide,
    area: 'praevention',
    bookingType: terminart('laborwerte-check'),
    test: { name: { de: 'Schilddrüsenwert TSH', en: 'Thyroid value TSH' }, description: tshSummary },
  },
  {
    slug: 'cholesterin-blutfette',
    summary: blutfetteSummary,
    page: blutfetteGuide,
    area: 'praevention',
    bookingType: terminart('gesundheitscheck'),
    test: { name: { de: 'Cholesterin und Blutfette', en: 'Cholesterol and blood lipids' }, description: blutfetteSummary },
  },
  {
    slug: 'langzeitzucker-hba1c',
    summary: hba1cSummary,
    page: hba1cGuide,
    area: 'praevention',
    bookingType: terminart('laborwerte-check'),
    test: { name: { de: 'Langzeitzucker HbA1c', en: 'Long-term blood sugar HbA1c' }, description: hba1cSummary },
  },
  ...(hatHaare
    ? [
        {
          slug: 'haarausfall-was-tun',
          summary: haarausfallWasTunSummary,
          page: haarausfallWasTunGuide,
          area: 'praevention' as const,
          bookingType: haarKnoepfe.sprechstunde.art,
          bookingLabel: haarKnoepfe.sprechstunde.label,
          secondaryBooking: { type: haarKnoepfe.erstgespraech.art, label: haarKnoepfe.erstgespraech.label },
        },
        {
          slug: 'haarausfall-ursachen',
          summary: haarausfallUrsachenSummary,
          page: haarausfallUrsachenGuide,
          area: 'praevention' as const,
          bookingType: haarKnoepfe.sprechstunde.art,
          bookingLabel: haarKnoepfe.sprechstunde.label,
          secondaryBooking: { type: haarKnoepfe.erstgespraech.art, label: haarKnoepfe.erstgespraech.label },
        },
        {
          slug: 'haarausfall-frauen',
          summary: haarausfallFrauenSummary,
          page: haarausfallFrauenGuide,
          area: 'praevention' as const,
          bookingType: haarKnoepfe.sprechstunde.art,
          bookingLabel: haarKnoepfe.sprechstunde.label,
          secondaryBooking: { type: haarKnoepfe.erstgespraech.art, label: haarKnoepfe.erstgespraech.label },
        },
        {
          slug: 'haarausfall-welcher-arzt',
          summary: haarausfallArztSummary,
          page: haarausfallArztGuide,
          area: 'praevention' as const,
          bookingType: haarKnoepfe.sprechstunde.art,
          bookingLabel: haarKnoepfe.sprechstunde.label,
          secondaryBooking: { type: haarKnoepfe.erstgespraech.art, label: haarKnoepfe.erstgespraech.label },
        },
      ]
    : []),
];

/** Bestehende Seiten, die thematisch in den Ratgeber gehören. */
export const weitereRatgeber: { title: Localized; summary: Localized; path: string }[] = [
  {
    title: { de: 'Reisetipps', en: 'Travel tips' },
    summary: { de: 'Mückenschutz, Essen und Trinken, Sonne und Hitze, Gesundheit nach der Rückkehr.', en: 'Mosquito protection, food and drink, sun and heat, health after your return.' },
    path: '/reisetipps',
  },
  {
    title: { de: 'Reiseapotheke', en: 'Travel health kit' },
    summary: { de: 'Was in die Reiseapotheke gehört – als Checkliste zum Ausdrucken.', en: 'What belongs in your travel health kit – as a printable checklist.' },
    path: '/reiseapotheke',
  },
  {
    title: { de: 'Risikogebiete', en: 'Risk areas' },
    summary: { de: 'Wo Gelbfieber und FSME vorkommen und welche Länder einen Impfnachweis verlangen.', en: 'Where yellow fever and TBE occur and which countries require proof of vaccination.' },
    path: '/risikogebiete',
  },
  {
    title: { de: 'Fragen & Antworten', en: 'FAQ' },
    summary: { de: 'Die häufigsten Fragen zu Beratung, Impfung, Kosten und Ablauf.', en: 'The most frequent questions about consultation, vaccination, costs and procedure.' },
    path: '/faq',
  },
];
