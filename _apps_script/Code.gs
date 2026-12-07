const SPREADSHEET_ID = "1wUSeAkz_lWJarbwX5JVPliCh90hh2v9uDY5MUYB6f5I";
const SHEET_NAME = "Enquiries";
const HEADERS = [
  "Received At",
  "Name",
  "Email",
  "Mobile",
  "Company",
  "Service",
  "Package",
  "Budget",
  "Project Description",
  "Consent",
  "Submission ID",
];

function doGet() {
  return jsonResponse({ success: true, message: "Enquiry receiver is ready." });
}

function doPost(event) {
  let data;
  try {
    data = JSON.parse(event.postData.contents);
  } catch (error) {
    return jsonResponse({ success: false, message: "Invalid request data." });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return jsonResponse({ success: false, message: "Invalid request data." });
  }

  if (String(data.website || "").trim()) {
    return jsonResponse({ success: true });
  }

  const name = cleanText(data.name, 120);
  const email = cleanText(data.email, 254);
  const mobile = cleanText(data.mobile, 30);
  const company = cleanText(data.company, 160);
  const service = cleanText(data.service, 100);
  const packageName = cleanText(data.package, 100);
  const budget = cleanText(data.budget, 100);
  const message = cleanText(data.message, 5000);
  const consent = data.consent === true || data.consent === "yes";
  const submissionId = cleanText(data.submissionId, 120) || Utilities.getUuid();

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email) ||
    !/^\d{10,15}$/.test(mobile.replace(/\D/g, "")) ||
    !service ||
    !packageName ||
    message.length < 15 ||
    !consent
  ) {
    return jsonResponse({ success: false, message: "Please provide all required enquiry details." });
  }

  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    lock.waitLock(10000);
    locked = true;

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    if (hasRecentSubmission(sheet, submissionId)) {
      return jsonResponse({ success: true, duplicate: true });
    }

    sheet.appendRow([
      new Date(),
      safeCell(name),
      safeCell(email),
      safeCell(mobile),
      safeCell(company),
      safeCell(service),
      safeCell(packageName),
      safeCell(budget),
      safeCell(message),
      "Yes",
      safeCell(submissionId),
    ]);

    return jsonResponse({ success: true });
  } catch (error) {
    console.error("Unable to save enquiry to the spreadsheet.", error);
    return jsonResponse({ success: false, message: "Unable to save the enquiry. Please try again." });
  } finally {
    if (locked) lock.releaseLock();
  }
}

function hasRecentSubmission(sheet, submissionId) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;

  const firstRow = Math.max(2, lastRow - 499);
  const ids = sheet.getRange(firstRow, HEADERS.length, lastRow - firstRow + 1, 1).getValues();
  return ids.some((row) => row[0] === submissionId);
}

function cleanText(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
