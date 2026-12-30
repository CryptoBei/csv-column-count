const fs = require("fs");
const path = require("path");

// Count CSV fields per line by the brief's scanner:
//   fields = 1 + commas outside double-quoted sections.
//   '"' toggles the in-quotes flag, EXCEPT '""' while inside quotes
//   consumes both quotes as one literal quote and leaves the flag on.
//   The flag resets at each line; lines end at LF only.
//
// Byte-level scan: comma (44), quote (34) and LF (10) are ASCII, and
// UTF-8 multibyte sequences never contain those bytes, so scanning the
// raw buffer is exact for any valid UTF-8 input.
function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = fs.readdirSync(inputDir);
  let name = null;
  for (const n of names) {
    if (n.endsWith(".in")) { name = n; break; }
  }
  if (name === null) name = names[0];
  const id = name.endsWith(".in") ? name.slice(0, -3) : name;

  const buf = fs.readFileSync(path.join(inputDir, name));
  const len = buf.length;
  const out = [];
  let count = 1;
  let inQuotes = false;

  for (let i = 0; i < len; i++) {
    const b = buf[i];
    if (b === 44) {            // ','
      if (!inQuotes) count++;
    } else if (b === 34) {     // '"'
      if (inQuotes && i + 1 < len && buf[i + 1] === 34) {
        i++;                   // doubled quote inside: literal, flag stays on
      } else {
        inQuotes = !inQuotes;
      }
    } else if (b === 10) {     // LF: end of line
      out.push(count);
      count = 1;
      inQuotes = false;
    }
  }
  // Spec guarantees a trailing LF (no extra line after it). If the file
  // somehow lacks one, still emit the final partial line. An empty file
  // has no lines and yields empty output.
  if (len > 0 && buf[len - 1] !== 10) out.push(count);

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(
    path.join(outputDir, id + ".out"),
    out.length ? out.join("\n") + "\n" : ""
  );
}

main();
