# Geschwister Memes

Die inoffizielle Meme-Zentrale der Familie. Statische Seite, kein Tracking,
keine Cookies, kein Build-Schritt.

## Live

https://theodortheodorus.github.io/geschwister-memes/

## Struktur

```
index.html     Grundgeruest
style.css      Design (Light + Dark)
app.js         Logik (Filter, Lightbox, Zufall)
memes.js       <<< HIER Inhalte aendern
images/        <<< HIER Bilder ablegen
```

## Neues Meme hinzufuegen

1. Bild in `images/` kopieren, z.B. `images/meme-10.jpg`
2. In `memes.js` einen Eintrag ergaenzen:

```js
{
  image: "images/meme-10.jpg",
  title: "Ueberschrift",
  caption: "Der lustige Kommentar",
  category: "fail",          // verdacht | legendär | fail | familie | klassiker
  date: "2026-12-16",
},
```

3. Speichern, committen, pushen:

```bash
git add .
git commit -m "Neues Meme"
git push
```

Nach ca. 1 Minute ist die Seite aktualisiert.

## Kategorien anpassen

In `memes.js` das Array `CATEGORIES` aendern. Jede Kategorie braucht
`id`, `label` und `emoji`. Neue Kategorien funktionieren sofort, solange
die `category` der Memes zur `id` passt.

## Titel / Name aendern

Oben in `memes.js` den Block `SITE` anpassen:

```js
const SITE = {
  title: "Mein Titel",
  tagline: "Mein Untertitel",
  author: "Mein Name",
};
```

## Lokal testen

```bash
cd ~/Developer/geschwister-memes
python3 -m http.server 8000
```

Dann im Browser: http://localhost:8000

## Hosting

Laeuft auf GitHub Pages. Jeder Push auf `main` aktualisiert die Seite.
URL: `https://<username>.github.io/<repo-name>/`

## Datenschutz

- Keine externen Requests (keine CDNs, keine Google Fonts, kein Analytics)
- Keine Cookies, kein localStorage ausser der Theme-Auswahl
- Content-Security-Policy im HTML gesetzt
- HTTPS kommt automatisch von GitHub Pages
