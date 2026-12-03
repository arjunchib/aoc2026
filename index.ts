import { readdirSync } from "fs";

const dayArg = Bun.argv.at(2);

function getLargestDay() {
  const files = readdirSync(".", { withFileTypes: true });
  return files
    .filter((f) => f.isDirectory() && f.name.startsWith("day"))
    .map((f) => parseInt(f.name.slice(3)))
    .reduce((f, acc) => (f > acc ? f : acc));
}

const day = dayArg ? Number.parseInt(dayArg) : getLargestDay();

const mod = await import(`./day${day}/main.ts`);

async function readFile(path: string) {
  // try {
  //   return (await Bun.file(path).text()).trim();
  // } catch {
  //   return "";
  // }
  const { default: content } = await import(path, {
    with: { type: "text" },
  });
  return content.trim();
}

const example = await readFile(`./day${day}/example.txt`);
const input = await readFile(`./day${day}/input.txt`);

if (example) {
  if (mod.part1) console.log("Example Part I:", mod.part1(example));
  if (mod.part2) console.log("Example Part II:", mod.part2(example));
}
if (input) {
  if (mod.part1) console.log("Input Part I:", mod.part1(input));
  if (mod.part2) console.log("Input Part II:", mod.part2(input));
}
