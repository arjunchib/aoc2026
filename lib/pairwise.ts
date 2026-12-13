export function pairwise<T>(arr: T[]) {
  const pairs: [T, T][] = [];
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      const a = arr[i];
      const b = arr[j];
      if (a == null || b == null) throw new Error("Missing element");
      pairs.push([a, b]);
    }
  }
  return pairs;
}
