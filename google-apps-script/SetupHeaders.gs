/**
 * Google Apps Script - Step 1: One-Click Header Setup Script
 * Sheet: https://docs.google.com/spreadsheets/d/1iD6V-hkntJIAwqsUOFmpgnzEVTjlguxKgZ59vceU6w0/edit
 *
 * HOW TO RUN:
 * 1. Create a file (or paste) in Google Apps Script.
 * 2. Select "setupSheetHeaders" in the top toolbar dropdown and click Run.
 * 3. Approve permissions once -> Row 1 headers will be created & styled automatically.
 */

var SHEET_ID = '1iD6V-hkntJIAwqsUOFmpgnzEVTjlguxKgZ59vceU6w0';
var SHEET_NAME = 'Sheet1';

var HEADERS = [
  'Submitted At (IST)',
  'Full Name',
  'Company / Business',
  'WhatsApp Number',
  'Email',
  'Employees',
  'Annual Turnover',
  'Workshop Date',
  'Workshop Time',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'UTM Term',
  'UTM Content',
  'UTM ID',
  'FBCLID',
  'GCLID',
  'Ad ID',
  'AdSet ID',
  'Campaign ID',
  'Placement',
  'Site Source',
  'Landing URL',
  'Referrer'
];

function setupSheetHeaders() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange
    .setFontWeight('bold')
    .setFontColor('#FFFFFF')
    .setBackground('#152720')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');

  sheet.setRowHeight(1, 34);
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, HEADERS.length);
}
