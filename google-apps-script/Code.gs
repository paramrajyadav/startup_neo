/**
 * Google Apps Script Web App for Illimite Pvt Ltd contact form.
 *
 * Setup:
 * 1. Create a Google Sheet (for example: "Illimite Contact Inquiries").
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 * 5. Set "Execute as" to "Me" and "Who has access" to "Anyone".
 * 6. Click Deploy, authorize once, and copy the generated Web app URL.
 * 7. Add that URL to VITE_GOOGLE_SHEETS_WEBAPP_URL in your environment.
 */

var HEADERS = [
  'Timestamp',
  'Full Name',
  'Work Email',
  'Company',
  'Phone',
  'Solutions of Interest',
  'Workflow Details',
  'Source',
];

var MAX_FIELD_LENGTH = 500;
var MAX_MESSAGE_LENGTH = 4000;
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeCell(value) {
  var str = String(value || '');
  // Prevent spreadsheet formula injection (=, +, -, @, tab, CR).
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    // Honeypot check: ignore automated spam submissions silently.
    if (String(data.website || '').trim()) {
      return jsonResponse({ ok: true });
    }

    var name = String(data.name || '').trim().slice(0, MAX_FIELD_LENGTH);
    var email = String(data.email || '').trim().slice(0, MAX_FIELD_LENGTH);
    var company = String(data.company || '').trim().slice(0, MAX_FIELD_LENGTH);
    var phone = String(data.phone || '').trim().slice(0, 64);
    var message = String(data.message || '').trim().slice(0, MAX_MESSAGE_LENGTH);

    if (!name || !email || !company) {
      return jsonResponse({ ok: false, error: 'Missing required fields.' });
    }

    if (!EMAIL_PATTERN.test(email)) {
      return jsonResponse({ ok: false, error: 'Invalid email address.' });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    var interests = Array.isArray(data.interests)
      ? data.interests.map(function (item) { return String(item || '').trim(); }).filter(Boolean).join(', ')
      : String(data.interests || '').trim();
    interests = interests.slice(0, MAX_FIELD_LENGTH);

    sheet.appendRow([
      sanitizeCell(data.timestamp || new Date().toISOString()),
      sanitizeCell(name),
      sanitizeCell(email),
      sanitizeCell(company),
      sanitizeCell(phone),
      sanitizeCell(interests),
      sanitizeCell(message),
      sanitizeCell(String(data.source || 'Illimite Pvt Ltd Website').slice(0, 120)),
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function doGet() {
  return jsonResponse({ ok: true, status: 'Illimite Pvt Ltd contact endpoint ready' });
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
