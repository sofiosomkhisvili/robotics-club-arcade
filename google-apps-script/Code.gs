/**
 * Robotics Club Arcade — Google Apps Script backend.
 * Create a Google Sheet, paste this code in Extensions > Apps Script,
 * set SPREADSHEET_ID, then Deploy as Web app (Execute as Me, access Anyone).
 * Public prototype: scores are not verified as genuinely earned in the game.
 */
const SPREADSHEET_ID = "14uQCgj0xish8r3uoMNjC0SwqMzMkOd0bOEXMizqftUA/edit?gid=0#gid=0";
const SHEET_NAME = "Scores";
function getSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) { sheet = spreadsheet.insertSheet(SHEET_NAME); sheet.appendRow(["Timestamp","Player","Score","Game"]); sheet.setFrozenRows(1); }
  return sheet;
}
function doPost(e) {
  try {
    const payload = JSON.parse((e.postData && e.postData.contents) || "{}");
    const player = String(payload.player || "").trim().replace(/[<>]/g, "");
    const score = Number(payload.score);
    const game = String(payload.game || "arcade-01").slice(0, 40);
    if (player.length < 2 || player.length > 16 || !Number.isInteger(score) || score < 0 || score > 999999) return json_({ok:false,error:"Invalid player or score"});
    getSheet_().appendRow([new Date(),player,score,game]);
    return json_({ok:true});
  } catch (err) { return json_({ok:false,error:String(err)}); }
}
function doGet(e) {
  const action = (e.parameter && e.parameter.action) || "leaderboard";
  if (action !== "leaderboard") return json_({ok:false});
  const values = getSheet_().getDataRange().getValues();
  const bestByPlayer = {};
  values.slice(1).forEach(row => {
    const player = String(row[1] || ""); const score = Number(row[2]);
    if (!player || !Number.isFinite(score)) return;
    if (!bestByPlayer[player] || score > bestByPlayer[player].score) bestByPlayer[player] = {player,score};
  });
  const result = {ok:true,rows:Object.values(bestByPlayer).sort((a,b)=>b.score-a.score).slice(0,10)};
  const callback = e.parameter && e.parameter.callback;
  if (callback && /^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(callback)) return ContentService.createTextOutput(callback+"("+JSON.stringify(result)+");").setMimeType(ContentService.MimeType.JAVASCRIPT);
  return json_(result);
}
function json_(data) { return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON); }
