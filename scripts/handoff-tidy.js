#!/usr/bin/env node
// Deterministic tidy pass for .claude/handoff/: archives done/superseded markdown
// handoffs and regenerates handoff/index.json, the single file future sessions
// read instead of globbing the directory (see CLAUDE.md "Handoff artifacts").
//
//   Usage: npm run handoff:tidy

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { isInteractive, normalizeReviewPath, readComponentUsage } from "./lib.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const HANDOFF_DIR = path.resolve(ROOT, ".claude/handoff");
const ARCHIVE_DIR = path.join(HANDOFF_DIR, "archive");
const RUNS_DIR = path.join(HANDOFF_DIR, "runs");
const LEDGER_PATH = path.resolve(ROOT, ".claude/run-ledger.json");
const COMPONENTS_DIR = path.resolve(ROOT, "packages/components/src/components");

const ARCHIVABLE_STATUSES = new Set(["done", "superseded"]);

function rel(absPath) {
  return path.relative(ROOT, absPath);
}

function parseFrontmatter(filePath, raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    throw new Error(`${rel(filePath)}: missing frontmatter (status/created/completed)`);
  }
  const fields = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) fields[m[1]] = m[2].trim();
  }
  if (!fields.status || !fields.created) {
    throw new Error(`${rel(filePath)}: frontmatter missing required status/created field`);
  }
  return fields;
}

function listMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith(".md"))
    .map((e) => path.join(dir, e.name));
}

function kindFor(filePath) {
  return filePath.endsWith(".handoff.md") ? "handoff" : "spec";
}

function mtimeIso(filePath) {
  return fs.statSync(filePath).mtime.toISOString().slice(0, 10);
}

// .run.json is gitignored (per-run scratch state under runs/); this promotes each
// record into a committed, append-only ledger so /review-component's ROI question
// ("is the adversarial stage earning its cost") has surviving evidence across runs.
//
// `path` and `risk` let a readout compare reviewer vs no-reviewer runs per risk
// tier (ADR-029). Records that predate them are back-filled: every earlier run
// came from /review-component (`full`), and risk is derived from current usage.json.

function riskOf(component) {
  const meta = readComponentUsage(component);
  if (!meta) return null;
  return isInteractive(meta) ? "interactive" : "display";
}

function updateRunLedger() {
  const existing = fs.existsSync(LEDGER_PATH)
    ? JSON.parse(fs.readFileSync(LEDGER_PATH, "utf8"))
    : [];
  let backfilled = 0;
  for (const e of existing) {
    if (e.path && e.risk !== undefined) continue;
    e.path ??= "full";
    if (e.risk === undefined) e.risk = riskOf(e.component);
    backfilled++;
  }
  const seen = new Set(existing.map((e) => `${e.component}@${e.ranAt}`));

  const added = [];
  for (const name of fs.existsSync(RUNS_DIR) ? fs.readdirSync(RUNS_DIR) : []) {
    if (!name.endsWith(".run.json")) continue;
    const filePath = path.join(RUNS_DIR, name);
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const records = Array.isArray(raw) ? raw : [raw];

    for (const r of records) {
      const key = `${r.component}@${r.ranAt}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const entry = {
        component: r.component,
        ranAt: r.ranAt,
        path: normalizeReviewPath(r.path),
        risk: r.risk ?? riskOf(r.component),
        gate: r.gate ?? { passes: 0, failures: 0 },
        contextIsolationHeld: r.contextIsolationHeld ?? null,
        reviewerFindingsBeyondGateCount: (r.reviewerCaughtBeyondGate ?? []).length,
        manualRescuesCount: (r.manualRescues ?? []).length,
      };
      // Runs before the reviewer read ruledOut[] (2026-11-19) didn't record
      // these; leave them off rather than count an unknown as 0.
      if (Array.isArray(r.rejected)) entry.rejectedCount = r.rejected.length;
      if (Array.isArray(r.reproposedRuledOut)) entry.reproposedRuledOutCount = r.reproposedRuledOut.length;
      existing.push(entry);
      added.push(entry);
    }
  }

  if (added.length === 0 && backfilled === 0) return;

  existing.sort((a, b) => (a.ranAt < b.ranAt ? -1 : a.ranAt > b.ranAt ? 1 : 0));
  fs.writeFileSync(LEDGER_PATH, JSON.stringify(existing, null, 2) + "\n");
  if (added.length) console.log(`Appended ${added.length} record(s) to ${rel(LEDGER_PATH)}`);
  if (backfilled) console.log(`Back-filled path/risk on ${backfilled} ledger record(s)`);
}

function main() {
  fs.mkdirSync(ARCHIVE_DIR, { recursive: true });
  fs.mkdirSync(RUNS_DIR, { recursive: true });

  const entries = [];

  for (const filePath of listMarkdownFiles(HANDOFF_DIR)) {
    const raw = fs.readFileSync(filePath, "utf8");
    const fm = parseFrontmatter(filePath, raw);
    const kind = kindFor(filePath);
    let finalPath = filePath;

    if (ARCHIVABLE_STATUSES.has(fm.status)) {
      const dest = path.join(ARCHIVE_DIR, path.basename(filePath));
      fs.renameSync(filePath, dest);
      finalPath = dest;
      console.log(`Archived ${rel(filePath)} -> ${rel(dest)}`);
    }

    entries.push({
      name: path.basename(finalPath).replace(/\.handoff\.md$|\.md$/, ""),
      kind,
      status: fm.status,
      created: fm.created,
      updated: mtimeIso(finalPath),
      path: rel(finalPath),
    });
  }

  for (const filePath of listMarkdownFiles(ARCHIVE_DIR)) {
    if (entries.some((e) => e.path === rel(filePath))) continue;
    const raw = fs.readFileSync(filePath, "utf8");
    const fm = parseFrontmatter(filePath, raw);
    entries.push({
      name: path.basename(filePath).replace(/\.handoff\.md$|\.md$/, ""),
      kind: kindFor(filePath),
      status: fm.status,
      created: fm.created,
      updated: mtimeIso(filePath),
      path: rel(filePath),
    });
  }

  if (fs.existsSync(RUNS_DIR)) {
    for (const name of fs.readdirSync(RUNS_DIR)) {
      if (!name.endsWith(".json")) continue;
      const filePath = path.join(RUNS_DIR, name);
      entries.push({
        name: name.replace(/\.json$/, ""),
        kind: "run",
        status: "in-flight",
        created: mtimeIso(filePath),
        updated: mtimeIso(filePath),
        path: rel(filePath),
      });
    }
  }

  entries.sort((a, b) => a.path.localeCompare(b.path));

  const indexPath = path.join(HANDOFF_DIR, "index.json");
  fs.writeFileSync(indexPath, JSON.stringify(entries, null, 2) + "\n");
  console.log(`Wrote ${rel(indexPath)} (${entries.length} entries)`);

  updateRunLedger();
}

main();
