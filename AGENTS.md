# Agent guidelines

## Context

This repository is a learning project that rebuilds TabNews as part of
Filipe Deschamps's curso.dev IA course. It is independent of the official TabNews.
The home page is under construction and displays the official site's post count.

## Stack and structure

- Next.js 16 with App Router and React 19.
- JavaScript with ES modules and JSX; global CSS without a component library.
- Node.js 22.12+, 24.x, or 26+ and npm (matching Vitest's supported versions).
  Node.js 24 is recommended. Use `package-lock.json` as the lockfile.
- `app/page.js`: home page and server-side post count request.
- `app/layout.js`: root layout, metadata, and `pt-BR` language setting.
- `app/globals.css`: global styles and responsive rules.
- `README.md`: project overview.
- `eslint.config.mjs`: ESLint flat config with Next.js Core Web Vitals rules.
- `.prettierrc.json`: Prettier formatting options.
- `.prettierignore`: generated files and installed third-party skills excluded from formatting.
- `.husky/pre-commit`: runs lint-staged before commits.
- `.lintstagedrc.json`: ESLint and Prettier tasks for staged files.
- `.github/workflows/code-checks.yml`: ESLint, Prettier, and Vitest checks on pull requests.
- `vitest.config.mjs`: Node.js test environment and production server setup.
- `tests/global-setup.js`: starts and stops the production app for HTTP tests.
- `tests/pages.test.js`: home page and missing page HTTP integration tests.

## Commands

- `npm ci`: install dependencies according to the lockfile.
- `npm run dev`: start the development server at `http://localhost:3000`
  (the port may change if it is already in use).
- `npm run build`: generate and validate the production build.
- `npm test`: build the production app and run Vitest HTTP integration tests.
- `npm run lint`: check JavaScript and JSX with ESLint.
- `npm run lint:fix`: apply available ESLint fixes.
- `npm run lint:staged`: run ESLint fixes and Prettier on staged files.
- `npm run prepare`: install Husky Git hooks (also runs during dependency installation).
- `npm run format`: format project files with Prettier.
- `npm run format:check`: check formatting without changing files.
- `npm start`: start the production server after building.
- `git diff --check`: check the diff for whitespace errors.

The HTTP tests check the home page status and project label and a nonexistent
path's 404 status. They do not verify the official TabNews API integration.
The pre-commit hook runs ESLint fixes followed by Prettier on staged JavaScript
files and Prettier on other supported staged files. Remaining errors block commits.
Next.js 16 does not run ESLint during builds; run lint separately.
Development and build commands both use `.next/`; avoid running them simultaneously
in the same checkout. This also applies to `npm test`, which builds first.

## Implementation conventions

- Keep changes focused on the task and preserve existing work.
- Follow the code style: two-space indentation, double quotes, and semicolons
  in JavaScript.
- Prefer Server Components. Add `"use client"` only when state, events, or browser
  APIs are needed.
- Keep interface text in Brazilian Portuguese and metadata consistent with
  the page.
- Preserve semantic HTML, keyboard navigation, visible focus, and readability
  on small screens. Purely decorative elements should use `aria-hidden`.
- Reuse the color variables and responsive patterns in `app/globals.css`.
- Avoid new dependencies when existing capabilities are sufficient.
- Do not commit secrets, `.env*`, `node_modules/`, or artifacts from `.next/` and `out/`.

## Official TabNews integration

- Official site: `https://www.tabnews.com.br/`.
- The post count comes from a GET request to
  `https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1&page=1`.
- Read the total from the `x-pagination-total-rows` header; the returned list's length
  represents only one page, not the total number of posts.
- The current implementation requests the API on the server, with a 300-second
  revalidation interval and a 5-second timeout. Preserve caching to avoid unnecessary requests.
- Validate the header and handle HTTP errors, network failures, and timeouts. If the
  count is unavailable, keep the page accessible and display an unavailability message.
- Do not replace failures with fabricated counts or present this project as official.
- Links with `target="_blank"` must include `rel="noopener noreferrer"`.

## Validation and delivery

- For code changes, run `npm run format:check`, `npm run lint`, `npm run build`, and `git diff --check`.
- For visual changes, check the page on small and large screens when a browser is
  available; state when this check has not been performed.
- For integration changes, verify both valid responses and the failure state.
  A successful build may use the fallback and does not prove API connectivity.
- For documentation-only changes, review the content and run `git diff --check`;
  rebuilding the application is unnecessary.
- When finished, report what changed, which checks ran, and any relevant limitations.
  Update this file when commands or the project structure change.
