#!/usr/bin/env node
/**
 * Meldet geänderte Adressen an IndexNow (Bing, darüber auch DuckDuckGo, Ecosia
 * und die Websuche von ChatGPT und Copilot). Google nimmt daran nicht teil.
 *
 * Anlass (Sichtbarkeit, 04.12.2026): Bing kannte am 04.12. keine einzige Seite
 * der Prävention, obwohl sie seit dem 20.11. live sind. IndexNow braucht kein
 * Konto: Der Schlüssel liegt als Textdatei im Wurzelverzeichnis der Website
 * (public/0f72530fc553f618cb885dda4bb55f9e.txt) und beweist, dass die Meldung von uns kommt.
 *
 * Aufruf NACH dem Veröffentlichen, wenn die Schlüsseldatei live erreichbar ist:
 *   node scripts/indexnow.mjs            zeigt nur, was gemeldet würde
 *   node scripts/indexnow.mjs --senden   meldet die Seiten der Prävention
 *   node scripts/indexnow.mjs --senden --alle   meldet alle Seiten
 * Liest die Adressen aus dist/sitemap-*.xml (vorher `npm run build`).
 */
import { readFileSync, readdirSync } from 'node:fs';

const HOST = 'www.polaris-reisemedizin.de';
const KEY = '0f72530fc553f618cb885dda4bb55f9e';
const senden = process.argv.includes('--senden');
const alle = process.argv.includes('--alle');

const dateien = readdirSync('dist').filter((f) => /^sitemap-.*\.xml$/.test(f) && f !== 'sitemap-index.xml' && (alle || f.startsWith('sitemap-praevention')));
const urlList = [...new Set(dateien.flatMap((f) => [...readFileSync(`dist/${f}`, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])))].filter((u) => new URL(u).host === HOST);

if (!urlList.length) {
  console.error('Keine Adressen gefunden. Erst `npm run build` ausführen.');
  process.exit(1);
}
console.log(`${urlList.length} Adressen aus ${dateien.join(', ')}`);
if (!senden) {
  urlList.forEach((u) => console.log('  ' + u));
  console.log('Nichts gesendet. Mit --senden wird gemeldet.');
  process.exit(0);
}

const schluessel = await fetch(`https://${HOST}/${KEY}.txt`);
if (!schluessel.ok || (await schluessel.text()).trim() !== KEY) {
  console.error('Die Schlüsseldatei ist live nicht erreichbar. Erst veröffentlichen, dann melden.');
  process.exit(1);
}
const antwort = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow antwortet: ${antwort.status} ${antwort.statusText}`);
process.exit(antwort.ok ? 0 : 1);
