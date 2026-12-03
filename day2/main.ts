const waypoints = "roygbv";

const mod = (n: number, d: number) => ((n % d) + d) % d;

export function part1(input: string) {
  const program = input.split("");

  let curr = 0;
  let dist = 0;

  for (const w of program) {
    const next = waypoints.indexOf(w);
    if (curr < next) {
      dist += next - curr;
    } else {
      dist += waypoints.length - curr + next;
    }
    curr = next;
  }

  return dist;
}

export function part2(input: string) {
  const program = input.split("");
  const counts = new Map();

  for (const waypoint of program) {
    const idx = waypoints.indexOf(waypoint);
    const count = counts.get(idx) || 0;
    counts.set(idx, count + 1);
  }

  let curr = 0;
  let dist = 0;
  let newProgram = "";

  const nextBestWaypoint = () => {
    for (let i = curr; i > curr - waypoints.length; i--) {
      const idx = mod(i, waypoints.length);
      const count = counts.get(idx);
      if (count > 0) {
        counts.set(idx, count - 1);
        return idx;
      }
    }
    throw new Error("Uh oh!");
  };

  for (let i = 0; i < program.length; i++) {
    const next = nextBestWaypoint();
    newProgram += waypoints[next];
    dist += distBetween(curr, next);
    curr = next;
  }

  // console.log(newProgram);

  return dist;
}

function distBetween(curr: number, next: number) {
  if (curr < next) {
    return next - curr;
  } else {
    return waypoints.length - curr + next;
  }
}
