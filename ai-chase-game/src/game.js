import { createGrid, draw, ROWS, COLS } from "./grid.js";
import { player, movePlayer, resetPlayer } from "./player.js";
import { enemy, moveEnemy, resetEnemy } from "./enemy.js";

let goal = { r: 14, c: 0 };
const status = document.getElementById("status");
const playAgainBtn = document.getElementById("play-again");
const difficultySelect = document.getElementById("difficulty");

let running = true;

function resolveTurn() {
  if (!running) return;

  moveEnemy(player);
  draw(player, enemy, goal);

  if (player.r === enemy.r && player.c === enemy.c) {
    end("❌ AI caught you!");
    return;
  }

  if (player.r === goal.r && player.c === goal.c) {
    end("🎉 You escaped!");
  }
}

function end(msg) {
  running = false;
  status.textContent = msg;
}

function randomGoal(exclude = []) {
  const blocked = new Set(exclude.map(pos => `${pos.r},${pos.c}`));
  let r = 0;
  let c = 0;

  do {
    r = Math.floor(Math.random() * ROWS);
    c = Math.floor(Math.random() * COLS);
  } while (blocked.has(`${r},${c}`));

  return { r, c };
}

function startGame() {
  resetPlayer();
  resetEnemy();
  goal = randomGoal([player, enemy]);
  status.textContent = "";
  running = true;
  const difficultyMap = {
    easy: 0.1,
    medium: 0.18,
    hard: 0.28
  };
  const blockChance = difficultyMap[difficultySelect.value] ?? 0.18;
  createGrid([player, enemy, goal], blockChance);
  draw(player, enemy, goal);
}

function handleMove(dr, dc) {
  if (!running) return;
  const moved = movePlayer(dr, dc);
  if (!moved) return;
  draw(player, enemy, goal);
  resolveTurn();
}

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn === playAgainBtn) return;
    handleMove(+btn.dataset.dr, +btn.dataset.dc);
  });
});

playAgainBtn.addEventListener("click", () => {
  startGame();
});

difficultySelect.addEventListener("change", () => {
  startGame();
});

window.addEventListener("keydown", event => {
  const keyMap = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1]
  };

  if (!keyMap[event.key]) return;
  event.preventDefault();
  const [dr, dc] = keyMap[event.key];
  handleMove(dr, dc);
});

startGame();
