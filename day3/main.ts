import { pairwise } from "../lib/pairwise";

function indexOfAll(arr: string, value: string) {
  const indices = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) indices.push(i);
  }
  return indices;
}

export function part1(input: string) {
  const rows = input
    .trim()
    .split("\n")
    .map((row) => indexOfAll(row, "#"));

  let total = 0;

  rows.forEach((row, index) => {
    pairwise(row).forEach(([a, b]) => {
      const length = Math.abs(b - a);
      const matchingRow = rows.at(index + length);
      if (!matchingRow) return;
      if (!matchingRow.includes(a)) return;
      if (!matchingRow.includes(b)) return;
      total += 1;
    });
  });

  return total;
}

export function part2(input: string) {
  // Ordered left to right, top to bottom
  const indices = input
    .trim()
    .split("\n")
    .flatMap((row, y) => indexOfAll(row, "#").map((x) => [x, y] as const));

  let total = 0;

  indices.forEach(([x1, y1]) => {
    indices.forEach(([x2, y2]) => {
      if (x1 <= x2 || y1 < y2) return;
      const x3 = x2 - (y2 - y1);
      const y3 = y2 + (x2 - x1);
      const x4 = x3 - (y3 - y2);
      const y4 = y3 + (x3 - x2);
      if (!indices.some(([x, y]) => x === x3 && y === y3)) return;
      if (!indices.some(([x, y]) => x === x4 && y === y4)) return;
      total += 1;
    });
  });

  return total;
}
