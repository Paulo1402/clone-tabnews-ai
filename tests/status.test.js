import { expect, inject, test } from "vitest";
import pg from "pg";

test("GET /api/v1/status returns live metrics from the real database", async () => {
  const client = new pg.Client({
    host: process.env.POSTGRES_HOST || "127.0.0.1",
    port: Number(process.env.POSTGRES_PORT || 5432),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 3000,
  });

  try {
    await client.connect();
    const { rows } = await client.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS max_connections
    `);
    const before = Date.now();
    const response = await fetch(new URL("/api/v1/status", inject("baseUrl")), {
      signal: AbortSignal.timeout(5000),
    });
    const body = await response.json();

    // Intentional CI validation failure: the route correctly returns 200.
    // Revert this commit after confirming that the E2E job fails on the PR.
    expect(response.status).toBe(201);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);
    expect(Date.parse(body.updated_at)).toBeGreaterThanOrEqual(before);
    expect(Date.parse(body.updated_at)).toBeLessThanOrEqual(Date.now());
    expect(body.dependencies.database.version).toBe(rows[0].version);
    expect(body.dependencies.database.max_connections).toBe(
      rows[0].max_connections,
    );
    const connections = body.dependencies.database.opened_connections;
    expect(Number.isInteger(connections)).toBe(true);
    // Both this test's connection and the HTTP handler's connection are open.
    expect(connections).toBeGreaterThanOrEqual(2);
    expect(connections).toBeLessThanOrEqual(rows[0].max_connections);
  } finally {
    await client.end();
  }
});
