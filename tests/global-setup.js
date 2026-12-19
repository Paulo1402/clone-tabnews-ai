import { createServer } from "node:http";
import { once } from "node:events";
import next from "next";
import { query } from "../infra/database.js";

export default async function setup(project) {
  const app = next({ dev: false });
  let server;

  async function teardown() {
    if (server?.listening) {
      const closed = new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
      server.closeAllConnections();
      await closed;
    }
    await app.close();
  }

  try {
    // Every E2E run requires PostgreSQL, including page-only test selections.
    await query("SELECT 1");
    await app.prepare();
    server = createServer(app.getRequestHandler());
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    project.provide("baseUrl", `http://127.0.0.1:${server.address().port}`);
    return teardown;
  } catch (error) {
    await teardown();
    throw error;
  }
}
