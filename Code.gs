// This file is for reference.
// Google Apps Script file, which must be added to your Google Sheet, via Main Menu > Extensions > Apps Script 
function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const { action, idToken, lat, lng, postcode, reason } = payload;

    if (!idToken) {
      return jsonResponse({ error: "No sign-in token provided." });
    }

    // Verify the Google ID token securely on the server
    const tokenUrl = "https://" + "oauth2." + "googleapis.com" + "/tokeninfo?id_token=" + encodeURIComponent(idToken);
    const response = UrlFetchApp.fetch(tokenUrl, { muteHttpExceptions: true });
    const tokenInfo = JSON.parse(response.getContentText());

    if (response.getResponseCode() !== 200 || !tokenInfo.email || tokenInfo.email_verified !== "true") {
      return jsonResponse({ error: "Authentication failed or session expired. Please sign in again." });
    }

    const email = tokenInfo.email;
    if (!isEmailAllowed(email)) {
      return jsonResponse({
        allowed: false,
        email: email,
        error: "Access denied: " + email + " is not authorised."
      });
    }

    if (action === "check") {
      const reasons = getReasonsList();
      return jsonResponse({ allowed: true, email: email, reasons: reasons });
    }

    if (action === "log") {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Log');
      sheet.appendRow([new Date(), lat, lng, postcode, email, reason || ""]);

      const data = sheet.getDataRange().getValues();
      let count = 0;
      for (let i = 1; i < data.length; i++) {
        if (data[i][3] && data[i][3].toString().trim().toUpperCase() === postcode.toUpperCase()) {
          count++;
        }
      }
      return jsonResponse({
        allowed: true,
        postcode: postcode,
        count: count,
        email: email
      });
    }

    if (action === "getLocations") {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Log');
      const data = sheet.getDataRange().getValues();
      const locations = [];

      for (let i = 1; i < data.length; i++) {
        const rowLat = parseFloat(data[i][1]);
        const rowLng = parseFloat(data[i][2]);
        if (!isNaN(rowLat) && !isNaN(rowLng)) {
          const rawDate = data[i][0] ? new Date(data[i][0]) : null;
          locations.push({
            timestamp: rawDate ? rawDate.toLocaleString('en-GB') : "",
            isoTimestamp: rawDate && !isNaN(rawDate.getTime()) ? rawDate.toISOString() : "",
            lat: rowLat,
            lng: rowLng,
            postcode: data[i][3] || "Unknown",
            email: data[i][4] || "",
            reason: data[i][5] || ""
          });
        }
      }
      const reasons = getReasonsList();
      return jsonResponse({ allowed: true, email: email, locations: locations, reasons: reasons });
    }



    return jsonResponse({ error: "Invalid action." });
  } catch (err) {
    return jsonResponse({ error: err.message });
  }
}

function getReasonsList() {
  const reasonsSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('reasons');
  if (!reasonsSheet) {
    throw new Error("Configuration error: 'reasons' sheet is missing.");
  }
  const data = reasonsSheet.getDataRange().getValues();
  const reasons = [];
  // Start at i = 1 to skip the header row
  for (let i = 1; i < data.length; i++) {
    const val = data[i][0] ? data[i][0].toString().trim() : "";
    if (val) {
      reasons.push(val);
    }
  }
  return reasons;
}

function isEmailAllowed(email) {
  const allowedSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('AllowedUsers');
  if (!allowedSheet) {
    throw new Error("Configuration error: 'AllowedUsers' sheet is missing.");
  }
  const data = allowedSheet.getDataRange().getValues();
  const target = email.trim().toLowerCase();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] && data[i][0].toString().trim().toLowerCase() === target) {
      return true;
    }
  }
  return false;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
