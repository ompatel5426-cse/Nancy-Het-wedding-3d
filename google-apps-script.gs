/**
 * Google Apps Script — Wedding RSVP & Blessings -> Google Sheet (Excel)
 * Paste this code in: Google Sheet -> Extensions -> Apps Script -> Code.gs
 * Then Deploy -> New deployment -> Web app -> Who has access: Anyone
 */

var SHEET_NAME = "Sheet1";

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Name",
      "Family Members",
      "Attendance",
      "Message",
      "Language"
    ]);
    sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    var data = {};
    if (e && e.parameter && (e.parameter.name || e.parameter.message)) {
      data = e.parameter;
    } else if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    var name = String(data.name || "").trim();
    var guests = String(data.guests || "1").trim();
    var status = String(data.status || "attending").trim();
    var message = String(data.message || "").trim();
    var lang = String(data.lang || "gu").trim();

    if (!name || !message) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Name and message are required." })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = getOrCreateSheet();
    sheet.appendRow([
      new Date(),
      name,
      guests,
      status === "attending" ? "Joining with Family" : "Sending Blessings",
      message,
      lang
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    var sheet = getOrCreateSheet();
    var lastRow = sheet.getLastRow();
    var wishes = [];

    if (lastRow > 1) {
      var values = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
      for (var i = values.length - 1; i >= 0 && wishes.length < 30; i--) {
        var row = values[i];
        if (!row[1] && !row[4]) continue;
        wishes.push({
          name: String(row[1] || ""),
          guests: String(row[2] || "1"),
          status:
            String(row[3] || "").toLowerCase().indexOf("joining") !== -1
              ? "attending"
              : "blessing",
          message: String(row[4] || "")
        });
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, wishes: wishes })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err), wishes: [] })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
