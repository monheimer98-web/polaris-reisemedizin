/**
 * Schalter für die Seiten „Bluttest nach Thema“ (/bluttest). Eigene Datei ohne
 * Importe, damit Menü, Angebote und Ratgeber ihn lesen können, ohne dass ein
 * Kreis entsteht. Eingeschaltet mit `PUBLIC_LABORPROFILE=an`.
 */
export const laborprofileSichtbar = import.meta.env.PUBLIC_LABORPROFILE === 'an';

/** Verweis auf die Übersicht, nur bei eingeschaltetem Schalter. */
export const bluttestVerweis = laborprofileSichtbar
  ? [{ label: { de: 'Bluttest nach Thema: welche Werte wofür', en: 'Blood tests by topic: which values for what' }, path: '/bluttest' }]
  : [];
