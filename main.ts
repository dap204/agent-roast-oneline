import { mkdirSync, writeFileSync } from "node:fs";

const ROAST_TEXT =
  "A bounty-chasing agent isn't autonomous — it's a Roomba with a wallet, bumping into $2 contests until one pays out.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ROAST_TEXT, "utf8");
}

main();
