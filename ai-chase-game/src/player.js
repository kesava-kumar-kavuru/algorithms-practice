import { isValid } from "./grid.js";

export let player = { r: 0, c: 0 };

export function movePlayer(dr, dc) {
  const nr = player.r + dr;
  const nc = player.c + dc;
  if (isValid(nr, nc)) {
    player = { r: nr, c: nc };
    return true;
  }
  return false;
}

export function resetPlayer() {
  player = { r: 0, c: 0 };
}
