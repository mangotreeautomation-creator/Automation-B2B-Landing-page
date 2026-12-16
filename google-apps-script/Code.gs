/**
 * Google Apps Script - Step 2: Lead & UTM Webhook Receiver
 * Sheet: https://docs.google.com/spreadsheets/d/1iD6V-hkntJIAwqsUOFmpgnzEVTjlguxKgZ59vceU6w0/edit
 *
 * DEPLOY STEPS:
 * 1. Click "Deploy" -> "New deployment" -> Type: "Web app"
 * 2. Execute as: "Me"
 * 3. Who has access: "Anyone"
 * 4. Click "Deploy" -> Authorize -> Copy the Web App URL (ends with /exec) and share it.
 */

var TARGET_SHEET_ID = '1iD6V-hkntJIAwqsUOFmpgnzEVTjlguxKgZ59vceU6w0';
var TARGET_SHEET_NAME = 'Sheet1';

var COLUMN_SPECS = [
  { header: 'Submitted At (IST)', key: 'submittedAtIst' },
  { header: 'Full Name', key: 'name' },
  { header: 'Company / Business', key: 'organization' },
  { header: 'WhatsApp Number', key: 'phone' },
  { header: 'Email', key: 'email' },
  { header: 'Employees', key: 'employees' },
  { header: 'Annual Turnover', key: 'turnover' },
  { header: 'Workshop Date', key: 'eventDate' },
  { header: 'Workshop Time', key: 'eventTime' },
  { header: 'UTM Source', key: 'utm_source' },
  { header: 'UTM Medium', key: 'utm_medium' },
  { header: 'UTM Campaign', key: 'utm_campaign' },
  { header: 'UTM Term', key: 'utm_term' },
  { header: 'UTM Content', key: 'utm_content' },
  { header: 'UTM ID', key: 'utm_id' },
  { header: 'FBCLID', key: 'fbclid' },
  { header: 'GCLID', key: 'gclid' },
  { header: 'Ad ID', key: 'ad_id' },
  { header: 'AdSet ID', key: 'adset_id' },
  { header: 'Campaign ID', key: 'campaign_id' },
  { header: 'Placement', key: 'placement' },
  { header: 'Site Source', key: 'site_source_name' },
  { header: 'Landing URL', key: 'landing_url' },
  { header: 'Referrer', key: 'referrer' }
];

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Auto Pilot Business AI Webhook is active' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var payload = parseIncomingPayload_(e);
    payload.submittedAtIst = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MMM-yyyy hh:mm:ss a');

    var ss = SpreadsheetApp.openById(TARGET_SHEET_ID);
    var sheet = ss.getSheetByName(TARGET_SHEET_NAME) || ss.getSheets()[0];

    // Ensure Row 1 headers exist even if setupSheetHeaders() wasn't run manually
    if (sheet.getLastRow() === 0) {
      var initialHeaders = COLUMN_SPECS.map(function (c) { return c.header; });
      sheet.getRange(1, 1, 1, initialHeaders.length).setValues([initialHeaders]).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var lastCol = Math.max(sheet.getLastColumn(), COLUMN_SPECS.length);
    var existingHeaders = sheet.getRange(1, 1, 1, lastCol).getValues()[0];

    var headerToKey = {};
    COLUMN_SPECS.forEach(function (col) {
      headerToKey[col.header] = col.key;
    });

    var row = existingHeaders.map(function (header) {
      var key = headerToKey[header];
      var val = key ? payload[key] : payload[header];
      if (key === 'phone' && val) return "'" + String(val); // Preserve 10-digit formatting cleanly
      return val !== undefined && val !== null ? String(val) : '';
    });

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', row: sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function parseIncomingPayload_(e) {
  var data = {};
  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function (k) {
      data[k] = e.parameter[k];
    });
  }
  if (e && e.postData && e.postData.contents) {
    try {
      var parsed = JSON.parse(e.postData.contents);
      if (parsed && typeof parsed === 'object') {
        Object.keys(parsed).forEach(function (k) {
          data[k] = parsed[k];
        });
      }
    } catch (_) {
      // Fallback: keep e.parameter values if body wasn't JSON
    }
  }
  return data;
}
