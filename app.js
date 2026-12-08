/* Robotics Club Arcade — automatic score bridge */
const API_URL = "https://script.google.com/macros/s/AKfycbwVOVDgol4pL-qcukvTQYQnT2EQIuVRChSGrlhYWQGZeQrOhIeOI8rXZ_JjG8o5LEgpvA/exec";
const GAME_EMBED_URL = "https://arcade.makecode.com/---run?id=S05993-32471-88962-62819";
const MAKECODE_ORIGIN = "https://arcade.makecode.com";
const form = document.getElementById("score-form");
const message = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");
const leaderboard = document.getElementById("leaderboard");
let gameIframe = null;
let currentPlayer = localStorage.getItem("roboticsArcadePlayer") || "";

function setupGame() {
  if (!GAME_EMBED_URL) return;
  const frame = document.getElementById("game-frame");
  frame.replaceChildren();
  gameIframe = document.createElement("iframe");
  gameIframe.src = GAME_EMBED_URL;
  gameIframe.title = "Robotics Club Arcade game";
  gameIframe.allow = "autoplay; fullscreen";
  gameIframe.loading = "lazy";
  frame.appendChild(gameIframe);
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
  const callbackName = "arcadeLeaderboardCallback";
  const oldScript = document.getElementById("leaderboard-jsonp"); if (oldScript) oldScript.remove();
  window[callbackName] = (data) => { showRows(data && data.rows ? data.rows : []); delete window[callbackName]; };
  const script = document.createElement("script"); script.id = "leaderboard-jsonp";
  script.src = API_URL + "?action=leaderboard&callback=" + callbackName + "&_=" + Date.now();
  script.onerror = () => { leaderboard.textContent = "რეიტინგის ჩატვირთვა ვერ მოხერხდა. გადაამოწმე API-ის მისამართი."; delete window[callbackName]; };
  document.body.appendChild(script);
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const player = document.getElementById("player-name").value.trim();
  if (player.length < 2 || player.length > 16) {
    message.textContent = "ფსევდონიმი უნდა შეიცავდეს 2-დან 16 სიმბოლომდე.";
    return;
  }
  currentPlayer = player.replace(/[<>]/g, "");
  localStorage.setItem("roboticsArcadePlayer", currentPlayer);
  message.textContent = "ფსევდონიმი შენახულია. ითამაშე — ქულა ავტომატურად ჩაიწერება.";
});
document.getElementById("player-name").value = currentPlayer;

async function saveGameScore(score) {
  if (!currentPlayer) {
    message.textContent = "ჯერ მიუთითე შენი ფსევდონიმი და დააჭირე შენახვას.";
    return;
  }
  if (!Number.isInteger(score) || score < 0 || score > 999999) return;
  submitButton.disabled = true;
  message.textContent = "თამაშის შედეგი იგზავნება...";
  try {
    await fetch(API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type":"text/plain;charset=utf-8"},
      body: JSON.stringify({player: currentPlayer, score, game: "arcade-01"})
    });
    message.textContent = "შედეგის გაგზავნის მოთხოვნა შესრულდა. რეიტინგი მალე განახლდება.";
    window.setTimeout(loadLeaderboard, 3000);
  } catch (error) {
    message.textContent = "შედეგის გაგზავნა ვერ მოხერხდა. სცადე ხელახლა.";
  } finally {
    submitButton.disabled = false;
  }
}

/* The MakeCode game must post {type:"ROBOTICS_ARCADE_SCORE", score: number} to its parent window. */
window.addEventListener("message", (event) => {
  if (event.origin !== MAKECODE_ORIGIN || !gameIframe || event.source !== gameIframe.contentWindow) return;
  const data = event.data;
  if (data && data.type === "ROBOTICS_ARCADE_SCORE") saveGameScore(Number(data.score));
});

document.getElementById("refresh-button").addEventListener("click", loadLeaderboard);
setupGame();
loadLeaderboard();
