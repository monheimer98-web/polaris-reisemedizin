# Gestaltungs- und Sprachregeln der Polaris-Website (Stand 05.12.2026)

Polaris ist eine gut betreuende Privatpraxis. Die Website soll so wirken: ruhig,
sorgfältig, konkret. Die Marke bleibt (Leitstern, Petrol, Salbei, Gold, Fraunces
und Inter). Geändert wird, wie die Bausteine eingesetzt werden. Die Klassen des
ruhigen Systems beginnen mit `q-` und stehen in `src/styles/global.css`.

## Wo was liegt (seit Stufe 2 gelten die Regeln auf allen Seiten)

- **Startseite:** `components/q/Startseite.astro`, Texte in `data/start.ts`.
- **Angebote der Prävention:** `layouts/LeistungLayout.astro` mit Foto und
  mitlaufender Merkliste; ein Angebot bekommt sie über das Feld `ruhig`
  (`data/praevention/types.ts`). Inhalt: `components/q/AngebotInhalt.astro`.
- **Alle übrigen Fachseiten** (Leistungen, Krankheitsbilder, Reiseziele, Ratgeber,
  Ausland): `layouts/ContentLayout.astro`. Ein Foto im Kopf über die Eigenschaft
  `kopfbild`. Abschnitte: `<section class="q-abschnitt">` mit `.rich-text`.
- **Übersichten:** `components/PageHero.astro` als Kopf, Einträge über
  `components/OverviewCard.astro` (Linie, Überschrift, Text, Link; kein Symbol).
- **Abschluss:** `components/CTA.astro` (mit Buchungslogik) oder
  `components/q/Abschluss.astro`.
- **Hinweise:** `components/Callout.astro` (linke Linie). **Fragen:** `q-fragen`.
- Schatten und große Rundungen sind an der Wurzel abgeschaltet (`@theme` in
  `global.css`); neue Bausteine brauchen keine eigenen Schatten.

## Gestaltung

1. **Ein ruhiger Kopf.** Creme, keine Verläufe, kein Sternenfeld, kein Zierstern.
   Links Überschrift und zwei bis drei Sätze, rechts ein echtes Foto.
2. **Ein Hauptknopf je Bildschirm.** Gefüllt in der Farbe des Bereichs
   (`q-btn`), der zweite Weg ist ein Textlink (`q-link`). Der goldene Knopf
   (`q-btn-hell`) steht nur auf dem dunklen Abschlussband.
3. **Linien statt Kästen.** Abschnitte trennt Weißraum und eine feine Linie
   (`q-abschnitt`). Keine Karten mit Schatten, keine Pillen, keine Symbole in
   farbigen Quadraten. Hinweise haben eine linke Linie (`q-hinweis`).
   Zwei bewusste Flächen (05.12.2026, Wunsch Nicki): Die **Prävention ist
   salbeigrün hinterlegt** (`#e1ebdd`), wo sie neben der Reisemedizin steht:
   Reiter oben, Bereichswahl im Kopf der Startseite, Band im Menü „Leistungen“,
   Sprungmarke und Band auf /leistungen. **Angebotskacheln** der Prävention
   (`OverviewCard` mit `kachel`): weiße Fläche, feiner Rand, kein Schatten, der
   Preis als Fuß unter einer feinen Linie, 13 px in `#5a6b6a`.
4. **Schrift.** Überschriften in Fraunces, Stärke 500 (`q-h1`, `q-h2`, `q-h3`),
   Lesetext 17 px mit 1,75 Zeilenhöhe und höchstens rund 70 Zeichen je Zeile
   (`q-text`). Eine kleine Zeile über der Hauptüberschrift (`q-kicker`), ohne
   Großbuchstaben und ohne Zierlinie. Nichts fett hervorheben, was keine
   Überschrift ist.
5. **Gold nur als Akzent:** Ziffern im Ablauf, Linie am Hinweis, Knopf auf
   dunklem Grund. Keine goldenen Flächen.
6. **Fotos.** Echt, Tageslicht, ruhig; kein Gesicht zusammen mit einer
   Krankheit, keine Schrift, keine Marken. Im Kopf Hochformat 4:5 (am Handy
   16:10), im Text 3:2. Kleine Rundung, kein Schatten. Jede Datei steht mit
   Quelle und Lizenz in `public/images/CREDITS.md`.
7. **„Auf einen Blick“** steht auf jeder Leistungsseite: für wen, Termine und
   Dauer, was man mitnimmt, wer betreut, Kosten. Am Bildschirm läuft es rechts
   mit, am Handy steht es unter dem Kopf.
8. **Preise** stehen sachlich an zwei Stellen: in „Auf einen Blick“ und im
   Abschnitt „Kosten“ (dazu einmal in den Fragen). Nie im Kopf, nie als
   Blickfang. Beträge kommen nur aus `src/data/praevention/preise.ts`;
   Laborkosten nur über `zzglLaborDe`/`zzglLaborEn` mit `laborCa`: bei festen
   Paketen „zzgl. Laborkosten (ca. X €)“, bei freier Auswahl „Betrag vorab auf Anfrage“.
9. **Ablauf** als nummerierte Zeilen (`q-schritte`), **Fragen** als aufklappbare
   Zeilen (`q-fragen`), weiterführende Seiten in zwei kurzen Gruppen statt
   einer langen Liste.
10. **Abschluss.** Ein dunkles Band ohne Verlauf mit einem Satz, dem Knopf und
    der Telefonnummer (`components/q/Abschluss.astro`).

## Sprache

1. Sagen, was wir tun, in ganzen Sätzen und mit Zahlen: Dauer des Termins,
   was untersucht wird, was man schriftlich mitnimmt.
2. Jede Seite beantwortet: Für wen? Was passiert im Termin? Wer behandelt?
   Was bekomme ich mit? Was kostet es? Wie komme ich hin?
3. Positiv formulieren. Keine Abschnitte darüber, was wir nicht anbieten.
   Echte Grenzen kurz und mit Lösung („Dann bekommen Sie einen Bericht für die
   Weiterbehandlung“).
4. Keine Werbesprache, keine Superlative, keine Heilversprechen, kein
   Vorher-Nachher. Keine Marken- und Wirkstoffnamen. „Arzt“ und „ärztliches
   Team“, nie „Facharzt“. Keine „Eröffnung“, kein Eröffnungsdatum.
5. Überschriften nennen, wonach Menschen suchen (Leistung und Ort), nicht
   den internen Namen eines Angebots. Der Name des Termins steht im Text.
6. Aufzählungen nur für echte Listen. Erklärungen stehen als Absatz oder als
   Unterpunkt mit kleiner Überschrift.

## Auffindbarkeit (je Seite)

- Titel: Leistung, Ort, ein Nutzen, „| Polaris“ (`src/data/seoTitles.ts`).
- Eine Hauptüberschrift mit Leistung und Ort; Zwischenüberschriften als Antwort
  auf eine Frage.
- Ortsbezug einmal als echter Absatz (Anfahrt aus Monheim, Hilden, Düsseldorfer
  Süden). Eigene Seiten je Stadt nur für die fünf Nachbarstädte der Reisemedizin
  (`data/staedte.ts`, seit 12/2026): ehrlich „für Monheim“, nie „in Monheim“,
  Anfahrt nur aus geprüfter Quelle, kein Text mit getauschtem Ortsnamen.
- Häufige Fragen mit FAQ-Auszeichnung; Leistung als Hauptthema der Seite.
- Verweise mit sprechendem Text: von der Startseite, aus Menü und Fußzeile
  und aus den passenden Ratgebern auf die Leistungsseite, und zurück.
