"use strict";

/* ---------- Sabitler ve durum ---------- */
var TARGET = 100;
var EMOJIS = ["😎", "🦊", "🐼", "🚀"];
var DEFAULT_NAMES = ["Ayşe", "Mehmet", "Zeynep", "Bot Ali"];
var PIPS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

var playerCount = 4;
var savedNames = [], savedTypes = []; // kisi sayisi degisince isim/tip secimlerini koru
var players = [];       // { name, isBot, score }
var current = 0;
var round = 1;
var rolling = false;
var gameOver = false;
var botTimer = null;
function cancelBotTimer() {
  if (botTimer) { window.clearTimeout(botTimer); botTimer = null; }
}
var rollTimer = null;
var winnerTimer = null;
function cancelWinnerTimer() {
  if (winnerTimer) { window.clearTimeout(winnerTimer); winnerTimer = null; }
}
function cancelRoll() {
  if (rollTimer) { window.clearInterval(rollTimer); rollTimer = null; }
  rolling = false;
  var d1 = $("die1"), d2 = $("die2");
  if (d1) d1.classList.remove("rolling");
  if (d2) d2.classList.remove("rolling");
}

var $ = function (id) { return document.getElementById(id); };

/* ---------- Zar çizimi ---------- */
function drawDie(el, value) {
  el.innerHTML = "";
  el.classList.toggle("red", value === 1);
  for (var i = 0; i < 9; i++) {
    var pip = document.createElement("div");
    pip.className = "pip" + (PIPS[value].indexOf(i) >= 0 ? " on" : "");
    el.appendChild(pip);
  }
}
function randDie() { return 1 + Math.floor(Math.random() * 6); }

/* ---------- Kurulum ekranı ---------- */
function renderSetupRows() {
  var box = $("playerRows");
  // Kisi sayisi degisince yazilmis isim/tip secimlerini koru (satirlar yeniden kurulurken kaybolmasin)
  var j;
  var oldInputs = box.querySelectorAll('input[type="text"]');
  var oldSelects = box.querySelectorAll("select");
  for (j = 0; j < oldInputs.length; j++) savedNames[j] = oldInputs[j].value;
  for (j = 0; j < oldSelects.length; j++) savedTypes[j] = oldSelects[j].value;
  box.innerHTML = "";
  for (var i = 0; i < playerCount; i++) {
    var row = document.createElement("div");
    row.className = "prow";
    var nameVal = savedNames[i] !== undefined ? savedNames[i] : DEFAULT_NAMES[i];
    var typeVal = savedTypes[i] || (DEFAULT_NAMES[i].indexOf("Bot") === 0 ? "bot" : "human");
    row.innerHTML =
      '<div class="avatar">' + EMOJIS[i] + "</div>" +
      '<input type="text" id="name' + i + '" maxlength="14" value="' + escapeHtml(nameVal) + '" aria-label="Oyuncu adı">' +
      '<select id="type' + i + '" aria-label="Oyuncu tipi">' +
        '<option value="human"' + (typeVal === "human" ? " selected" : "") + '>👤 İnsan</option>' +
        '<option value="bot"' + (typeVal === "bot" ? " selected" : "") + ">🤖 Bot</option>" +
      "</select>";
    box.appendChild(row);
  }
}
$("countSeg").addEventListener("click", function (e) {
  if (!e.target.dataset || !e.target.dataset.count) return;
  playerCount = parseInt(e.target.dataset.count, 10);
  var btns = $("countSeg").querySelectorAll("button");
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle("active", parseInt(btns[i].dataset.count, 10) === playerCount);
  }
  renderSetupRows();
});

/* ---------- Oyun başlatma ---------- */
function startGame() {
  cancelBotTimer(); cancelRoll(); cancelWinnerTimer();
  players = [];
  for (var i = 0; i < playerCount; i++) {
    var name = $("name" + i).value.trim() || DEFAULT_NAMES[i];
    var isBot = $("type" + i).value === "bot";
    players.push({ name: name, emoji: EMOJIS[i], isBot: isBot, score: 0 });
  }
  current = 0; round = 1; rolling = false; gameOver = false;
  $("log").innerHTML = "";
  drawDie($("die1"), 6); drawDie($("die2"), 6);
  $("resultText").textContent = "Zarları sallamak için düğmeye bas 👇";
  $("setupScreen").classList.add("hidden");
  $("gameScreen").classList.remove("hidden");
  $("winnerOverlay").classList.add("hidden");
  renderScoreboard();
  updateTurnUI();
  maybeBotMove();
}
$("startBtn").addEventListener("click", startGame);
$("restartBtn").addEventListener("click", function () {
  cancelBotTimer(); cancelRoll(); cancelWinnerTimer();
  $("gameScreen").classList.add("hidden");
  $("setupScreen").classList.remove("hidden");
});
$("backSetupBtn").addEventListener("click", function () {
  cancelBotTimer(); cancelRoll(); cancelWinnerTimer();
  $("winnerOverlay").classList.add("hidden");
  $("gameScreen").classList.add("hidden");
  $("setupScreen").classList.remove("hidden");
});
$("playAgainBtn").addEventListener("click", function () {
  $("winnerOverlay").classList.add("hidden");
  startGameKeepPlayers();
});
function startGameKeepPlayers() {
  cancelBotTimer(); cancelRoll(); cancelWinnerTimer();
  for (var i = 0; i < players.length; i++) players[i].score = 0;
  current = 0; round = 1; rolling = false; gameOver = false;
  $("log").innerHTML = "";
  drawDie($("die1"), 6); drawDie($("die2"), 6);
  $("resultText").textContent = "Zarları sallamak için düğmeye bas 👇";
  renderScoreboard();
  updateTurnUI();
  maybeBotMove();
}

/* ---------- Skor tablosu ---------- */
function renderScoreboard() {
  var box = $("scoreboard");
  box.innerHTML = "";
  players.forEach(function (p, i) {
    var card = document.createElement("div");
    card.className = "p-card" + (i === current && !gameOver ? " active" : "");
    var pct = Math.min(100, Math.round((p.score / TARGET) * 100));
    card.innerHTML =
      '<div class="p-name">' + p.emoji + " " + escapeHtml(p.name) + "</div>" +
      '<div class="p-score">' + p.score + ' <span class="p-tag">puan</span></div>' +
      '<div class="p-tag">' + (p.isBot ? "🤖 Bot" : "👤 İnsan") + " · hedef 100</div>" +
      '<div class="bar"><div style="width:' + pct + '%"></div></div>';
    box.appendChild(card);
  });
  $("roundPill").textContent = "Tur " + round;
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* ---------- Puan hesabı ---------- */
function computePoints(d1, d2) {
  var total = d1 + d2;
  var points = total;
  var bonuses = [];
  if (d1 === d2) { points += 10; bonuses.push("Çift! +10"); }
  if (total === 7) { points += 7; bonuses.push("Şanslı 7! +7"); }
  if (d1 === 6 && d2 === 6) { points += 15; bonuses.push("BALOT! +15 👑"); }
  return { total: total, points: points, bonuses: bonuses };
}

/* ---------- Küçük ses efekti (dosya/asset gerektirmez) ---------- */
function blip(freq) {
  try {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    var ctx = new Ctx();
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = "triangle"; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.2);
  } catch (e) { /* ses desteklenmezse sessizce geç */ }
}

/* ---------- Zar atma ---------- */
function updateTurnUI() {
  var p = players[current];
  if (!p) return;
  $("turnText").textContent = p.emoji + " Sıra: " + p.name + (p.isBot ? " (bot)" : "");
  $("botNote").textContent = p.isBot ? "Bot düşünüyor… 🤖" : "Zarını at bakalım!";
  $("rollBtn").disabled = p.isBot || rolling || gameOver;
  $("rollBtn").textContent = p.isBot ? "🤖 Bot atıyor…" : "🎲 Zar At";
}
function maybeBotMove() {
  if (gameOver || rolling || !players[current] || !players[current].isBot) return;
  cancelBotTimer(); cancelRoll(); cancelWinnerTimer();
  botTimer = window.setTimeout(function () { botTimer = null; rollDice(); }, 1000);
}
function rollDice() {
  if (rolling || gameOver) return;
  if ($("gameScreen").classList.contains("hidden")) return; // kurulum ekranindayken gecmis bot timer'i zar atmasin
  rolling = true;
  updateTurnUI();

  var die1 = $("die1"), die2 = $("die2");
  die1.classList.add("rolling"); die2.classList.add("rolling");

  var final1 = randDie(), final2 = randDie();
  var ticks = 0;
  rollTimer = window.setInterval(function () {
    if ($("gameScreen").classList.contains("hidden")) { cancelRoll(); return; }
    ticks++;
    drawDie(die1, randDie());
    drawDie(die2, randDie());
    if (ticks >= 6) {
      window.clearInterval(rollTimer); rollTimer = null;
      die1.classList.remove("rolling"); die2.classList.remove("rolling");
      drawDie(die1, final1); drawDie(die2, final2);
      blip(final1 === final2 ? 880 : 520);
      settleRoll(final1, final2);
    }
  }, 130);
}
function settleRoll(d1, d2) {
  if ($("gameScreen").classList.contains("hidden")) { rolling = false; return; }
  var p = players[current];
  var r = computePoints(d1, d2);
  p.score += r.points;

  var bonusHtml = r.bonuses.length
    ? ' <span class="bonus">(' + r.bonuses.join(" · ") + ")</span>" : "";
  $("resultText").innerHTML =
    "<b>" + escapeHtml(p.name) + "</b>: " + d1 + " + " + d2 + " = " + r.total +
    " → <b>+" + r.points + " puan</b>" + bonusHtml + "<br>Toplam: " + p.score + " puan";

  addLog("Tur " + round + " • <b>" + escapeHtml(p.name) + "</b> " + p.emoji +
    ": " + d1 + "+" + d2 + " = +" + r.points + " puan" +
    (r.bonuses.length ? " (" + r.bonuses.join(", ") + ")" : "") +
    " → " + p.score + " puan");

  rolling = false;
  renderScoreboard();

  if (p.score >= TARGET) {
    gameOver = true;
    updateTurnUI();
    winnerTimer = window.setTimeout(function () { winnerTimer = null; showWinner(p); }, 650);
    return;
  }

  current++;
  if (current >= players.length) { current = 0; round++; }
  renderScoreboard();
  updateTurnUI();
  maybeBotMove();
}
function addLog(html) {
  var log = $("log");
  if (log.firstChild && log.firstChild.textContent.indexOf("Henüz") === 0) log.innerHTML = "";
  var li = document.createElement("li");
  li.innerHTML = html;
  log.insertBefore(li, log.firstChild);
}
$("rollBtn").addEventListener("click", rollDice);

/* ---------- Kazanan akışı ---------- */
function showWinner(winner) {
  if ($("gameScreen").classList.contains("hidden")) return; // kurulum ekranindayken overlay acma
  $("winnerTitle").textContent = winner.emoji + " " + winner.name + " kazandı!";
  $("winnerSub").textContent = round + ". turda 100 puanı geçti 🎉";
  var sorted = players.slice().sort(function (a, b) { return b.score - a.score; });
  $("finalScores").innerHTML = sorted.map(function (p) {
    return "<li>" + p.emoji + " <b>" + escapeHtml(p.name) + "</b> — " + p.score + " puan" +
      (p === winner ? " 👑" : "") + "</li>";
  }).join("");
  $("winnerOverlay").classList.remove("hidden");
  launchConfetti();
  blip(660); window.setTimeout(function () { blip(880); }, 180);
}
function launchConfetti() {
  var colors = ["#ff6b35", "#ffc93c", "#1db954", "#7597de", "#ff4fa3"];
  for (var i = 0; i < 46; i++) {
    var c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (1.8 + Math.random() * 1.8) + "s";
    c.style.animationDelay = (Math.random() * 0.5) + "s";
    document.body.appendChild(c);
    window.setTimeout(function (el) { return function () { el.remove(); }; }(c), 4200);
  }
}

/* ---------- Başlangıç ---------- */
renderSetupRows();
drawDie($("die1"), 6);
drawDie($("die2"), 6);
