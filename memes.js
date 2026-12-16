// ============================================================
// INHALTE - hier die Eintraege hinterlegen
// ============================================================
//
// 1. Bild in den Ordner "images/" ablegen (z. B. images/2026-12-16-kueche.jpg)
// 2. Unten einen Eintrag anlegen
// 3. Speichern, committen, pushen. Nach ca. 1 Minute live.
//
// Felder pro Eintrag:
//   image     Pfad zum Bild, relativ zum Projekt
//   title     Ueberschrift
//   caption   Beschreibung / Kommentar
//   category  muss zu einer id aus CATEGORIES passen
//   date      optional, Format "JJJJ-MM-TT"
//
// Die Beispielpaare unten sind Platzhalter und duerfen geloescht werden.
// ============================================================

const SITE = {
  title: "Geschwisterarchiv",
  tagline: "Dokumentation familiärer Begebenheiten. Lückenlos, soweit bekannt.",
  author: "Redaktion des Hauses",
};

const CATEGORIES = [
  { id: "alle",        label: "Alle" },
  { id: "beobachtung", label: "Beobachtung" },
  { id: "vorfall",     label: "Vorfall" },
  { id: "haushalt",    label: "Haushalt" },
  { id: "wiederholung",label: "Wiederholung" },
  { id: "sonderfall",  label: "Sonderfall" },
];

const MEMES = [
  {
    image: "images/platzhalter.svg",
    title: "Vorfall in der Küche, unbekannte Uhrzeit",
    caption: "Geschirrspüle nicht in Betrieb genommen. Täterlage ungeklärt. Verdächtige schweigen.",
    category: "vorfall",
    date: "2026-12-01",
  },
  {
    image: "images/platzhalter.svg",
    title: "Beobachtung: Kühlschrank, 23:40 Uhr",
    caption: "Restliche Nutella ohne dokumentierte Zustimmung entnommen. Protokoll lückenhaft.",
    category: "beobachtung",
    date: "2026-12-02",
  },
  {
    image: "images/platzhalter.svg",
    title: "Haushaltsführung, Montag",
    caption: "Angekündigt: fünf Minuten. Festgestellt: drei Stunden. Abweichung akzeptiert.",
    category: "haushalt",
    date: "2026-12-03",
  },
  {
    image: "images/platzhalter.svg",
    title: "Wiederholungsfall, Fernbedienung",
    caption: "Teilhabende konnten sich nicht einigen. Diplomatischer Kontakt abgebrochen.",
    category: "wiederholung",
    date: "2026-12-04",
  },
  {
    image: "images/platzhalter.svg",
    title: "Sonderfall: Familienaufnahme 2010",
    caption: "Beteiligte haben sich verändert. Die Kamera blieb unverändert. Anhang einsehbar.",
    category: "sonderfall",
    date: "2026-12-05",
  },
  {
    image: "images/platzhalter.svg",
    title: "Beobachtung, Sonntag 11:45 Uhr",
    caption: "Haushaltsangehörige durchgehend aktiv. Eine Person ohne Aktivitätsnachweis.",
    category: "beobachtung",
    date: "2026-12-06",
  },
  {
    image: "images/platzhalter.svg",
    title: "Vorfall, letzter Kuchen",
    caption: "Bestand ohne Vorwarnung aufgebraucht. Hausinterne Rechtslage ungeklärt.",
    category: "vorfall",
    date: "2026-12-07",
  },
  {
    image: "images/platzhalter.svg",
    title: "Wiederholungsfall, Weckdienst",
    caption: "Mehrfache Erinnerungen ohne sichtbare Wirkung. Verfahren bleibt offen.",
    category: "wiederholung",
    date: "2026-12-08",
  },
  {
    image: "images/platzhalter.svg",
    title: "Sonderfall: vermeintlicher Liebling",
    caption: "Behauptung ohne Quellenlage. Empfehlung: Einordnung vorerst zurückhalten.",
    category: "sonderfall",
    date: "2026-12-09",
  },
];
