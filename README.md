# Ishita Sharma | Portfolio

A one-page portfolio built as a **universal Expo app**: the same TypeScript codebase runs as a statically rendered website and as an iOS/Android app in Expo Go.

**Live site:** https://ishita-portfolio.expo.app

## Stack

| Layer      | Choice                                   | Why                                                                            |
| ---------- | ---------------------------------------- | ------------------------------------------------------------------------------ |
| Framework  | Expo SDK 58, React Native 0.88, React 19 | One codebase for web, iOS and Android                                          |
| Routing    | Expo Router (file-based, `src/app/`)     | Same routes on every platform; static HTML per route on web                    |
| Styling    | NativeWind v4 (Tailwind CSS v3)          | Tailwind classes compiled to native styles on mobile and to real CSS on web    |
| Web output | `"output": "static"`                     | Pre-rendered HTML at build time: fast first paint, crawlable, no server needed |
| Hosting    | EAS Hosting                              | Built for Expo Router web exports; immutable deploys with instant rollback     |
| Tests      | Playwright                               | E2E tests against the production build, on desktop and an emulated phone       |
| CI/CD      | GitHub Actions                           | Typecheck, build and test on every PR; deploy on push to `main`                |

## Project structure

```
src/
  app/                 Routes (Expo Router). Every file here is a screen.
    _layout.tsx        Root layout: imports global CSS, sets up the Stack navigator
    index.tsx          The portfolio page ("/")
    +html.tsx          Web-only HTML shell used during static rendering
    +not-found.tsx     404 route
  components/          Section, ProjectCard, Chip, ThemeToggle
  data/profile.ts      All site content, kept separate from layout
  global.css           Tailwind directives, compiled by NativeWind
e2e/                   Playwright tests
.github/workflows/     CI pipeline
```

## Run it locally

Requires Node.js 22.13+ (or 24.3+).

```bash
npm install
npm start            # dev server; press w for web, or scan the QR code with Expo Go
```

Expo Go has to support the same SDK as the project (SDK 58). If the store version of Expo Go is older, run `npm run android` with an Android device or emulator connected (Expo CLI installs the matching Expo Go), or use `npx eas-cli go` on iOS.

## Build and test

```bash
npm run typecheck    # TypeScript
npm run export:web   # static export to dist/
npx playwright install chromium
npm run test:e2e     # serves dist/ and runs the tests on desktop and mobile viewports
```

The tests check that:

1. Every section renders, projects appear newest first with at most one metric each, and the page has no horizontal overflow
2. The email and LinkedIn links have the correct `href`s
3. The theme toggle switches the `dark` class on `<html>` both ways
4. The rendered page contains no confidential names and no em dashes

## Deploy

One-time setup:

```bash
npx eas-cli@latest login
npx eas-cli@latest init          # links the project and adds its ID to app.json
npm run deploy                   # export + eas deploy --prod; pick your subdomain on first run
```

After that, deployment is automatic. Create a token at expo.dev (Account settings, Access tokens), add it to the GitHub repo as the `EXPO_TOKEN` secret, and every push to `main` that passes the tests is deployed to production.

## Contact

ishitasharma.dev09@gmail.com · [linkedin.com/in/ishitasharma9](https://www.linkedin.com/in/ishitasharma9)
