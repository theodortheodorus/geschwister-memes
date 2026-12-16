# Geschwisterarchiv

Statische Website zur Dokumentation familiärer Begebenheiten.
Kein Build-Schritt, kein Tracking, keine externen Abhängigkeiten.

**Live:** https://theodortheodorus.github.io/geschwister-memes/

## Struktur

```
index.html    Grundgerüst
style.css     Editorial-Design (Hell / Dunkel)
app.js        Logik (Filter, Lupa, Zufall)
memes.js      Inhalte  ← hier ändern
images/       Abbildungen ← hier ablegen
```

## Neuen Eintrag anlegen

1. Bild nach `images/` kopieren, z. B. `images/2026-12-16-kueche.jpg`
2. In `memes.js` im Array `MEMES` ergänzen:

```js
{
  image: "images/2026-12-16-kueche.jpg",
  title: "Überschrift",
  caption: "Beschreibung oder Kommentar",
  category: "vorfall",
  date: "2026-12-16",
},
```

3. Veröffentlichen:

```bash
git add .
git commit -m "Neuer Eintrag: <kurzer Titel>"
git push
```

Nach ca. einer Minute ist die Seite aktualisiert.

## Kategorien ändern

In `memes.js` das Array `CATEGORIES` anpassen. Jede Kategorie braucht
eine eindeutige `id` und ein `label`. Neue Kategorien funktionieren sofort,
solange die `category` eines Eintrags zur `id` passt.

## Titel und Untertitel

Oben in `memes.js` den Block `SITE` anpassen:

```js
const SITE = {
  title: "Geschwisterarchiv",
  tagline: "Dokumentation familiärer Begebenheiten.",
  author: "Redaktion des Hauses",
};
```

## Lokal testen

```bash
cd ~/Developer/geschwister-memes
python3 -m http.server 8000
```

Browser: http://localhost:8000

## Design

- Editorial- und Archiv-Ästhetik: Serif-Headlines, Haarlinien, viel Weißraum
- Hell/Dunkel, Einstellung wird lokal gespeichert
- Vollständig responsiv, Tastaturbedienung, `prefers-reduced-motion`
- Keine externen Requests (keine Fonts, keine CDNs, kein Analytics)
- Content-Security-Policy im HTML, HTTPS über GitHub Pages

## Hosting

GitHub Pages auf Branch `main`. Jeder Push aktualisiert die Seite automatisch.

**Hinweis:** Der Free-Plan erfordert ein öffentliches Repository. Die Seite ist
damit nur über den Link erreichbar, aber grundsätzlich für alle einsehbar.
Für echte Zugriffsbeschränkung bräuchte es einen separaten Schutzmechanismus.
