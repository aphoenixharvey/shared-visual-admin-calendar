/**
 * Visual Shared Administrative Calendar: the online version
 * Copyright (c) 2026 Phoenix Harvey. Not open source.
 * PolyForm Internal Use License 1.0.0: https://polyformproject.org/licenses/internal-use/1.0.0
 *
 * Puts the calendar at one web address for your company. The dates are saved with this script,
 * or in a Google Sheet if you opened the script from one.
 * Each person's page is built here, from only the dates they can see, before it is sent to them.
 * To set it up, follow "Put it online" in the README.
 *
 * The page can only call functions whose names don't end in an underscore.
 * There are three: doGet, saveCalendar and saveRoster. The two that save check for an admin first.
 *
 * @OnlyCurrentDoc
 */

// The first row of the Dates tab. The page sends and reads the columns in this order.
const COLUMNS = [
  "Title", "Teams", "Kind", "Owner", "Status", "Start", "End", "Repeats", "Repeat until",
  "Where", "Notes", "Privacy", "Also share with",
];
const TEAMS = COLUMNS.indexOf("Teams");
const PRIVACY = COLUMNS.indexOf("Privacy");
const SHARE = COLUMNS.indexOf("Also share with");
const DATE_COLUMNS = ["Start", "End", "Repeat until"].map(name => COLUMNS.indexOf(name) + 1);

const ADMINS = "Admins";
const EVERYONE = "Everyone";
const WHOLE_COMPANY = "Whole company";
const CELL_LIMIT = 40000; // a Sheet's cell can hold 50,000 characters
const PIECE_LIMIT = 8000; // without a Sheet, Google allows 9 KB in each saved piece
const STORAGE_LIMIT = 450000; // and 500 KB in all

/* ---------- Opening the calendar ---------- */

function doGet() {
  const email = visitor_();
  if (!email) return message_("Sign in with your company Google account, then open this link again.");
  const page = readPage_();
  if (!page) {
    return message_("The calendar page is missing. In Apps Script, select + next to Files, then HTML, and name it "
      + "index. Paste in everything from index.html, save, then deploy a new version.");
  }
  const calendarData = /(<script type="application\/json" id="calendar-data">)([\s\S]*?)(<\/script>)/;
  const demo = calendarData.exec(page);
  if (!demo) return message_("The index file isn't right. Copy everything in index.html and paste it there again, "
    + "save, then deploy a new version.");

  rememberOwner_(email);
  const book = readBook_();
  const data = isAdmin_(email, book) ? adminData_(book, JSON.parse(demo[2])) : viewerData_(email, book);
  if (!data) return message_("You don't have access to this calendar. Ask the person who runs it to add you.");

  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return show_(page.replace(calendarData, (_, open, old, close) => open + json + close));
}

// File names are case-sensitive in Apps Script, so this also finds a page named Index
function readPage_() {
  for (const name of ["index", "Index"]) {
    try {
      return HtmlService.createHtmlOutputFromFile(name).getContent();
    } catch { /* try the next name */ }
  }
  return "";
}

const visitor_ = () => clean_(Session.getActiveUser().getEmail());

// The first admin is the person who set this up. The script runs as them, so when they open
// the link, the visitor and the person it runs as are the same. This is only decided once.
function rememberOwner_(email) {
  const saved = PropertiesService.getScriptProperties();
  const runsAs = clean_(Session.getEffectiveUser().getEmail());
  if (!saved.getProperty("owner") && email === runsAs) saved.setProperty("owner", email);
}

function show_(html) {
  return HtmlService.createHtmlOutput(html)
    .setTitle("Shared calendar")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function message_(text) {
  return show_(`<p style="font: 18px/1.5 sans-serif; margin: 15vh auto; max-width: 30em">${text}</p>`);
}

// Admins get everything. Until the first save, they see the demo.
function adminData_(book, demo) {
  const online = {
    stamp: book.stamp,
    link: ScriptApp.getService().getUrl(),
    access: book.access,
    roster: book.roster,
  };
  if (!book.settings) return { ...demo, id: "online", online };
  return { ...book.settings, id: "online", events: [], rows: book.dates, online };
}

// Everyone else gets only the dates they can see, without privacy levels or sharing lists
function viewerData_(email, book) {
  const isReady = book.settings && !(book.settings.samples || []).length; // nobody else sees the demo
  if (!isReady) return null;
  const viewers = viewersFor_(email, book);
  if (!viewers.length) return null;

  const rows = book.dates
    .filter(row => viewers.some(viewer => canSee_(viewer, row)))
    .map(row => row.map((cell, i) => (i === PRIVACY || i === SHARE ? "" : cell)));
  const order = teamsIn_(book.dates);
  const colors = Object.fromEntries(teamsIn_(rows).map(team => [team, order.indexOf(team)]));
  const { name, yearStart, layout, brand } = book.settings;
  const viewFor = viewers.map(viewer => viewer.name).join(" and ");
  return { id: "online", name, sub: "", yearStart, layout, brand, viewFor, colors, events: [], rows };
}

/* ---------- Who can see what ----------
   canSee_ follows the same rules as canSee in index.html. If you change one, change both. */

// The person who set this up is always an admin. They can add others.
const isAdmin_ = (email, book) => email === book.owner || (book.access[email] || []).includes(ADMINS);

// The views one person has: the company's, any they were given, and their function's from the roster
function viewersFor_(email, book) {
  const given = book.access[email] || [];
  const companyWide = book.settings.companyWide !== false;
  if (!companyWide && !given.length) return [];

  const person = book.roster.find(([, address]) => address === email);
  const names = [...given, ...(person ? list_(person[2]) : [])].map(clean_);
  const company = { name: WHOLE_COMPANY, functions: [], level: "company" };
  const added = book.settings.viewers || [];
  const functions = teamsIn_(book.dates)
    .filter(team => !added.some(viewer => viewer.name === team))
    .map(team => ({ name: team, functions: [team], level: "function" }));
  return [company, ...functions, ...added].filter(viewer =>
    (viewer === company && companyWide) || names.includes(clean_(viewer.name)));
}

function canSee_(viewer, row) {
  const privacy = privacyOf_(row);
  const teams = list_(row[TEAMS]);
  const forEveryone = teams.some(isEveryone_);
  if (privacy === "admin") return false;
  if (list_(row[SHARE]).includes(viewer.name)) return true;
  if (!["company", "function", "restricted"].includes(viewer.level)) return false;
  if (privacy === "company" || (privacy === "function" && forEveryone)) return true;
  const cleared = viewer.level === "restricted" || (viewer.level === "function" && privacy === "function");
  const follows = viewer.functions === "all" || viewer.functions.some(team => teams.includes(team));
  return cleared && (follows || forEveryone);
}

// Blank means the functions involved. Anything unclear is treated as private.
function privacyOf_(row) {
  const levels = {
    "": "function",
    "functions involved": "function",
    "function": "function",
    "whole company": "company",
    "company": "company",
    "restricted": "restricted",
  };
  const text = clean_(row[PRIVACY]);
  return Object.hasOwn(levels, text) ? levels[text] : "admin";
}

const isEveryone_ = name => /^(everyone|all|all teams)$/i.test(name);

// Functions in the order they first appear, which also sets their colors
function teamsIn_(rows) {
  const lists = rows.map(row => list_(row[TEAMS]));
  const teams = lists.filter(teams => !teams.some(isEveryone_)).flat();
  return teams.length || !rows.length ? [...new Set(teams)] : [EVERYONE];
}

/* ---------- Saving ---------- */

function saveCalendar(json) {
  return asAdmin_(book => {
    const { stamp, settings, dates, access } = JSON.parse(json);
    if (stamp !== book.stamp) throw new Error("Someone else changed the calendar since you opened it.");
    const text = JSON.stringify(settings);
    const pieces = [];
    for (let i = 0; i < text.length; i += CELL_LIMIT) pieces.push([text.slice(i, i + CELL_LIMIT)]);

    writeTab_("Dates", [COLUMNS, ...dates], DATE_COLUMNS);
    const accessRows = Object.entries(access).map(([email, names]) => [email, names.join("; ")]);
    writeTab_("Access", [["Email", "Access"], ...accessRows]);
    writeTab_("Settings", [["Saved by the calendar. Please don't edit this tab."], ...pieces]);
    return readBook_().stamp;
  });
}

// Replaces the roster with an uploaded one, and returns what was read from it
function saveRoster(json) {
  return asAdmin_(() => {
    const sheet = SpreadsheetApp.getActiveSpreadsheet()?.getSheetByName("Roster");
    if (sheet && sheet.getRange("A1").getFormula()) {
      throw new Error("The Roster tab is connected to another Sheet. Clear that tab before you upload a file.");
    }
    const people = readRoster_(JSON.parse(json));
    if (!people.length) throw new Error("The first row needs a Name column and an Email column, with people below it.");
    writeTab_("Roster", [["Name", "Email", "Function"], ...people]);
    return people;
  });
}

// Runs a change only for an admin, and only one change at a time
function asAdmin_(change) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const book = readBook_();
    const email = visitor_();
    if (!email || !isAdmin_(email, book)) throw new Error("Only an admin can change the calendar.");
    return change(book);
  } finally {
    lock.releaseLock();
  }
}

/* ---------- Where everything is kept ----------
   There are four tables: Dates, Access, Roster and Settings. With a Sheet, each one is a tab.
   Without a Sheet, each one is compressed and saved with this script. */

function readBook_() {
  const [headings, ...dates] = readTab_("Dates", COLUMNS.length);
  if (headings && headings.join() !== COLUMNS.join()) {
    throw new Error(`The first row of the Dates tab should be: ${COLUMNS.join(", ")}`);
  }
  const accessRows = readTab_("Access", 2).slice(1);
  const settings = readTab_("Settings", 1).slice(1).flat().join("");
  return {
    owner: PropertiesService.getScriptProperties().getProperty("owner"),
    dates,
    access: Object.fromEntries(accessRows.map(([email, names]) => [clean_(email), list_(names)])),
    roster: readRoster_(readTab_("Roster", 10)),
    settings: settings ? JSON.parse(settings) : null,
    // Changes whenever anything is edited, so one admin can't overwrite another
    stamp: Utilities.base64Encode(Utilities.computeDigest(
      Utilities.DigestAlgorithm.MD5, JSON.stringify([dates, accessRows, settings]), Utilities.Charset.UTF_8)),
  };
}

// Finds the name, email and function columns, whatever order they're in
function readRoster_([headings = [], ...rows]) {
  const find = pattern => headings.findIndex(heading => pattern.test(heading));
  const email = find(/e-?mail/i), name = find(/^(?!.*e-?mail).*name/i), team = find(/function|department|team/i);
  if (email < 0 || name < 0) return [];
  return rows
    .filter(row => /^\S+@\S+$/.test(String(row[email]).trim()))
    .map(row => [row[name], clean_(row[email]), row[team] || ""].map(cell => String(cell).trim()));
}

function readTab_(name, width) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) return readPieces_(name);
  const sheet = book.getSheetByName(name);
  if (!sheet || !sheet.getLastRow()) return [];
  const zone = book.getSpreadsheetTimeZone();
  const text = cell => {
    if (cell instanceof Date) return Utilities.formatDate(cell, zone, "yyyy-MM-dd");
    return String(cell).replace(/^'(?=[=+\-@'])/, "");
  };
  const columns = Math.min(width, sheet.getMaxColumns());
  return sheet.getRange(1, 1, sheet.getLastRow(), columns).getValues().map(row => row.map(text));
}

function writeTab_(name, rows, dateColumns = []) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) return writePieces_(name, rows);
  const sheet = book.getSheetByName(name) || book.insertSheet(name);
  const width = rows[0].length;
  const missingRows = rows.length - sheet.getMaxRows();
  if (missingRows > 0) sheet.insertRowsAfter(sheet.getMaxRows(), missingRows);

  const oldLength = sheet.getLastRow();
  const range = sheet.getRange(1, 1, rows.length, width);
  range.setNumberFormat("@"); // plain text, so "3/4" isn't turned into a date
  if (rows.length > 1) {
    for (const column of dateColumns) {
      sheet.getRange(2, column, rows.length - 1, 1).setNumberFormat("yyyy-mm-dd");
    }
  }
  // A leading ' stops Sheets from running text as a formula
  range.setValues(rows.map(row => row.map(cell => (/^[=+\-@']/.test(cell) ? `'${cell}` : String(cell)))));
  if (oldLength > rows.length) sheet.getRange(rows.length + 1, 1, oldLength - rows.length, width).clearContent();
  sheet.setFrozenRows(1);
  SpreadsheetApp.flush();
}

function readPieces_(name) {
  const saved = PropertiesService.getScriptProperties().getProperties();
  const total = Number(saved[`${name} pieces`] || 0);
  if (!total) return [];
  const text = Array.from({ length: total }, (_, i) => saved[`${name} ${i}`]).join("");
  const zipped = Utilities.newBlob(Utilities.base64Decode(text), "application/x-gzip");
  return JSON.parse(Utilities.ungzip(zipped).getDataAsString());
}

function writePieces_(name, rows) {
  const store = PropertiesService.getScriptProperties();
  const saved = store.getProperties();
  const isOld = key => key.startsWith(`${name} `);
  const text = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(rows))).getBytes());
  const others = Object.keys(saved).filter(key => !isOld(key)).reduce((sum, key) => sum + saved[key].length, 0);
  if (others + text.length > STORAGE_LIMIT) {
    throw new Error("The calendar is full. Use a smaller logo or roster, or keep the calendar in a Google Sheet.");
  }

  const pieces = {};
  let total = 0;
  for (let i = 0; i < text.length; i += PIECE_LIMIT) {
    pieces[`${name} ${total++}`] = text.slice(i, i + PIECE_LIMIT);
  }
  pieces[`${name} pieces`] = String(total);
  store.setProperties(pieces);
  Object.keys(saved).filter(key => isOld(key) && !(key in pieces)).forEach(key => store.deleteProperty(key));
}

/* ---------- Text ---------- */

const clean_ = text => String(text || "").trim().toLowerCase();
const list_ = text => String(text).split(/[;,]/).map(name => name.trim()).filter(Boolean);
