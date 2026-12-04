import fs from "node:fs";
import { spawn } from "node:child_process";
import { ASSETS_DIR, writeManifest } from "./generate-assets";

writeManifest();

let debounceTimer: NodeJS.Timeout | null = null;
const watcher = fs.watch(ASSETS_DIR, { recursive: true }, (_eventType, filename) => {
  if (filename && filename.endsWith(".json")) return;
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    try {
      writeManifest();
    } catch (error) {
      console.error("[dev] Asset manifest refresh failed:", error);
    }
  }, 250);
});

const nextCmd = process.platform === "win32" ? "npx.cmd" : "npx";
const nextProc = spawn(nextCmd, ["next", "dev"], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

const shutdown = () => {
  watcher.close();
  nextProc.kill();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

nextProc.on("exit", (code) => {
  watcher.close();
  process.exit(code ?? 0);
});
