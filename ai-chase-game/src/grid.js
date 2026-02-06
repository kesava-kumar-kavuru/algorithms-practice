export const ROWS = 15;
export const COLS = 15;

export const grid = [];
export const blocked = [];
const gridEl = document.getElementById("grid");

export function createGrid(reserved = [], blockChance = 0.18) {
  grid.length = 0;
  blocked.length = 0;
  gridEl.innerHTML = "";

  gridEl.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

  const reservedSet = new Set(reserved.map(pos => `${pos.r},${pos.c}`));

  for (let r = 0; r < ROWS; r++) {
    const row = [];
    const blockedRow = [];
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      gridEl.appendChild(cell);
      row.push(cell);

      const isReserved = reservedSet.has(`${r},${c}`);
      const isBlock = !isReserved && Math.random() < blockChance;
      blockedRow.push(isBlock);
      if (isBlock) cell.classList.add("block");
    }
    grid.push(row);
    blocked.push(blockedRow);
  }
}

export function draw(player, enemy, goal) {
  grid.flat().forEach(cell =>
    cell.classList.remove("player", "enemy", "goal")
  );

  grid[player.r][player.c].classList.add("player");
  grid[enemy.r][enemy.c].classList.add("enemy");
  grid[goal.r][goal.c].classList.add("goal");
}

export function isValid(r, c) {
  return r >= 0 && c >= 0 && r < ROWS && c < COLS && !blocked[r][c];
}
