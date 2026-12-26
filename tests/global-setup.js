import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

import database from "../infra/database.js";

const START_TIMEOUT_MS = 30_000;
const DATABASE_TIMEOUT_MS = 30_000;
const STOP_TIMEOUT_MS = 5_000;

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Porta livre escolhida pelo sistema, para não conflitar com o `npm run dev`.
async function getFreePort() {
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

const isRunning = (child) =>
  child.exitCode === null && child.signalCode === null;

async function waitUntilReady(child, baseUrl) {
  const deadline = Date.now() + START_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (!isRunning(child)) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      // Qualquer resposta HTTP serve: quem verifica o status são os testes.
      await fetch(baseUrl, { signal: AbortSignal.timeout(5_000) });
      return;
    } catch {
      await sleep(100);
    }
  }
  throw new Error(`O servidor não respondeu em ${START_TIMEOUT_MS} ms.`);
}

// O container pode estar recém-criado e ainda inicializando o banco.
async function waitForDatabase() {
  const deadline = Date.now() + DATABASE_TIMEOUT_MS;
  let lastError;
  while (Date.now() < deadline) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch (error) {
      lastError = error;
      await sleep(250);
    }
  }
  throw new Error(
    `O banco não respondeu em ${DATABASE_TIMEOUT_MS} ms. Ele está no ar? (npm run services:up)`,
    { cause: lastError },
  );
}

async function stop(child) {
  if (!isRunning(child)) return;
  const exited = once(child, "exit");
  child.kill("SIGTERM");
  const forceKill = setTimeout(() => child.kill("SIGKILL"), STOP_TIMEOUT_MS);
  await exited;
  clearTimeout(forceKill);
}

// Sobe o build de produção antes dos testes e devolve a função que o desliga.
export default async function setup(project) {
  // O `next start` só lê `.env.production` e `.env`, mas os testes usam o
  // banco local. Variáveis já definidas no ambiente têm prioridade.
  process.loadEnvFile(".env.development");
  await waitForDatabase();

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  // Executa o Next direto pelo Node: via npm/npx, o sinal de encerramento
  // poderia parar só o processo intermediário e deixar o servidor no ar.
  const child = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "ignore", "inherit"],
    },
  );

  try {
    await waitUntilReady(child, baseUrl);
  } catch (error) {
    await stop(child);
    throw error;
  }

  project.provide("baseUrl", baseUrl);
  return () => stop(child);
}
