import { query } from "../../../../infra/database.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };

  try {
    const result = await query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS max_connections,
        count(*)::integer AS opened_connections
      FROM pg_stat_activity
      WHERE backend_type = 'client backend'
    `);

    return Response.json(
      {
        updated_at: new Date().toISOString(),
        dependencies: { database: result.rows[0] },
      },
      { headers },
    );
  } catch {
    return Response.json(
      {
        updated_at: new Date().toISOString(),
        error: "Banco de dados indisponível.",
      },
      { status: 503, headers },
    );
  }
}
