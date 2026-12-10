# Dependency upgrade — December 10, 2026

The application now uses Angular **22.3.3**, the latest stable patch available above the requested minimum of 22.3.0. Direct dependencies were checked against npm's published versions, engines and peer requirements. `package-lock.json` was regenerated with the project's declared npm **10.8.2**, using normal peer validation.

## Main upgrades

| Packages | Previous | Updated |
| --- | --- | --- |
| Angular framework, compiler and CDK | 22.1.7 | 22.3.3 |
| Angular CLI and build | 22.1.7 | 22.3.1 |
| Angular ESLint packages | 22.1.0 | 22.8.0 |
| Auth0 Angular SDK | 2.13.0 | 2.17.0 |
| Vitest and V8 coverage | 4.1.11 | 5.1.2 |
| MongoDB driver | 6.4.0 | 7.10.0 |
| Playwright | 1.59.1 | 1.65.2 |
| Puppeteer | 25.11.0 | 26.1.0 |
| jsdom | 23.0.1 | 31.1.0 |
| date-fns | 3.3.1 | 4.4.0 |
| Chalk | 5.3.0 | 6.0.1 |
| dotenv | 16.3.1 | 18.0.10 |
| ESLint | 10.11.0 | 10.16.0 |
| TypeScript ESLint | 8.70.0 | 8.75.0 |

Other available direct dependency updates are recorded in `package.json` and the lockfile. AJV was pinned to its existing 8.20.0 version. Packages already at the latest stable release were retained.

TypeScript remains **6.0.3**. Angular 22 requires `>=6.0 <6.1`, so the available TypeScript 7 update is excluded. Node **26.13.0** satisfies the dependency requirements. See [Angular compatibility](https://angular.dev/reference/versions) and the [Vitest 5 migration guide](https://vitest.dev/guide/migration/).

## Migration and test changes

- Checked Angular core, CLI and CDK migrations from 22.1.7. No required application migration changed files.
- The CLI's optional library-builder migration does not apply: this workspace has an application project and no Angular library build target.
- Updated two CSS test assertions for modern jsdom: custom-property min-height resolves to `52px`, and a flex item's computed display is `block`.
- Retained application styles and behavior; browser integration verifies the actual layouts.

## Validation

- `npm run test:ci`: **1,039 tests passed** with coverage: 18 tooling, 191 middleware, 608 UI, 222 parser.
- `npm run ui:build`: passed. Initial bundle **664.62 kB**, above the **650 kB warning** threshold and below the **1 MB error** threshold.
- `npm run lint:ci`: passed with **zero errors**; existing style warnings remain.
- `npm run ui:e2e`: passed, including real application startup, authentication, account isolation, persistence, uploads, story editing, event scheduling, inventory, shared controls and responsive layouts.
- `npm run parser:browser-test`: passed local browser fixtures.
- `npm ls --depth=0`: passed without invalid peer dependencies.
- `npx --yes npm@10.8.2 ci`: clean lockfile installation passed; zero vulnerabilities.
- `npm audit`: **zero vulnerabilities**. Only TypeScript remains in `npm outdated`.

Browser integration used a disposable database on an isolated local MongoDB 8.2.3 instance. It removed its database and temporary uploads afterward. Production application data was not migrated or modified.

Validation logs and coverage artifacts are under `tmp/dependency-*.log` and `coverage/`; these are generated local evidence.

## Installation

Use the declared npm 10.8.2 version for reproducible installs:

```powershell
npx --yes npm@10.8.2 ci
npx playwright install chromium
npx puppeteer browsers install chrome
```

This Windows environment required Node's `--use-system-ca` option for registry/browser downloads. TLS verification remained enabled. The initial npm 11 upgrade attempt failed during package extraction; a fresh installation with npm 10.8.2 resolved it.
