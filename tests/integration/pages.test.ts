import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra a página em construção", async () => {
    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    // Exige "Em Construção" como texto de um elemento, para não aceitar o
    // <title> "TabNews — Em Construção", que também aparece no HTML.
    expect(body).toMatch(/>\s*Em Construção\s*</);
  });
});

describe("GET em endereço inexistente", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
