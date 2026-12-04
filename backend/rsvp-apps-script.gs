/**
 * RSVP backend for the wedding website.
 *
 * Paste this into Extensions → Apps Script of a Google Sheet you own,
 * deploy it as a web app, and put the web-app URL in content.js → rsvp.endpoint.
 * Full steps: docs/RSVP_SETUP.md
 *
 * Every guest becomes one row in the "RSVPs" tab. New columns are added
 * automatically if the website starts sending new fields.
 */

const SHEET_NAME = 'RSVPs';
const MAX_ROWS_PER_SUBMISSION = 20;   // a party bigger than this is almost certainly spam
const NOTIFY_EMAIL = '';              // optional: put an address here to get an email per RSVP

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const data = JSON.parse(e.postData.contents);

    // Honeypot: real guests never fill the hidden "website" field.
    if (data.website) return json_({ ok: true });

    const rows = Array.isArray(data.rows) ? data.rows.slice(0, MAX_ROWS_PER_SUBMISSION) : [];
    if (!rows.length) return json_({ ok: false, error: 'No rows' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // Make sure every key the site sent has a column.
    let header = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    const keys = [];
    rows.forEach(r => Object.keys(r).forEach(k => { if (keys.indexOf(k) === -1) keys.push(k); }));
    const missing = keys.filter(k => header.indexOf(k) === -1);
    if (missing.length) {
      header = header.concat(missing);
      sheet.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const values = rows.map(r => header.map(h => clean_(r[h])));
    sheet.getRange(sheet.getLastRow() + 1, 1, values.length, header.length).setValues(values);

    if (NOTIFY_EMAIL) {
      const r0 = rows[0];
      MailApp.sendEmail(NOTIFY_EMAIL,
        'RSVP: ' + clean_(r0['Contact name']) + ' (' + clean_(r0['Attending']) + ')',
        rows.map(r => clean_(r['Guest name'])).join(', '));
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Lets you check the deployment by opening the URL in a browser.
function doGet() {
  return json_({ ok: true, message: 'RSVP endpoint is live' });
}

// Stop guest input being read as a spreadsheet formula, and cap its length.
function clean_(v) {
  if (v === undefined || v === null) return '';
  let s = String(v).slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
