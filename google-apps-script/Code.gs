/**
 * ABGEEZ — Premiere Pro Plugin Waitlist Backend (Google Apps Script)
 *
 * HOW TO USE THIS FILE:
 * 1. Open your Google Sheet -> Click "Extensions" -> "Apps Script".
 * 2. Delete any code inside the editor and paste this entire file.
 * 3. Click the Save icon (Ctrl+S / Cmd+S).
 * 4. Click "Deploy" -> "New deployment".
 * 5. Select type: "Web app".
 *    - Description: "ABGEEZ Waitlist Endpoint"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Click "Deploy", authorize access when prompted, and copy the Web App URL.
 * 7. Paste the Web App URL into `src/config/waitlistConfig.ts`.
 */

const SHEET_NAME = 'Waitlist';

/**
 * Blocks anyone from reading spreadsheet data via GET requests in the browser.
 * Visitors cannot view other people's emails.
 */
function doGet() {
  return ContentService
    .createTextOutput(
      JSON.stringify({
        status: 'ready',
        service: 'ABGEEZ Waitlist Endpoint',
        message: 'POST requests only. Public read access is disabled for privacy.'
      })
    )
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Handles waitlist form submissions securely.
 * Saves: EMAIL | SIGNUP_TIMESTAMP | SIGNUP_SOURCE | CONSENT_STATUS
 * Formatted for direct CSV export into Brevo.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    // Wait up to 10 seconds for concurrent signups to finish
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse('error', 'Invalid request payload.');
    }

    const payload = JSON.parse(e.postData.contents);

    // 1. Honeypot spam protection check (bots fill hidden fields)
    if (payload.honeypot && String(payload.honeypot).trim() !== '') {
      return jsonResponse('error', 'Spam submission rejected.');
    }

    // 2. Clean and validate email address
    const rawEmail = payload.email ? String(payload.email).trim().toLowerCase() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!rawEmail || rawEmail.length > 254 || !emailRegex.test(rawEmail)) {
      return jsonResponse('error', 'Please enter a valid email address.');
    }

    // 3. Require explicit consent for product updates
    const hasConsent = payload.consent === true || payload.consent === 'true';
    if (!hasConsent) {
      return jsonResponse('error', 'Consent is required to join the waitlist.');
    }

    // 4. Clean metadata
    const source = payload.source
      ? String(payload.source).trim().slice(0, 80)
      : 'website-hero';
    const timestamp = new Date().toISOString();
    const consentStatus = 'OPTED_IN';

    // 5. Open or create the "Waitlist" sheet tab
    const doc = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = doc.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = doc.insertSheet(SHEET_NAME);
    }

    // Ensure Brevo-ready header row exists
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'EMAIL',
        'SIGNUP_TIMESTAMP',
        'SIGNUP_SOURCE',
        'CONSENT_STATUS'
      ]);
      sheet.getRange(1, 1, 1, 4).setFontWeight('bold');
    }

    // 6. Check for duplicate email registrations
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const existingEmails = sheet
        .getRange(2, 1, lastRow - 1, 1)
        .getValues()
        .flat()
        .map(function (val) {
          return String(val).trim().toLowerCase();
        });

      if (existingEmails.indexOf(rawEmail) !== -1) {
        return jsonResponse(
          'duplicate',
          'This email address is already registered on the ABGEEZ waitlist.'
        );
      }
    }

    // 7. Save row to Google Sheets
    sheet.appendRow([rawEmail, timestamp, source, consentStatus]);

    return jsonResponse(
      'success',
      'You are officially on the ABGEEZ early-access waitlist.'
    );
  } catch (err) {
    return jsonResponse(
      'error',
      'Unable to process your request right now. Please try again shortly.'
    );
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse(status, message) {
  return ContentService
    .createTextOutput(
      JSON.stringify({
        status: status,
        message: message
      })
    )
    .setMimeType(ContentService.MimeType.JSON);
}
