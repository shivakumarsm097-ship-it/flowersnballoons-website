/**
 * Flowers N Balloons: save website enquiries to this Google Sheet.
 *
 * Paste this whole file into the Sheet's Apps Script editor
 * (Extensions > Apps Script), then Deploy > New deployment > Web app,
 * "Execute as: Me", "Who has access: Anyone". Copy the /exec URL into
 * LEADS_SHEET_URL in js/main.js. Full steps: docs/LEADS_DASHBOARD.md.
 *
 * The web app only APPENDS rows. It has no doGet, so the URL cannot be used
 * to read the Sheet. Anyone who finds the URL could add junk rows, so every
 * row is checked: a name and a valid 10-digit Indian mobile number are
 * required, spam-trap submissions are dropped, and long text is cut short.
 */

var COLUMNS = ['Received', 'Name', 'Phone', 'Email', 'Event', 'Event date', 'Guests',
  'Services', 'Budget', 'Message', 'Page', 'Form'];

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.botcheck) return done_();

  var name = clean_(p.name, 100);
  var phone = String(p.phone || '').replace(/\D/g, '');
  if (phone.length === 12 && phone.indexOf('91') === 0) phone = phone.slice(2);
  if (!name || !/^[6-9]\d{9}$/.test(phone)) return done_();

  var row = [
    Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm'),
    name,
    "'" + phone,                 // keep as text
    clean_(p.email, 120),
    clean_(p.event_type, 60),
    clean_(p.event_date, 20),
    clean_(p.guests, 20),
    clean_(p.services, 400),
    clean_(p.budget, 40),
    clean_(p.message, 1000),
    clean_(p.page, 120),
    clean_(p.form, 120)
  ];

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return done_();
}

// Trim, cut to length, and stop text starting with = + - @ from running as a formula.
function clean_(v, max) {
  var s = String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function done_() {
  return ContentService.createTextOutput('ok');
}
