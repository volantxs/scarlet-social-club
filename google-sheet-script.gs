/**
 * Scarlet Social Club: WhatsApp community sign-ups → Google Sheet
 *
 * Setup (about 3 minutes):
 * 1. Create a Google Sheet called "Scarlet sign-ups".
 * 2. In the sheet: Extensions → Apps Script. Delete what's there and paste this file.
 * 3. Click Deploy → New deployment → type "Web app".
 *    Execute as: Me.  Who has access: Anyone.  → Deploy, and allow access.
 * 4. Copy the Web app URL (ends in /exec).
 * 5. In index.html, set:  const SHEET_URL='<that URL>';  then commit and push.
 *
 * Each sign-up becomes a new row: time, name, Instagram, phone, event, added?
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Received', 'Name', 'Instagram', 'WhatsApp number', 'Been to an event?', 'Added to group?']);
    sheet.setFrozenRows(1);
  }
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) {}
  const clean = v => String(v || '').slice(0, 120).replace(/^[=+\-@]/, "'$&");
  sheet.appendRow([new Date(), clean(d.name), clean(d.instagram), clean(d.phone), clean(d.event), '']);
  return ContentService.createTextOutput('ok');
}
