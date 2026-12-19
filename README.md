# clone-tabnews-ai

A TabNews clone developed as part of Filipe Deschamps's curso.dev IA course.

Use Node.js 24 (recommended). The supported Node.js versions are 22.12+, 24.x,
and 26+, matching Vitest's runtime requirements.

## Local database

The local database uses the official `postgres:19.0` image through Docker Compose.
Create an untracked `.env.development` file with `POSTGRES_USER`,
`POSTGRES_PASSWORD`, and `POSTGRES_DB`. Compose loads this file directly through
the service's `env_file` setting. Keep credentials out of Git.

Start PostgreSQL and wait for its health check:

```sh
docker --context default compose up -d --wait database
```

The database is available at `127.0.0.1:5432`. The explicit
`default` context selects the local Docker Engine; use another local context if
that is where your daemon runs.

Open a database shell:

```sh
docker --context default compose exec database sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Stop the database with
`docker --context default compose down`.
Data persists in the `postgres_data` named volume, mounted at
`/var/lib/postgresql` as required by PostgreSQL 18+ images. Credentials initialize
an empty volume only; editing the environment file does not change credentials
in an existing database. Avoid `down -v` unless you intend to delete its data.

## Status API

Start the database, run `npm run dev`, then request `GET /api/v1/status`.
Next.js loads `.env.development` in development. The endpoint uses `pg` and prefers
`DATABASE_URL` when set, ignoring split credentials. URL connections enable TLS
with certificate verification by default. Keep Neon's SSL parameters in the URL;
`sslmode=verify-full` explicitly requires certificate and hostname verification.
For a local non-TLS URL, explicitly use `sslmode=disable`.

Without `DATABASE_URL`, the endpoint uses
`POSTGRES_HOST` (defaults to `127.0.0.1`), `POSTGRES_PORT` (defaults to `5432`),
`POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB`. Set `POSTGRES_SSL=true`
to enable verified TLS with split variables; local Docker connections default
to no TLS.
For production, supply these variables in the runtime environment;
`.env.development` is not loaded by `npm start`.

The uncached JSON response contains `updated_at` (current UTC time in ISO 8601)
and `dependencies.database` with `version`, `max_connections`, and
`opened_connections`. The connection count includes active and idle client
connections across all databases on the server, including the status query itself.
Each request closes its database connection after the query.

Database connection or query failures return HTTP 503 with a timestamp and a
generic error message. Connection and query timeouts bound the wait.

## Tests

Start PostgreSQL with `docker --context default compose up -d --wait database`,
then run `npm test` to build the production app and run the Vitest E2E tests.
Vitest loads local credentials from `.env.development`; existing environment
variables take precedence. The setup verifies a real database connection, starts
Next.js in production mode on an available loopback port, and closes the server
after the tests, including when a test fails. Tests fail if PostgreSQL is unavailable.

The tests check that `/` returns HTTP 200 and contains
`UM PROJETO PARA APRENDER`, and that a nonexistent path returns HTTP 404.
They do not validate the official TabNews API or its post count.
The `/api/v1/status` E2E test requests the running server and compares its metrics
with real PostgreSQL settings while holding an additional database connection.
Every route requires HTTP E2E coverage with a real database; supplemental unit
tests check connection cleanup and safe errors using a mocked client.

Stop the development server before running the tests: the production build and
development server share `.next/`.

## Code checks

Run `npm run format` to format project files, or `npm run format:check` to check
formatting without changing files. Prettier uses two-space indentation, double
quotes, and semicolons. Generated files and installed third-party skills under
`.agents/` are excluded from formatting.

Run `npm run lint` to check JavaScript and JSX, or `npm run lint:fix` to apply
available fixes. The configuration follows the [official Next.js ESLint setup](https://nextjs.org/docs/app/api-reference/config/eslint)
with Core Web Vitals rules.
Test files matching `tests/**/*.test.js` also use the recommended rules from
[`@vitest/eslint-plugin`](https://github.com/vitest-dev/eslint-plugin-vitest).
The ESLint configuration includes `eslint-config-prettier` to avoid conflicting
formatting rules.

Run `npm run build` separately to validate the production build. Next.js 16 does
not run ESLint as part of the build.

GitHub Actions runs ESLint, Prettier, and Vitest as separate checks on every pull
request through `.github/workflows/code-checks.yml`. The workflow uses Node.js 24
and `npm ci`. ESLint and Prettier check files without applying fixes; Vitest runs
`npm test` to build the production app and check its HTTP responses against a
PostgreSQL 19.0 service with separate CI test credentials.

## Pre-commit hook

Husky 9.1.7 installs the Git hooks through the `prepare` script when you run
`npm ci` or `npm install`. Run `npm run prepare` to reinstall the hooks manually.

Before each commit, lint-staged 15.5.2 runs `eslint --fix` followed by
`prettier --write` on staged JavaScript files. Other supported staged files are
formatted with Prettier. Fixes are automatically staged, and remaining errors
block the commit. Unstaged changes are kept out of the commit.

Run `npm run lint:staged` to run the same tasks manually. Full-project checks
remain available through `npm run lint` and `npm run format:check`.

The setup follows the official [Husky 9.1.7 documentation](https://github.com/typicode/husky/blob/v9.1.7/docs/get-started.md)
and [lint-staged 15.5.2 documentation](https://github.com/lint-staged/lint-staged/blob/v15.5.2/README.md).
