var SHEET_NAME = 'Fahrtenbuch';
var MAX_FAHRER_LAENGE = 30;
var MAX_STAND = 5000000;

function getSheet() {
  var ss = SpreadsheetApp.getActive();
  // Bevorzugt den benannten Reiter, sonst den ersten Reiter der Datei
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet && ss.getSheets().length) sheet = ss.getSheets()[0];
  return sheet;
}

function doGet(e) {
  try {
    var sheet = getSheet();
    if (!sheet) return json({ ok: false, error: 'Tabellenblatt nicht gefunden' });
    var last = sheet.getLastRow();
    var values = last > 1 ? sheet.getRange(2, 1, last - 1, 4).getValues() : [];
    var entries = [];
    for (var i = 0; i < values.length; i++) {
      var row = values[i];
      if (!row[1]) continue; // Statistik- und Leerzeilen ueberspringen
      entries.push({
        datum: row[0] ? Utilities.formatDate(new Date(row[0]), Session.getScriptTimeZone(), 'dd.MM.yyyy') : '',
        fahrer: String(row[1]).trim(),
        stand: (row[2] === '' || row[2] === null) ? null : Number(row[2]),
        km: (row[3] === '' || row[3] === null) ? null : Number(row[3])
      });
    }
    return json({ ok: true, entries: entries });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) return json({ ok: false, error: 'Ungueltige Anfrage' });
    var body = JSON.parse(e.postData.contents);
    var sheet = getSheet();
    if (!sheet) return json({ ok: false, error: 'Tabellenblatt nicht gefunden' });
    var fahrer = String(body.fahrer || '').trim().slice(0, MAX_FAHRER_LAENGE);
    var stand = Number(String(body.stand).replace(',', '.'));
    if (!fahrer) return json({ ok: false, error: 'Fahrer fehlt' });
    if (!isFinite(stand) || stand <= 0 || stand > MAX_STAND) return json({ ok: false, error: 'Ungueltiger Kilometerstand' });
    var datum = body.datum ? new Date(body.datum + 'T12:00:00') : new Date();
    if (isNaN(datum.getTime())) return json({ ok: false, error: 'Ungueltiges Datum' });
    // Erste Zeile suchen, in der Spalte B (Fahrer) leer ist
    var r = 2;
    while (sheet.getRange(r, 2).getValue() !== '') r++;
    sheet.getRange(r, 1, 1, 3).setValues([[datum, fahrer, stand]]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}