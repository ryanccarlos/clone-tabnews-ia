import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import type { TestProject } from "vitest/node";
import database from "../infra/database";

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

const STARTUP_TIMEOUT_MS = 30_000;

// O `next start` roda em modo produção e não lê o .env.development. Carregar
// aqui faz o servidor (processo filho) e os testes herdarem as credenciais.
process.loadEnvFile(".env.development");

async function waitForDatabase() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (true) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch (error) {
      if (Date.now() > deadline) {
        throw new Error(
          "O banco não respondeu a tempo. Ele foi iniciado com `npm run services:up`?",
          { cause: error },
        );
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
}

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(url: string, server: ChildProcess) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }

    try {
      await fetch(url, { signal: AbortSignal.timeout(2_000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${url} a tempo.`);
}

function stopServer(server: ChildProcess): Promise<void> {
  if (server.exitCode !== null || server.signalCode !== null) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const forceKill = setTimeout(() => killGroup(server, "SIGKILL"), 5_000);
    server.once("exit", () => {
      clearTimeout(forceKill);
      resolve();
    });
    killGroup(server, "SIGTERM");
  });
}

function killGroup(server: ChildProcess, signal: NodeJS.Signals) {
  try {
    // O sinal vai para o grupo inteiro, incluindo processos filhos do Next.
    process.kill(-server.pid!, signal);
  } catch {
    server.kill(signal);
  }
}

export default async function setup(project: TestProject) {
  await waitForDatabase();

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  const server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(port),
    ],
    { detached: true, stdio: ["ignore", "inherit", "inherit"] },
  );

  try {
    await waitForServer(baseUrl, server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stopServer(server);
}
