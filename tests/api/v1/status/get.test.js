import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna 200 com a data atual e o estado do banco", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  expect(response.status).toBe(200);

  const body = await response.json();

  const updatedAt = new Date(body.updated_at);
  expect(body.updated_at).toBe(updatedAt.toISOString());
  expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(60_000);

  expect(body.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    // A própria conexão que faz a contagem é a única aberta no banco local.
    opened_connections: 1,
  });
});

test("GET /api/v1/status responde", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
