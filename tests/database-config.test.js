import { afterEach, expect, test, vi } from "vitest";
import pg from "pg";
import { getConnectionConfig } from "../infra/database.js";

afterEach(() => {
  vi.unstubAllEnvs();
});

test("DATABASE_URL takes precedence over split credentials and enables verified TLS", () => {
  vi.stubEnv(
    "DATABASE_URL",
    "postgresql://neon_user:password@db.example/neondb",
  );
  vi.stubEnv("POSTGRES_HOST", "wrong-host");
  vi.stubEnv("POSTGRES_USER", "wrong-user");
  vi.stubEnv("POSTGRES_PASSWORD", "wrong-password");
  vi.stubEnv("POSTGRES_DB", "wrong-database");
  vi.stubEnv("POSTGRES_SSL", "false");
  const client = new pg.Client(getConnectionConfig());

  expect(client.host).toBe("db.example");
  expect(client.user).toBe("neon_user");
  expect(client.database).toBe("neondb");
  expect(client.ssl).toBe(true);
});

test("Neon URL SSL parameters preserve certificate verification", () => {
  vi.stubEnv(
    "DATABASE_URL",
    "postgresql://neon_user:password@db.example/neondb?sslmode=verify-full",
  );
  const client = new pg.Client(getConnectionConfig());

  expect(client.ssl).toBeTruthy();
  expect(client.ssl.rejectUnauthorized).not.toBe(false);
});

test("an explicit URL sslmode=disable supports local databases", () => {
  vi.stubEnv(
    "DATABASE_URL",
    "postgresql://local_user:password@127.0.0.1/localdb?sslmode=disable",
  );

  expect(new pg.Client(getConnectionConfig()).ssl).toBe(false);
});

test("split variables keep local connections without TLS and can enable TLS", () => {
  vi.stubEnv("DATABASE_URL", "");
  vi.stubEnv("POSTGRES_HOST", "127.0.0.1");
  vi.stubEnv("POSTGRES_PORT", "5432");
  vi.stubEnv("POSTGRES_USER", "local_user");
  vi.stubEnv("POSTGRES_PASSWORD", "local_password");
  vi.stubEnv("POSTGRES_DB", "localdb");
  vi.stubEnv("POSTGRES_SSL", "false");
  const client = new pg.Client(getConnectionConfig());

  expect(client.host).toBe("127.0.0.1");
  expect(client.user).toBe("local_user");
  expect(client.database).toBe("localdb");
  expect(client.ssl).toBe(false);

  vi.stubEnv("POSTGRES_SSL", "true");
  expect(new pg.Client(getConnectionConfig()).ssl).toBe(true);
});
