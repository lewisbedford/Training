# Lewis' Trainingslog

Eine persönliche Trainings- und Ernährungs-App als einzelne Webseite. Keine Anmeldung, kein Server, keine Konten: alle Daten liegen nur im Browser des Geräts, auf dem die App läuft.

## Funktionen

- **Übungsbibliothek** mit 120 Übungen nach Muskelgruppen, jeweils mit Start- und Endbild
- **Workout-Baukasten**: eigene Einheiten zusammenstellen, Sätze, Wiederholungen und Supersätze festlegen, Übungen jederzeit tauschen
- **Ablauf statt Wochentage**: die Reihenfolge der Einheiten ist frei, die App schlägt immer die nächste vor. Fällt ein Tag aus, rückt nichts nach hinten
- **Bewertung jeder Einheit** von 1 bis 10 für Effizienz, Effektivität, Fettverbrennung und Muskelbelastung
- **Aktives Training** mit Satz-Tracking, Pausenuhr, Intervall-Timer und einem Statusbalken, der in jeder Ansicht sichtbar bleibt
- **Verlauf** mit Wochenübersicht, Kraftkurve je Übung und geschätztem Kalorienverbrauch
- **Körperkarte** mit Auslastung und Erholung je Muskelgruppe
- **Kalorienzähler** mit Barcode-Scan, Foto- und Textschätzung, Tagesziel aus Gewicht, Größe und Alter
- **Dehnroutine** mit geführtem Timer
- Installierbar als PWA und offline nutzbar

## Nutzung

Die App läuft direkt über GitHub Pages. Auf dem Handy im Browser öffnen und über das Menü zum Startbildschirm hinzufügen, dann startet sie wie eine normale App.

Beim ersten Start fragt die App nach Gewicht, Größe und Alter. Diese Angaben braucht sie, um Kalorienverbrauch und Tagesziel zu schätzen. Sie bleiben ausschließlich auf dem Gerät und werden nirgendwohin übertragen.

### Lokal starten

Ein einfacher Dateiaufruf reicht nicht für den Service Worker. Stattdessen:

```
python3 -m http.server 8000
```

Danach `http://localhost:8000` im Browser öffnen.

## Daten

Alles liegt im `localStorage` des Browsers. Über **Einstellungen → Daten sichern** lässt sich der komplette Bestand als Text oder Datei exportieren und auf einem anderen Gerät wieder einlesen. Browserdaten zu löschen löscht auch den Trainingsverlauf, deshalb lohnt sich ein gelegentliches Backup.

## Aufbau

```
index.html              komplette App: Markup, CSS und JavaScript in einer Datei
img/                    278 Übungsbilder (je Übung Start- und Endposition)
manifest.webmanifest    PWA-Manifest
sw.js                   Service Worker für Offline-Betrieb
icon-192.png            App-Icon
icon-512.png            App-Icon
```

Kein Build-Schritt, keine Abhängigkeiten. `index.html` lässt sich direkt bearbeiten.

## Grenzen

- Die Schätzung von Kalorienverbrauch und Nährwerten ist eine Näherung, in der Größenordnung von etwa ±30 Prozent. Sie ersetzt keine Messung und keine Ernährungsberatung.
- Foto- und Textschätzung im Kalorienzähler brauchen eine KI-Anbindung. Auf GitHub Pages steht sie nicht zur Verfügung, Barcode-Scan und manuelle Eingabe funktionieren dort trotzdem.
- Der Barcode-Scan nutzt die `BarcodeDetector`-Schnittstelle des Browsers. Chrome auf Android unterstützt sie, andere Browser teilweise nicht.

## Herkunft der Übungsbilder

Die Bilder stammen aus der [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) von yuhonas, veröffentlicht unter der Unlicense (gemeinfrei). Sie zeigen die Grundbewegung, einzelne Varianten können abweichen.

## Produktdaten beim Barcode-Scan

Nährwerte zu gescannten Produkten kommen von [Open Food Facts](https://world.openfoodfacts.org), einer offenen Datenbank unter der Open Database License.
