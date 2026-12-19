import pg from "pg";

export function getConnectionConfig() {
  const connection = process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL, ssl: true }
    : {
        host: process.env.POSTGRES_HOST || "127.0.0.1",
        port: Number(process.env.POSTGRES_PORT || 5432),
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
        ssl: process.env.POSTGRES_SSL === "true",
      };

  return {
    ...connection,
    connectionTimeoutMillis: 3000,
    statement_timeout: 3000,
    query_timeout: 4000,
  };
}

export async function query(text, values) {
  const client = new pg.Client(getConnectionConfig());

  try {
    await client.connect();
    return await client.query(text, values);
  } finally {
    await client.end();
  }
}
