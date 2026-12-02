import { spawn } from "node:child_process";

const processes = [];
let isShuttingDown = false;

function start(name, command, args) {
  const child = spawn(command, args, {
    shell: true,
    stdio: "inherit",
    env: process.env,
  });

  processes.push(child);

  child.on("exit", (code, signal) => {
    if (isShuttingDown) {
      return;
    }

    if (code !== 0 && signal === null) {
      console.error(`${name} exited with code ${code}.`);
    }

    shutdown(code ?? 0);
  });

  return child;
}

function shutdown(code = 0) {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  for (const child of processes) {
    if (!child.killed) {
      child.kill();
    }
  }

  process.exit(code);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

start("API server", "node", ["apps/api/src/server.js"]);
start("Vite dev server", "npm", ["run", "dev:web"]);
