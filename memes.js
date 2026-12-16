// ============================================================
// HIER KOMMEN DEINE MEMES REIN
// ============================================================
//
// 1. Bild in den Ordner "images/" legen (z.B. images/meme-01.jpg)
// 2. Unten einen Eintrag hinzufuegen
// 3. Speichern, committen, pushen. Fertig.
//
// Felder:
//   image     : Pfad zum Bild (relativ zum Projekt)
//   title     : Ueberschrift
//   caption   : Der lustige Kommentar
//   category  : Kategorie (siehe CATEGORIES unten)
//   date      : optional, Format "YYYY-MM-DD"
//
// Beispiele findest du unten. Loeschen oder behalten, wie du magst.
// ============================================================

const SITE = {
  title: "Geschwister Memes",
  tagline: "Die inoffizielle Meme-Zentrale der Familie. Betreten auf eigene Gefahr.",
  author: "Dein Name hier",
};

const CATEGORIES = [
  { id: "alle",         label: "Alle",         emoji: "✨" },
  { id: "verdacht",     label: "Verdächtig",   emoji: "🕵️" },
  { id: "legendär",     label: "Legendär",     emoji: "👑" },
  { id: "fail",         label: "Fail",         emoji: "💥" },
  { id: "familie",      label: "Familie",      emoji: "🏠" },
  { id: "klassiker",    label: "Klassiker",    emoji: "♻️" },
];

const MEMES = [
  {
    image: "images/platzhalter.svg",
    title: "Wenn Papa fragt, wer das Geschirr nicht gespült hat",
    caption: "Ich war's nicht. Definitiv nicht. Ich war im Ausland.",
    category: "verdacht",
    date: "2026-12-01",
  },
  {
    image: "images/platzhalter.svg",
    title: "Montagmorgen",
    caption: "Noch 5 Minuten. (Drei Stunden spaeter.)",
    category: "fail",
    date: "2026-12-02",
  },
  {
    image: "images/platzhalter.svg",
    title: "Wenn jemand den letzten Kuchen nimmt",
    caption: "Das ist kein Fehler. Das ist eine Kriegserklaerung.",
    category: "legendär",
    date: "2026-12-03",
  },
  {
    image: "images/platzhalter.svg",
    title: "Mama sagt 'nur mal schnell'",
    caption: "Spoiler: Es war nicht nur mal schnell.",
    category: "familie",
    date: "2026-12-04",
  },
  {
    image: "images/platzhalter.svg",
    title: "Der letzte Rest Nutella im Glas",
    caption: "Verdaechtige Schweigezone am Fruehstueckstisch.",
    category: "klassiker",
    date: "2026-12-05",
  },
  {
    image: "images/platzhalter.svg",
    title: "Familienfoto 2010",
    caption: "Wir haben uns alle veraendert. Ausser der Kamera.",
    category: "familie",
    date: "2026-12-06",
  },
  {
    image: "images/platzhalter.svg",
    title: "Geschwister streiten um die Fernbedienung",
    caption: "Diplomatie hat hier keine Chance.",
    category: "fail",
    date: "2026-12-07",
  },
  {
    image: "images/platzhalter.svg",
    title: "Wenn du dachtest, du bist der Liebling",
    caption: "Ueberpruefe deine Quellen.",
    category: "verdacht",
    date: "2026-12-08",
  },
  {
    image: "images/platzhalter.svg",
    title: "Sonntag um 11:45 Uhr",
    caption: "Alle wach ausser einer Person. Ihr wisst wer.",
    category: "klassiker",
    date: "2026-12-09",
  },
];
