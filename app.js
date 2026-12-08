/* Configure API_URL after deploying google-apps-script/Code.gs. */
const API_URL = "https://script.google.com/macros/s/AKfycbwVOVDgol4pL-qcukvTQYQnT2EQIuVRChSGrlhYWQGZeQrOhIeOI8rXZ_JjG8o5LEgpvA/exec";
const GAME_EMBED_URL = "https://arcade.makecode.com/---run?id=S05993-32471-88962-62819";
const form = document.getElementById("score-form");
const message = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");
const leaderboard = document.getElementById("leaderboard");

function setupGame() {
  if (!GAME_EMBED_URL) return;
  const frame = document.getElementById("game-frame");
  frame.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.src = GAME_EMBED_URL;
  iframe.title = "Robotics Club Arcade game";
  iframe.allow = "autoplay; fullscreen";
  iframe.loading = "lazy";
  frame.appendChild(iframe);
}
function showRows(rows) {
  leaderboard.replaceChildren();
  if (!rows || rows.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "რეიტინგში ჯერ შედეგები არ არის.";
    leaderboard.appendChild(empty);
    return;
  }
  rows.slice(0, 10).forEach((row, index) => {
    const item = document.createElement("div"); item.className = "rank-row";
    const rank = document.createElement("span"); rank.className = "rank-number"; rank.textContent = String(index + 1).padStart(2, "0");
    const name = document.createElement("span"); name.className = "rank-name"; name.textContent = row.player;
    const score = document.createElement("span"); score.className = "rank-score"; score.textContent = Number(row.score).toLocaleString("ka-GE") + " pts";
    item.append(rank, name, score); leaderboard.appendChild(item);
  });
}
function loadLeaderboard() {
  if (!API_URL) {
    leaderboard.innerHTML = '<div class="empty-state">რეიტინგის ჩასართავად app.js ფაილში უნდა დაემატოს Google Apps Script-ის Web App URL.</div>';
    return;
  }
  const callbackName = "arcadeLeaderboardCallback";
  const oldScript = document.getElementById("leaderboard-jsonp"); if (oldScript) oldScript.remove();
  window[callbackName] = (data) => { showRows(data && data.rows ? data.rows : []); delete window[callbackName]; };
  const script = document.createElement("script"); script.id = "leaderboard-jsonp";
  script.src = API_URL + "?action=leaderboard&callback=" + callbackName + "&_=" + Date.now();
  script.onerror = () => { leaderboard.textContent = "რეიტინგის ჩატვირთვა ვერ მოხერხდა. გადაამოწმე API-ის მისამართი."; delete window[callbackName]; };
  document.body.appendChild(script);
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!API_URL) { message.textContent = "ქულების შენახვა ჯერ ჩართული არ არის — ჯერ Google Sheets უნდა დავაკავშიროთ."; return; }
  const player = document.getElementById("player-name").value.trim();
  const score = Number(document.getElementById("score").value);
  if (player.length < 2 || player.length > 16 || !Number.isInteger(score) || score < 0 || score > 999999) { message.textContent = "შეამოწმე ფსევდონიმი და ქულა."; return; }
  submitButton.disabled = true; message.textContent = "იგზავნება...";
  try {
    await fetch(API_URL, {method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({player,score,game:"arcade-01"})});
    message.textContent = "შედეგი გაიგზავნა. რეიტინგი განახლდება რამდენიმე წამში.";
    form.reset(); window.setTimeout(loadLeaderboard, 2500);
  } catch (error) { message.textContent = "გაგზავნა ვერ მოხერხდა. სცადე ხელახლა."; }
  finally { submitButton.disabled = false; }
});
document.getElementById("refresh-button").addEventListener("click", loadLeaderboard);
setupGame(); loadLeaderboard();
