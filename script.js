const symbols = ["🍉","🍋","🍇","🍓","🍒","🥝","🍍","🥑","🍑","🍊","🥥","🍈","🫐","🍐","🌽","🥕","🍄","🌻"];
const board = document.getElementById("board");
const difficulty = document.getElementById("difficulty");
const movesEl = document.getElementById("moves");
const timeEl = document.getElementById("time");
const pairsEl = document.getElementById("pairs");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const message = document.getElementById("message");
const hintMode = document.getElementById("hintMode");
const quickStart = document.getElementById("quickStart");
const winModal = document.getElementById("winModal");

let cards = [], firstCard = null, secondCard = null, lockBoard = false;
let moves = 0, matchedPairs = 0, pairCount = 12, seconds = 0, timer = null, started = false, hintChoices = [];

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
function formatTime(total) {
  const mins = Math.floor(total / 60).toString().padStart(2, "0");
  const secs = (total % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}
function startTimer() {
  if (started) return;
  started = true;
  timer = setInterval(() => {
    seconds++;
    timeEl.textContent = formatTime(seconds);
  }, 1000);
}
function setMessage(text, kind = "") {
  message.textContent = text;
  message.className = `message ${kind}`;
}
function createGame() {
  clearInterval(timer);
  timer = null; started = false; seconds = 0; moves = 0; matchedPairs = 0;
  firstCard = null; secondCard = null; lockBoard = false; hintChoices = [];
  const size = difficulty.value;
  pairCount = size === "easy" ? 8 : size === "hard" ? 18 : 12;
  const deck = shuffle([...symbols.slice(0, pairCount), ...symbols.slice(0, pairCount)]);
  board.className = `board ${size}`;
  board.innerHTML = "";
  deck.forEach((symbol, index) => {
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.dataset.symbol = symbol;
    card.dataset.index = index;
    card.setAttribute("aria-label", "Face-down memory card");
    card.innerHTML = `<span class="card-back">✦</span><span class="card-face">${symbol}</span>`;
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
  updateStats();
  timeEl.textContent = "00:00";
  setMessage("Choose a card to begin. Remember where you see each symbol!");
  winModal.classList.add("hidden");
  if (quickStart.checked) {
    lockBoard = true;
    const all = [...board.children];
    all.forEach(card => card.classList.add("revealed"));
    setMessage("Quick-start: memorize the board! Cards will hide in 3 seconds.", "hint");
    setTimeout(() => {
      all.forEach(card => card.classList.remove("revealed"));
      lockBoard = false;
      setMessage("Ready! Find every matching pair.");
    }, 3000);
  }
}
function flipCard(card) {
  if (lockBoard || card.classList.contains("revealed") || card.classList.contains("matched")) return;
  startTimer();
  card.classList.add("revealed");
  card.setAttribute("aria-label", `Revealed card ${card.dataset.symbol}`);
  if (!firstCard) {
    firstCard = card;
    if (hintMode.checked) showHints(card);
    return;
  }
  secondCard = card;
  moves++;
  clearHints();
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    firstCard.setAttribute("aria-label", "Matched card");
    secondCard.setAttribute("aria-label", "Matched card");
    matchedPairs++;
    setMessage("Pair matched! Nice memory.", "success");
    resetTurn();
    updateStats();
    if (matchedPairs === pairCount) finishGame();
  } else {
    lockBoard = true;
    setMessage("Not a match. Keep the locations in mind!");
    updateStats();
    setTimeout(() => {
      firstCard.classList.remove("revealed");
      secondCard.classList.remove("revealed");
      firstCard.setAttribute("aria-label", "Face-down memory card");
      secondCard.setAttribute("aria-label", "Face-down memory card");
      resetTurn();
    }, 850);
  }
}
function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  hintChoices = [];
}
function showHints(card) {
  const candidates = shuffle([...board.children].filter(c => c !== card && !c.classList.contains("matched")));
  hintChoices = candidates.slice(0, 4);
  hintChoices.forEach(c => c.classList.add("hint-choice"));
  setMessage("Hint: four possible cards are highlighted. One matches your first card.", "hint");
}
function clearHints() {
  hintChoices.forEach(c => c.classList.remove("hint-choice"));
  hintChoices = [];
}
function updateStats() {
  movesEl.textContent = moves;
  pairsEl.textContent = `${matchedPairs} / ${pairCount}`;
  const progress = Math.round((matchedPairs / pairCount) * 100);
  progressText.textContent = `${progress}%`;
  progressBar.style.width = `${progress}%`;
}
function finishGame() {
  clearInterval(timer);
  const bestKey = `mindmatch-best-${difficulty.value}`;
  const previousBest = Number(localStorage.getItem(bestKey));
  if (!previousBest || moves < previousBest) localStorage.setItem(bestKey, moves);
  document.getElementById("bestScore").textContent = localStorage.getItem(bestKey) || "—";
  document.getElementById("finalMoves").textContent = moves;
  document.getElementById("finalTime").textContent = formatTime(seconds);
  winModal.classList.remove("hidden");
  setMessage("Board cleared! You found every pair.", "success");
}
document.getElementById("newGame").addEventListener("click", createGame);
document.getElementById("playAgain").addEventListener("click", createGame);
difficulty.addEventListener("change", createGame);
hintMode.addEventListener("change", () => {
  setMessage(hintMode.checked ? "Hint mode enabled. Four possible matches will be highlighted." : "Hint mode disabled.");
});
quickStart.addEventListener("change", createGame);
document.getElementById("bestScore").textContent = localStorage.getItem(`mindmatch-best-${difficulty.value}`) || "—";
createGame();
