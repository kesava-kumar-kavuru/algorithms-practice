import { aStar } from "./astar.js";

export let enemy = { r: 14, c: 14 };

export function moveEnemy(player) {
  const path = aStar(enemy, player);
  if (path.length > 1) enemy = path[1];
}

export function resetEnemy() {
  enemy = { r: 14, c: 14 };
}
