function countOnes(n: bigint) {
  let count = 0;
  while (n > 0n) {
    n &= n - 1n;
    count++;
  }
  return count;
}

function choose2(n: number) {
  return (n * (n - 1)) / 2;
}

export function part1(input: string) {
  console.log(input.split("\n"));

  const rows = input
    .split("\n")
    .map((line) =>
      BigInt(`0b${line.replaceAll(".", "0").replaceAll("#", "1").trim()}`),
    );

  let total = 0;

  // every row expect last
  for (let i = 0; i < rows.length - 1; i++) {
    // every row after current row
    for (let j = i + 1; j < rows.length; j++) {
      const r1 = rows[i];
      const r2 = rows[j];
      if (r1 == null || r2 == null) throw new Error(`Missing rows: ${i}, ${j}`);
      console.log(i, j, choose2(countOnes(r1 & r2)));
      total += choose2(countOnes(r1 & r2));
    }
  }

  return total;
}

export function part2(input: string) {}
