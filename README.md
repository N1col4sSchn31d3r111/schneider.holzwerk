# Schneider Holzwerk – Website

Vollständiger Export der aktuellen Website, Stand 19. Dezember 2026.

Die Website besteht aus statischen Dateien. Es sind keine Installation, Datenbank und kein Build erforderlich.

## Dateien

- `index.html`: Startseite, Texte, eingebettetes CSS und Menüsteuerung.
- `impressum.html`: Impressum und Datenschutz, mit eigenem eingebettetem CSS.
- `galleries.js`: Bildgalerien mit Klick-, Tastatur- und Wischbedienung.
- `images/`: alle verwendeten Logos und Bilder.
- `.nojekyll`: schaltet bei einer gegebenenfalls verwendeten GitHub-Pages-Veröffentlichung Jekyll aus.

## In GitHub verwalten

1. ZIP entpacken und auf GitHub ein neues Repository anlegen.
2. Den **Inhalt** des entpackten Ordners `schneider-holzwerk` hochladen. `index.html`, `impressum.html`, `galleries.js` und `images/` müssen direkt in der obersten Ebene des Repositorys liegen. Die Verzeichnisstruktur innerhalb von `images/` beibehalten.
3. Änderungen mit einem Commit speichern.
4. Für Textänderungen `index.html` oder `impressum.html` öffnen und bearbeiten. Gestaltung und Farben stehen im jeweiligen `<style>`-Bereich. Gemeinsame Gestaltungsänderungen auf beiden Seiten nachziehen.
5. Neue Bilder in `images/services/` speichern und bei Bedarf den zugehörigen Bildpfad und Alternativtext in `index.html` ändern.

## Veröffentlichen und eigene Domain

Das Speichern in GitHub veröffentlicht Änderungen noch nicht auf der bestehenden ChatGPT-Site. Dieser Export ist eine eigenständige Kopie ohne automatische Synchronisierung.

Für die Veröffentlichung wird ein Hosting benötigt, das statische Websites aus diesem Repository bereitstellt. Die eigene Domain wird anschliessend mit diesem Hosting verknüpft. Eine Domain ist im Export noch nicht hinterlegt.

Die vorhandene Website bleibt unter ihrer bisherigen Adresse bestehen.

## Lokal ansehen

`index.html` kann direkt im Browser geöffnet werden. Für eine lokale Vorschau über HTTP kann im Website-Ordner auch `python3 -m http.server 8000` gestartet werden; anschliessend `http://localhost:8000` öffnen.

## Inhalt und Kontakt

Die Anfrageknöpfe öffnen das E-Mail-Programm mit einer Nachricht an `nicolas.schneider.maa@gmail.com`; es gibt kein serverseitiges Kontaktformular.

Die Leistungsbilder sind KI-generierte Illustrationen. Die Website lädt Schriften von Google Fonts; ohne Internetverbindung werden die hinterlegten Ersatzschriften verwendet.
