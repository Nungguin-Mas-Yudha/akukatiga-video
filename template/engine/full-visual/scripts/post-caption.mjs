#!/usr/bin/env node
// post-caption.mjs <slug> [--check | --init [--force]] [--file path]
// Contract: validates or scaffolds the upload post caption (plans/post-caption.txt) in AkuKatiga channel style:
//   1) Punchy hook first line with emoji
//   2) Short conversational Indonesian paragraphs with functional emojis
//   3) Concise safety/key-takeaway bullets
//   4) 1-line source attribution ("📚 Sumber: ...")
//   5) Bottom hashtags (#AkuKatiga #K3 #KeselamatanKerja #EdukasiK3 #SafetyFirst + topic tags)
//   6) No em-dash (—) or en-dash (–) anywhere

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const root = resolve(dir, "..", "..", "..");
const args = process.argv.slice(2);
const opt = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
const slug = args.find((a) => !a.startsWith("--"));
const fileArg = opt("--file");

if (!slug && !fileArg) {
  console.error("usage: node scripts/post-caption.mjs <slug> [--check | --init [--force]] [--file path]");
  process.exit(1);
}

const plansDir = slug ? join(root, "videos", slug, "plans") : null;
const targetFile = fileArg ? resolve(fileArg) : join(plansDir, "post-caption.txt");

function extractSources(sourcesPath) {
  if (!sourcesPath || !existsSync(sourcesPath)) return "";
  const lines = readFileSync(sourcesPath, "utf8").split("\n");
  const urls = [];
  for (const line of lines) {
    const m = line.match(/https?:\/\/[^\s|)]+/g);
    if (m) urls.push(...m);
  }
  const uniq = [...new Set(urls)].slice(0, 3);
  return uniq.length ? uniq.join(", ") : "";
}

if (args.includes("--init")) {
  if (!plansDir || !existsSync(plansDir)) {
    console.error(`missing plans folder: ${plansDir}`);
    process.exit(1);
  }
  if (existsSync(targetFile) && !args.includes("--force")) {
    console.log(`exists: ${targetFile} (pass --force to overwrite)`);
    process.exit(0);
  }
  const scriptPath = join(plansDir, "script.txt");
  const scriptText = existsSync(scriptPath) ? readFileSync(scriptPath, "utf8").trim() : "";
  const firstSentence = scriptText.split(/(?<=[.!?])\s+/)[0] || `Judul hook ${slug} yang bikin penasaran`;
  const topicTag = "#" + slug.split("-").filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  const srcHint = extractSources(join(plansDir, "sources.md")) || "isi sumber utama & kredit lisensi di sini";

  const template = [
    `${firstSentence.replace(/[.]+$/, "")} ⚠️`,
    "",
    "Paragraf singkat santai yang langsung menjelaskan mekanisme atau fakta intinya. 🚫",
    "",
    "Tips keselamatan:",
    "🟡 Poin praktis pertama.",
    "🔴 Poin praktis kedua.",
    "",
    `📚 Sumber: ${srcHint}`,
    "",
    `#AkuKatiga #K3 #KeselamatanKerja #EdukasiK3 #SafetyFirst ${topicTag}`,
    "",
  ].join("\n");

  writeFileSync(targetFile, template, "utf8");
  console.log(`wrote ${targetFile}`);
  process.exit(0);
}

// Default / --check
if (!existsSync(targetFile)) {
  console.error(`FAIL  missing ${targetFile}`);
  process.exit(1);
}

const text = readFileSync(targetFile, "utf8").trim();
const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
const fails = [];
const warns = [];

if (!text) fails.push("post-caption is empty");
if (/[\u2013\u2014]/.test(text)) fails.push("contains em-dash or en-dash (banned on AkuKatiga)");
if (/\[(TBD|TODO|Insert[^\]]*)\]/i.test(text)) fails.push("contains unresolved placeholder");

const firstLine = lines[0] || "";
const hasEmoji = /\p{Extended_Pictographic}/u.test(firstLine);
if (!hasEmoji) warns.push("first line (hook) has no emoji; AkuKatiga hooks usually end with a relevant emoji");

const hasSource = /(?:^|\n)\s*(?:📚\s*)?Sumber\s*:/i.test(text);
if (!hasSource) warns.push('missing "📚 Sumber: ..." attribution line');

const hashtags = text.match(/#[\p{L}\p{N}_]+/gu) || [];
if (hashtags.length < 2) {
  fails.push("missing bottom hashtags (need at least #AkuKatiga #K3 and topic tags)");
} else {
  const lower = new Set(hashtags.map((h) => h.toLowerCase()));
  if (!lower.has("#akukatiga") && !lower.has("#k3")) {
    warns.push("hashtags do not include #AkuKatiga or #K3");
  }
  const lastLine = lines[lines.length - 1] || "";
  if (!lastLine.includes("#")) {
    warns.push("hashtags should sit at the bottom of the caption");
  }
}

for (const w of warns) console.log(`WARN  ${w}`);
for (const f of fails) console.log(`FAIL  ${f}`);
if (!fails.length) {
  console.log(`ok    ${targetFile} (${lines.length} lines, ${hashtags.length} hashtags)`);
}
process.exit(fails.length ? 1 : 0);
