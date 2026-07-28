import { spawn } from "node:child_process";

const node = process.execPath;
const server = spawn(node, ["node_modules/serve/build/main.js", "out", "-l", "4173"], {
  env: { ...process.env, NO_UPDATE_CHECK: "1" },
  stdio: "inherit",
});

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch("http://127.0.0.1:4173/");
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("静态预览服务器未在 5 秒内启动");
}

function runPlaywright() {
  return new Promise((resolve) => {
    const runner = spawn(node, ["node_modules/@playwright/test/cli.js", "test"], { stdio: "inherit" });
    runner.on("exit", (code) => resolve(code ?? 1));
  });
}

try {
  await waitForServer();
  process.exitCode = await runPlaywright();
} finally {
  server.kill();
}
