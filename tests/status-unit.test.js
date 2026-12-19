import { afterEach, beforeEach, expect, test, vi } from "vitest";
import pg from "pg";
import { GET } from "../app/api/v1/status/route.js";

vi.mock("pg", () => ({ default: { Client: vi.fn() } }));

let client;

beforeEach(() => {
  client = {
    connect: vi.fn().mockResolvedValue(undefined),
    query: vi.fn(),
    end: vi.fn().mockResolvedValue(undefined),
  };
  pg.Client.mockImplementation(function () {
    return client;
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

test("status returns a fresh UTC timestamp and database metrics without caching", async () => {
  const database = {
    version: "19.0",
    max_connections: 100,
    opened_connections: 2,
  };
  client.query.mockResolvedValue({ rows: [database] });
  const before = Date.now();
  const response = await GET();
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(response.headers.get("Cache-Control")).toBe("no-store");
  expect(body.dependencies.database).toEqual(database);
  expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);
  expect(Date.parse(body.updated_at)).toBeGreaterThanOrEqual(before);
  expect(Date.parse(body.updated_at)).toBeLessThanOrEqual(Date.now());
  expect(client.end).toHaveBeenCalledOnce();
});

test.each(["connect", "query"])(
  "status returns 503 and closes the client when %s fails",
  async (operation) => {
    client[operation].mockRejectedValue(new Error("secret credentials"));
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(body.error).toBe("Banco de dados indisponível.");
    expect(body.dependencies).toBeUndefined();
    expect(JSON.stringify(body)).not.toContain("secret credentials");
    expect(client.end).toHaveBeenCalledOnce();
  },
);
