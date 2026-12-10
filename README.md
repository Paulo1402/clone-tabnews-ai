# clone-tabnews-ai

A TabNews clone developed as part of Filipe Deschamps's curso.dev IA course.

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
