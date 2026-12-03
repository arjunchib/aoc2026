const compareSecondItem = ([, a]: [number, number], [, b]: [number, number]) =>
  a - b;

export function part1(input: string) {
  const ids = input.split("\n").map((x) => parseInt(x));

  const counts = new Map<number, number>();

  for (const id of ids) {
    const value = counts.getOrInsert(id, 0);
    counts.set(id, value + 1);
  }

  return counts
    .entries()
    .toArray()
    .sort(compareSecondItem)
    .slice(-3)
    .reduce((acc, [id, _count]) => id * acc, 1);
}

export function part2(input: string) {
  const ids = input.split("\n").map((x) => parseInt(x));

  const counts = new Map<number, number>();

  for (const id of ids) {
    const value = counts.getOrInsert(id, 0);
    counts.set(id, value + 1);
  }

  return counts
    .entries()
    .toArray()
    .sort(compareSecondItem)
    .reverse()
    .slice(-3)
    .reduce((acc, [id, _count]) => id * acc, 1);
}
