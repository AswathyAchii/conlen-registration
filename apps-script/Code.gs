// Google Apps Script — paste this into script.google.com
// Deploy as: Web App → Execute as: Me → Who has access: Anyone
// Copy the deployment URL into VITE_APPS_SCRIPT_URL on Netlify

const SHEET_NAME = 'Registrations'

const HEADERS = [
  'Timestamp (IST)', 'Name', 'WhatsApp', 'Email', 'Age',
  'Gender', 'City', 'Program', 'Goal', 'Preferred Start', 'Source', 'Notes',
]

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME)
    sheet.appendRow(HEADERS)
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#1B4332')
      .setFontColor('#ffffff')
    sheet.setFrozenRows(1)
  }
  return sheet
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents)
    const sheet = getOrCreateSheet()

    sheet.appendRow([
      Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss'),
      data.name    || '',
      data.phone   || '',
      data.email   || '',
      data.age     || '',
      data.gender  || '',
      data.city    || '',
      data.program || '',
      data.goal    || '',
      data.start   || '',
      data.source  || '',
      data.notes   || '',
    ])

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON)
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

// Smoke-test: visit the /exec URL in a browser to confirm the script is live
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Conlen registration endpoint is live' }))
    .setMimeType(ContentService.MimeType.JSON)
}
