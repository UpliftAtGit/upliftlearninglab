/**
 * Emails the curriculum PDF to people who submit the registration form.
 * This is a copy for version control: it runs in Google Apps Script, not on the website.
 *
 * Setup (signed in as info@upliftlearninglab.com, so mail is sent from that address):
 *   1. Open the form's response Sheet → Extensions → Apps Script, paste this file, save.
 *   2. Project Settings → Script Properties: add CURRICULUM_FOLDER_ID
 *      (the last part of the Drive folder link).
 *      Add LEADS_SHEET_ID too (from the leads sheet link, between /d/ and /edit;
 *      separate several with commas). The form's response sheet does not belong in it.
 *   3. Run checkSetup() and read the log: every program needs exactly one PDF.
 *   4. Run install() once and approve the permissions.
 *   5. Optional, once: run fillLeadEmails() to add the email addresses already collected.
 */
// Leads sheets (Leads_2026_Possible_Graduates_fit_to_app): columns are found by header in row 1.
// They are updated after the status in the form's sheet (Leads_Website_2027_fit_to_app).
const LEAD_STATUS = "Last Contact Status";
const LEAD_CONTACTED = "Last Contacted On";
const LEAD_EMAIL_HEADER = "Email Address";              // added to a tab that has no email column
const VALID_EMAIL = /^[A-Za-z0-9_][^\s,;@()"']*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;   // never a formula
const LEAD_LOG = "Complete Log";
const LEAD_EMAIL = /e-?mail/i;
const LEAD_MOBILE = /mobile|phone|whatsapp|^numbers?$/i;

const SHEET_NAME = "Form responses";
const STATUS_HEADER = "Curriculum Email Status";
const CONSENT_PREFIX = "Send me the curriculum by email";   // start of the consent checkbox text
const COLUMNS = { program: "Program Name", name: "Full Name / Who is this for?", email: "Email Address", mobile: "Mobile Number" };

// How each form "Program Name" is recognised in a PDF's file name.
const PDF_PATTERNS = {
  "AI Forward Deployed Engineering": /forward.?deployed/i,
  "AI Powered Python Full Stack": /python/i,
  "AI Powered Java Full Stack": /java(?!.?script)/i,
  "AI Powered MERN Stack": /mern|java.?script/i,
  "Everyone Can Code": /everyone.?can.?code/i
};

function install() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "sendPending")
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("sendPending").forSpreadsheet(SpreadsheetApp.getActive()).onFormSubmit().create();
}

function checkSetup() {
  try { listSources(); }
  catch (err) { Logger.log("Could not list folder or tabs: " + err.message); }
  try {
    const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("No tab named \"" + SHEET_NAME + "\"");
    const header = sheet.getDataRange().getValues()[0].map(h => String(h).trim());
    const missing = Object.values(COLUMNS).filter(c => header.indexOf(c) < 0);
    if (missing.length) throw new Error("Columns not found: " + missing.join(", "));
    Logger.log("Form tab \"" + SHEET_NAME + "\": columns found");
  } catch (err) { Logger.log("Form tab → PROBLEM: " + err.message); }
  Object.keys(PDF_PATTERNS).forEach(program => {
    try { Logger.log(program + " → " + findPdf(program).getName()); }
    catch (err) { Logger.log(program + " → PROBLEM: " + err.message); }
  });
  try {
    leadTabs().forEach(t => Logger.log(t.book + " → tab \"" + t.sheet.getName() + "\": email column " +
      (t.email < 0 ? "will be added" : "found") + ", mobile column " + (t.mobile < 0 ? "MISSING" : "found") +
      ", \"" + LEAD_CONTACTED + "\" " + (t.contacted < 0 ? "MISSING" : "found")));
  } catch (err) { Logger.log("Leads sheet → PROBLEM: " + err.message); }
}

/** Spreadsheet IDs from the LEADS_SHEET_ID script property. */
function leadSheetIds() {
  const value = PropertiesService.getScriptProperties().getProperty("LEADS_SHEET_ID");
  const ids = String(value || "").split(",").map(id => id.trim()).filter(Boolean);
  if (!ids.length) throw new Error("Script property LEADS_SHEET_ID is not set");
  return ids;
}

/** Every tab of the leads sheets that has both the status and log columns. */
function leadTabs() {
  const clean = h => String(h).replace(/\s+/g, " ").trim().toLowerCase();
  const tabs = [];
  leadSheetIds().forEach(id => {
    const book = SpreadsheetApp.openById(id);
    const before = tabs.length;
    book.getSheets().forEach(sheet => {
      const rows = sheet.getDataRange().getValues();
      const names = rows[0].map(clean);
      const status = names.indexOf(clean(LEAD_STATUS)), log = names.indexOf(clean(LEAD_LOG));
      if (status < 0 || log < 0) return;
      tabs.push({ book: book.getName(), sheet, rows, status, log,
        contacted: names.indexOf(clean(LEAD_CONTACTED)),
        email: names.findIndex(h => LEAD_EMAIL.test(h)),
        mobile: names.findIndex(h => LEAD_MOBILE.test(h)) });
    });
    if (tabs.length === before) {
      throw new Error("No tab in " + book.getName() + " has both \"" + LEAD_STATUS + "\" and \"" + LEAD_LOG + "\"");
    }
  });
  return tabs;
}

/** Adds the "Email Address" column at the end of a tab that has mobile numbers but no email column. */
function addEmailColumn(t) {
  if (t.email >= 0 || t.mobile < 0) return;
  const last = t.sheet.getLastColumn();
  t.sheet.insertColumnAfter(last);
  t.sheet.getRange(1, last + 1).setValue(LEAD_EMAIL_HEADER);
  t.email = last;
}

const digits = v => String(v).replace(/\D/g, "").slice(-10);
// A cell may hold several numbers, so split before comparing.
const mobilesIn = v => String(v).split(/[,;\/\n]+/).map(digits).filter(n => n.length === 10);

/** Updates every lead with this email or mobile number. Returns how many rows matched. */
function updateLead(program, email, mobile) {
  const at = new Date();
  const now = Utilities.formatDate(at, "Asia/Kolkata", "dd-MMM-yyyy HH:mm");
  const note = "Emailed " + program + " Curriculum via app";
  let found = 0;
  leadTabs().forEach(t => {
    addEmailColumn(t);
    t.rows.forEach((row, i) => {
      if (i === 0) return;
      const current = t.email >= 0 ? String(row[t.email] || "").trim() : "";
      const sameEmail = current.toLowerCase().split(/[\s,;\/]+/).includes(email.toLowerCase());
      const sameMobile = t.mobile >= 0 && mobilesIn(row[t.mobile]).includes(digits(mobile));
      if (!sameEmail && !sameMobile) return;
      // Fill a blank email only; an address already in the sheet is kept.
      if (t.email >= 0 && !current && VALID_EMAIL.test(email)) {
        t.sheet.getRange(i + 1, t.email + 1).setValue(email);
      }
      t.sheet.getRange(i + 1, t.status + 1).setValue(note);
      if (t.contacted >= 0) t.sheet.getRange(i + 1, t.contacted + 1).setValue(at);
      const cell = t.sheet.getRange(i + 1, t.log + 1);
      const old = String(cell.getValue());             // keep the history, add one line
      cell.setValue((old ? old + "\n" : "") + now + " - " + note);
      found++;
    });
  });
  return found;
}

/**
 * Run by hand: adds the email column and fills blank emails by matching mobile number, using the
 * form responses and the emails already in the leads sheets. Sends nothing and changes no status.
 */
function fillLeadEmails() {
  const lock = LockService.getScriptLock();
  lock.waitLock(5 * 60 * 1000);
  try {
    const tabs = leadTabs();
    const emails = new Map();   // mobile → email
    const remember = (mobile, email) => {
      const address = String(email || "").trim();
      if (VALID_EMAIL.test(address)) mobilesIn(mobile).forEach(n => emails.set(n, address));
    };
    // Later entries win: the leads sheets, then the form (newest last).
    tabs.slice().reverse().forEach(t => {
      if (t.email >= 0 && t.mobile >= 0) t.rows.slice(1).forEach(r => remember(r[t.mobile], r[t.email]));
    });
    const form = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME).getDataRange().getValues();
    const header = form[0].map(h => String(h).trim());
    const mobileCol = header.indexOf(COLUMNS.mobile), emailCol = header.indexOf(COLUMNS.email);
    if (mobileCol < 0 || emailCol < 0) throw new Error("Form mobile or email column not found");
    form.slice(1).forEach(r => remember(r[mobileCol], r[emailCol]));

    tabs.forEach(t => {
      addEmailColumn(t);
      let filled = 0;
      t.rows.forEach((row, i) => {
        if (i === 0 || t.mobile < 0 || String(row[t.email] || "").trim()) return;
        const number = mobilesIn(row[t.mobile]).find(n => emails.has(n));
        if (!number) return;
        t.sheet.getRange(i + 1, t.email + 1).setValue(emails.get(number));
        filled++;
      });
      Logger.log(t.book + " → tab \"" + t.sheet.getName() + "\": " + filled + " emails filled");
    });
  } finally {
    lock.releaseLock();
  }
}

/** Logs what the folder and the leads sheet contain (names and headings only). */
function listSources() {
  const props = PropertiesService.getScriptProperties();
  const folder = DriveApp.getFolderById(props.getProperty("CURRICULUM_FOLDER_ID"));
  Logger.log("Folder: " + folder.getName());
  allFiles(folder, "").forEach(f =>
    Logger.log("  file: " + f.path + " [" + f.file.getMimeType() + "]"));
  leadSheetIds().forEach(id => {
    const book = SpreadsheetApp.openById(id);
    Logger.log("Leads spreadsheet: " + book.getName());
    book.getSheets().forEach(sheet => Logger.log("  tab \"" + sheet.getName() + "\" row 1: " +
      sheet.getDataRange().getValues()[0].filter(String).join(" | ")));
  });
}

/** Every file in the folder and its subfolders, with its path for the log. */
function allFiles(folder, prefix) {
  const found = [];
  const files = folder.getFiles();
  while (files.hasNext()) {
    const file = files.next();
    found.push({ file, path: prefix + file.getName() });
  }
  const subfolders = folder.getFolders();
  while (subfolders.hasNext()) {
    const sub = subfolders.next();
    found.push(...allFiles(sub, prefix + sub.getName() + "/"));
  }
  return found;
}

/** The one PDF, in any subfolder, whose file name matches the program. */
function findPdf(program) {
  const pattern = PDF_PATTERNS[program];
  if (!pattern) throw new Error("Unknown program: " + program);
  const id = PropertiesService.getScriptProperties().getProperty("CURRICULUM_FOLDER_ID");
  const matches = allFiles(DriveApp.getFolderById(id), "").filter(f =>
    f.file.getMimeType() === "application/pdf" && pattern.test(f.file.getName()));
  if (matches.length !== 1) {
    throw new Error(matches.length + " PDFs match " + program +
      (matches.length ? ": " + matches.map(f => f.path).join(", ") : ""));
  }
  return matches[0].file;
}

/** Sends every consented row that has no status yet. To retry a row, clear its status cell. */
function sendPending() {
  const lock = LockService.getScriptLock();
  lock.waitLock(5 * 60 * 1000);                 // stops two submissions sending the same row
  try {
    const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
    const rows = sheet.getDataRange().getValues();
    const header = rows[0].map(h => String(h).trim());
    const col = {};
    Object.keys(COLUMNS).forEach(key => {
      col[key] = header.indexOf(COLUMNS[key]);
      if (col[key] < 0) throw new Error("Column not found: " + COLUMNS[key]);
    });
    let status = header.indexOf(STATUS_HEADER);
    if (status < 0) {
      status = header.length;
      sheet.getRange(1, status + 1).setValue(STATUS_HEADER);
    }

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row[status] || !row.some(v => String(v).startsWith(CONSENT_PREFIX))) continue;
      if (MailApp.getRemainingDailyQuota() < 1) break;   // left blank, so a later run sends it
      const program = String(row[col.program]).trim(), email = String(row[col.email]).trim();
      let result;
      try {
        send(program, String(row[col.name]), email);
        result = "Email Shared " + Utilities.formatDate(new Date(), "Asia/Kolkata", "dd-MMM-yyyy HH:mm");
      } catch (err) {
        result = "Error: " + err.message;
      }
      const cell = sheet.getRange(i + 1, status + 1);
      cell.setValue(result);                        // first the status here, then the leads sheets
      SpreadsheetApp.flush();
      if (result.startsWith("Error")) continue;
      try {
        const found = updateLead(program, email, row[col.mobile]);
        cell.setValue(result + (found ? "; leads updated: " + found : "; not in leads sheet"));
      } catch (err) {
        cell.setValue(result + "; leads not updated: " + err.message);   // the email did go, so don't resend
      }
      SpreadsheetApp.flush();
    }
  } finally {
    lock.releaseLock();
  }
}

function send(program, name, email) {
  if (/[,;\s]/.test(email)) throw new Error("Invalid email address");
  // The name is typed by the public: keep letters only, so links can't be mailed in our name.
  const safeName = name.replace(/[^\p{L}\p{M} '-]/gu, " ").trim().slice(0, 60) || "there";
  MailApp.sendEmail({
    to: email,
    subject: program + " curriculum | Uplift Learning Lab",
    body: "Hello " + safeName + ",\n\n" +
          "Thank you for your interest in " + program + ". The curriculum is attached.\n\n" +
          "Questions? Reply to this email or WhatsApp us at +91 9000231332.\n\n" +
          "Uplift Learning Lab\nhttps://upliftlearninglab.com",
    name: "Uplift Learning Lab",
    replyTo: "info@upliftlearninglab.com",
    attachments: [findPdf(program).getBlob()]
  });
}
