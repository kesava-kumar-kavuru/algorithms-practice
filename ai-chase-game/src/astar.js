import { ROWS, COLS, isValid } from "./grid.js";

function h(a, b) {
  return Math.abs(a.r - b.r) + Math.abs(a.c - b.c);
}

export function aStar(start, goal) {
  const open = [start];
  const came = new Map();

  const g = Array.from({ length: ROWS }, () =>
    Array(COLS).fill(Infinity)
  );

  g[start.r][start.c] = 0;

  while (open.length) {
    open.sort((a, b) => g[a.r][a.c] + h(a, goal) - (g[b.r][b.c] + h(b, goal)));
    let cur = open.shift();

    if (cur.r === goal.r && cur.c === goal.c) {
      const path = [cur];
      while (came.has(`${cur.r},${cur.c}`)) {
        cur = came.get(`${cur.r},${cur.c}`);
        path.unshift(cur);
      }
      return path;
    }

    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (!isValid(nr, nc)) continue;

      const temp = g[cur.r][cur.c] + 1;
      if (temp < g[nr][nc]) {
        g[nr][nc] = temp;
        came.set(`${nr},${nc}`, cur);
        open.push({ r: nr, c: nc });
      }
    }
  }
  return [];
}
