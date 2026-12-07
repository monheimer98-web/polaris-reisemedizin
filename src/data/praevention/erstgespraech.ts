/**
 * Schalter für das neue „Erstgespräch“ der Prävention (Terminart `pv-erst`, 15 Minuten, nur Gespräch,
 * ca. 20 €). Texte und Knöpfe dafür stehen fertig auf der Website, erscheinen aber erst, wenn die
 * Leitsitzung die Buchung freigeschaltet hat und mit `PUBLIC_ERSTGESPRAECH=an` baut.
 * Eigene Datei ohne Importe aus dem Bereich, damit Angebote, Seiten und Bausteine ihn ohne Kreis lesen.
 */
import type { Localized } from '../types';

export const erstgespraechSichtbar = import.meta.env.PUBLIC_ERSTGESPRAECH === 'an';

/** Terminart in der Praxissoftware. */
export const ERSTGESPRAECH_ART = 'pv-erst';

export const erstgespraechName: Localized = { de: 'Erstgespräch', en: 'First conversation' };

/** Knopfbeschriftung. */
export const erstgespraechKnopf: Localized = { de: 'Erstgespräch buchen', en: 'Book the first conversation' };
