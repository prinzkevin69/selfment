# Selfment – Führungsdruck-Check

Interaktive, vollständig statische Demo für einen Meta-Ads-Quiz-Funnel von Thierry Ball.

## Was die Demo kann

- 7 mehrstufige Fragen
- Fortschrittsanzeige
- Lead-Gate mit Name, E-Mail und Telefonnummer
- 3 automatisch berechnete Führungsprofile
- Responsive Darstellung für Smartphone und Desktop
- Funktioniert ohne Server und ohne externe Bibliotheken

## Lokal öffnen

1. Repository herunterladen oder klonen.
2. Die Datei `index.html` doppelt anklicken.
3. Die Seite öffnet sich direkt im Browser.

Alternativ im Terminal:

```bash
git clone https://github.com/prinzkevin69/selfment.git
cd selfment
open index.html
```

Unter Windows kann statt `open index.html` einfach die Datei im Explorer geöffnet werden.

## Wichtig zur Datenerfassung

Dies ist nur ein Prototyp. Formulareingaben werden ausschließlich im `localStorage` des verwendeten Browsers gespeichert und nicht an Thierry Ball oder ein CRM übertragen. Für den Livebetrieb wird später ein Formular-Backend benötigt, zum Beispiel Onepage Forms, Make, Zapier, Formspree oder ein eigenes API-Endpoint.

Bitte in der öffentlich zugänglichen Demo keine echten sensiblen Kontaktdaten eingeben.

## GitHub Pages veröffentlichen

Das Repository ist für eine Veröffentlichung über GitHub Pages vorbereitet:

1. Repository auf GitHub öffnen.
2. `Settings` → `Pages` öffnen.
3. Unter `Build and deployment` die Option `Deploy from a branch` wählen.
4. Branch `main` und Ordner `/ (root)` auswählen.
5. Speichern.

Danach stellt GitHub eine öffentliche Demo-URL bereit.
