import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const lanes = [
  { name: "types", args: ["typecheck"] },
  { name: "product", args: ["product:verify"] },
  { name: "clean-install", args: ["exec", "node", "--import", "tsx", "--test", "scripts/eagle-production-defaults.test.mjs", "scripts/seed-production.test.mts", "scripts/demo-seed-workspace.test.mts", "apps/desktop/electron/bootstrap.test.cjs"] },
  { name: "consulting", args: ["-C", "apps/server", "exec", "vitest", "run", "src/industry/consulting", "src/service/local-desktop-auth.test.ts"] },
  { name: "projections", args: ["projections:check"] },
];

function verify(lane) {
  return new Promise((resolve) => {
    const command = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
    const processHandle = spawn(command, lane.args, { cwd: root, stdio: ["ignore", "pipe", "pipe"], shell: process.platform === "win32" });
    processHandle.stdout.pipe(process.stdout, { end: false });
    processHandle.stderr.pipe(process.stderr, { end: false });
    processHandle.once("error", (error) => resolve({ name: lane.name, started: false, error: error.message }));
    processHandle.once("close", (exitCode, signal) => resolve({ name: lane.name, started: true, exitCode, signal }));
  });
}

function git(...args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
}

const head = git("rev-parse", "HEAD");
const startedAt = new Date().toISOString();
const dirty = Boolean(git("status", "--porcelain"));
const results = await Promise.all(lanes.map(verify));
const sameHead = git("rev-parse", "HEAD") === head;
const clean = !dirty && !git("status", "--porcelain");
const passed = sameHead && clean && results.every((result) => result.exitCode === 0);
console.log(JSON.stringify({ head, sameHead, clean, startedAt, finishedAt: new Date().toISOString(), passed, results }, null, 2));
process.exitCode = passed ? 0 : 1;
