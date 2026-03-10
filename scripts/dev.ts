import { existsSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync, spawn } from "node:child_process";

const root = process.cwd();
const prismaDbPath = join(root, "prisma", "dev.db");
const envPath = join(root, ".env");
const envExamplePath = join(root, ".env.example");
const isWindows = process.platform === "win32";
const prismaBin = join(root, "node_modules", ".bin", isWindows ? "prisma.cmd" : "prisma");
const nextBin = join(root, "node_modules", ".bin", isWindows ? "next.cmd" : "next");
const tsxBin = join(root, "node_modules", ".bin", isWindows ? "tsx.cmd" : "tsx");

function run(command: string, args: string[]) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    cwd: root,
    env: process.env,
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

if (!existsSync(envPath) && existsSync(envExamplePath)) {
  copyFileSync(envExamplePath, envPath);
}

run(prismaBin, ["generate"]);

if (!existsSync(prismaDbPath)) {
  run(prismaBin, ["db", "push", "--skip-generate"]);
  run(tsxBin, ["prisma/seed.ts"]);
}

const devServer = spawn(nextBin, ["dev"], {
  stdio: "inherit",
  cwd: root,
  env: process.env,
});

devServer.on("exit", (code) => {
  process.exit(code ?? 0);
});
