// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import { SITE_URL } from './src/config/site';

// Pfade der Themenwelt Prävention (Unterpfad und ihre Ratgeber).
const PRAEVENTION_URL = /\/(en\/)?(praevention(\/|$)|ratgeber\/(blut-abnehmen-lassen|lipoprotein-a|ferritin-eisenmangel|schilddruesenwert-tsh|cholesterin-blutfette|langzeitzucker-hba1c|blutwerte-erklaert|grosses-blutbild-kosten|vitamin-d-test-beim-arzt|haarausfall-was-tun|haarausfall-ursachen|haarausfall-welcher-arzt)\/)/;

// Deployment-Ziel über Umgebungsvariablen steuerbar, ohne Code zu ändern:
// - Standard (lokaler Build / Custom-Domain): Root-Pfad „/" + echte Domain.
// - GitHub-Pages-Projekt-Vorschau: der Deploy-Workflow setzt PUBLIC_BASE_PATH
//   („/polaris-reisemedizin/"), PUBLIC_SITE_URL („https://<user>.github.io")
//   und PUBLIC_NOINDEX=true (vgl. SEO.astro), damit Links, Assets, Canonical/
//   Sitemap unter dem Unterpfad stimmen und die Vorschau nicht indexiert wird.
const site = process.env.PUBLIC_SITE_URL ?? SITE_URL;
const base = process.env.PUBLIC_BASE_PATH ?? '/';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  // German is the default and served unprefixed (/), English under /en/.
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'de',
        locales: {
          de: 'de',
          en: 'en',
        },
      },
      // Eigener Abschnitt für die Themenwelt Prävention (sitemap-praevention-0.xml),
      // damit sie in der Search Console getrennt auswertbar ist und ein späterer
      // Umzug auf eine eigene Adresse sauber abgegrenzt bleibt.
      // Zielseite der Haar-Anzeigen (noindex) gehört nicht in die Sitemap.
      filter: (seite) => !/\/praevention\/haarausfall-abklaeren\/?$/.test(seite),
      chunks: {
        praevention: (item) => (PRAEVENTION_URL.test(item.url) ? item : undefined),
      },
    }),
  ],
});
