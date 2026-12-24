# Fahrtenbuch

Kleine Web-App fuer Familie und Freunde: Jeder traegt nur Name und Kilometerstand ein, die gefahrenen Kilometer rechnet die Google-Tabelle selbst aus. Die App zeigt die Fahrten und eine Statistik pro Fahrer.

## Aufbau

- index.html: Die komplette App (eine Datei, kein Build noetig). Wird ueber GitHub Pages gehostet.
- apps-script/Code.gs: Backend. Wird in der Google-Tabelle unter Erweiterungen > Apps Script eingerichtet und als Web-App bereitgestellt.
- Die Google-Tabelle ist die Datenbank. Spalte A: Datum, B: Fahrer, C: Kilometerstand, D: gefahrene km (Formel).

## Google einrichten (einmalig)

1. Tabelle "Fahrtenbuch (App-Kopie)" oeffnen.
2. Menue Erweiterungen > Apps Script.
3. Beispielcode loeschen, Inhalt von apps-script/Code.gs einfuegen, speichern.
4. Oben auf Bereitstellen > Neue Bereitstellung. Zahnrad > Web-App.
5. "Ausfuehren als": eigener Account. "Wer hat Zugriff": Jeder. Bereitstellen.
6. Die Web-App-URL (endet auf /exec) kopieren. Sie wird in der App eingetragen.

Hinweis: Nach spaeteren Aenderungen am Script ueber Bereitstellen > Bereitstellung verwalten > Stift-Symbol > Neue Version, sonst sieht die App weiterhin die alte Version.

## GitHub Pages einrichten (einmalig)

1. Repository oeffnen > Settings > Pages.
2. Bei Branch "main" und "/ (root)" auswaehlen, Save.
3. Nach etwa einer Minute ist die App erreichbar unter https://cj-cob.github.io/fahrtenbuch/

## App einrichten (pro Handy, einmalig)

1. Die Pages-URL im Handybrowser oeffnen.
2. Oben rechts auf "Verbindung" tippen und die Apps-Script-URL eintragen.
3. Ueber die Browser-Funktion "Zum Homescreen hinzufuegen" die App als Icon speichern.