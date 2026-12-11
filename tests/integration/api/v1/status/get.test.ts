import { describe, expect, inject, test } from "vitest";
import database from "../../../../../infra/database";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(60_000);

    // A versão vem do banco de verdade, consultado direto pelo teste.
    const versionResult = await database.query<{ server_version: string }>(
      "SHOW server_version;",
    );
    expect(body.dependencies.database.version).toBe(
      versionResult.rows[0].server_version,
    );

    const maxConnectionsResult = await database.query<{
      max_connections: string;
    }>("SHOW max_connections;");
    expect(body.dependencies.database.max_connections).toBe(
      Number(maxConnectionsResult.rows[0].max_connections),
    );

    // A única conexão aberta é a que a própria rota usa na consulta.
    expect(body.dependencies.database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status sem asserções", () => {
  test("faz a requisição mas não verifica nada", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
