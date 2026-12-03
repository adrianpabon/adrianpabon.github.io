// Fetches the public GitHub contribution calendar (last year) and writes
// data/github-contributions.json for the "GitHub Activity" section.
// Runs in the Pages workflow on every deploy and once a day, so the data
// stays fresh without commits. Usage:
//   node tools/fetch-github-contributions.mjs [username]
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const user = process.argv[2] || "adrianpabon";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "data", "github-contributions.json");

const response = await fetch(`https://github.com/users/${encodeURIComponent(user)}/contributions`, {
  headers: { "User-Agent": "portfolio-contributions-fetcher", Accept: "text/html" },
});
if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
const html = await response.text();

// Each day is a <td> with data-date, an id and data-level (0-4).
const days = new Map();
for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
  const date = tag.match(/data-date="([^"]+)"/)[1];
  const id = tag.match(/\bid="([^"]+)"/)?.[1];
  const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0);
  days.set(id, { date, count: 0, level });
}

// Counts live in the matching <tool-tip for="<id>">: "12 contributions on ...".
for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) {
  const day = days.get(id);
  const count = text.match(/^([\d,]+) contributions? on /);
  if (day && count) day.count = Number(count[1].replace(/,/g, ""));
}

const contributions = [...days.values()].sort((a, b) => a.date.localeCompare(b.date));
const total = contributions.reduce((sum, day) => sum + day.count, 0);
if (contributions.length < 300) throw new Error(`Unexpected calendar format: only ${contributions.length} days parsed`);

// Same shape as the public contributions API the page used before.
writeFileSync(
  outFile,
  `${JSON.stringify({ user, generatedAt: new Date().toISOString(), total: { lastYear: total }, contributions })}\n`,
);
console.log(`${outFile}: ${contributions.length} days, ${total} contributions`);
