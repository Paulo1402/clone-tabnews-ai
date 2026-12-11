# clone-tabnews-ai

A TabNews clone developed as part of Filipe Deschamps's curso.dev IA course.

Use Node.js 24 (recommended). The supported Node.js versions are 22.12+, 24.x,
and 26+, matching Vitest's runtime requirements.

## Tests

Run `npm test` to build the production app and run the Vitest HTTP integration
tests. The setup starts Next.js in production mode on an available loopback port
and closes the server after the tests, including when a test fails.

The tests check that `/` returns HTTP 200 and contains
`UM PROJETO PARA APRENDER`, and that a nonexistent path returns HTTP 404.
They do not validate the official TabNews API or its post count.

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
The ESLint configuration includes `eslint-config-prettier` to avoid conflicting
formatting rules.

Run `npm run build` separately to validate the production build. Next.js 16 does
not run ESLint as part of the build.

GitHub Actions runs ESLint, Prettier, and Vitest as separate checks on every pull
request through `.github/workflows/code-checks.yml`. The workflow uses Node.js 24
and `npm ci`. ESLint and Prettier check files without applying fixes; Vitest runs
`npm test` to build the production app and check its HTTP responses.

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
