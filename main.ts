const fs = require("node:fs");
const path = require("node:path");

const inputDir = process.env.INPUT_DIR || "/input";
const outputDir = process.env.OUTPUT_DIR || "/output";
const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
const id = inputName.slice(0, -3);
// latin1 maps bytes 1:1 to code points, so comparison stays byte-exact.
const text = fs.readFileSync(path.join(inputDir, inputName), "latin1");
const lines = text.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") {
  lines.pop();
}
const lastOccurrence = new Map();
for (const line of lines) {
  lastOccurrence.delete(line);
  lastOccurrence.set(line, true);
}
const keptLines = Array.from(lastOccurrence.keys());
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + ".out"), keptLines.join("\n") + "\n", "latin1");
