# How this project works (interview notes)

Read this alongside the code. Each section covers one part you may be asked about, plus the question you are most likely to get.

## 1. Universal app: one codebase, three platforms

React Native components (`View`, `Text`, `Pressable`, `ScrollView`) are the building blocks. On iOS and Android they become native views. On web, `react-native-web` turns them into DOM elements: `View` becomes a `div`, `Text` becomes a `div`, or an `h1`/`h2`/`h3` when it has `role="heading"` and `aria-level`.

There is no web-only fork of the UI. The only web-specific file is `src/app/+html.tsx`, which native platforms never load.

**Likely question:** "How do you handle platform differences?" Mostly you don't need to. When you do, there are three tools: `Platform.OS`, platform file extensions (`file.web.tsx`, `file.ios.tsx`), and responsive classes (`md:`) for screen size.

## 2. Routing with Expo Router

File-based routing, like Next.js. Every file in `src/app/` is a route:

- `index.tsx` is `/`
- `+not-found.tsx` handles unknown URLs
- `_layout.tsx` wraps every route. Here it renders a `Stack` navigator. On native, that gives real screen transitions; on web, the URL drives which screen shows.
- `+html.tsx` is the web document shell (see section 4).

`experiments.typedRoutes` in `app.json` makes `<Link href>` type-checked, so a typo in a route is a compile error.

**Likely question:** "Why Expo Router over React Navigation?" Expo Router is built on React Navigation, but adds file-based routes, deep links and real URLs on web for free, and static rendering of each route.

## 3. Styling with NativeWind

React Native has no CSS. Styles are JavaScript objects. NativeWind lets you write Tailwind classes anyway:

- `babel.config.js` sets `jsxImportSource: "nativewind"`, so every component accepts `className`.
- `metro.config.js` wraps Metro with `withNativeWind`, which compiles `global.css` with Tailwind.
- On **web**, the output is a real CSS file and `className` stays a class.
- On **native**, classes are turned into style objects at build time.

Dark mode uses `darkMode: "class"` in `tailwind.config.js`. On web, the `dark` class on `<html>` activates every `dark:` style. The `ThemeToggle` calls NativeWind's `toggleColorScheme()`, which toggles that class on web and switches style resolution on native.

Responsive layout: project cards are `w-full md:w-[48.5%]`. That's one column on phones and two from 768px up. I used flex-wrap rather than CSS grid because native has no grid.

Why NativeWind v4 and not v5: v4 is the stable release; v5 (Tailwind v4) was still a release candidate when this was built.

## 4. Static vs server output, and the SSR angle

`app.json` sets `"web": { "output": "static" }`. The three options:

| Output | What `expo export -p web` produces | When to use it |
| --- | --- | --- |
| `single` | One `index.html` plus a JS bundle; everything renders in the browser (a classic SPA) | Apps behind a login where SEO does not matter |
| `static` | One pre-rendered HTML file **per route**, generated at build time (SSG) | Content sites like this one: fast first paint, crawlable, any static host works |
| `server` | Static files plus a server bundle for API routes (`+api.ts`) and server rendering on each request | When you need API routes, secrets on the server, or per-request data |

With `static`, Expo runs the app in Node at build time and writes the HTML into `dist/index.html`. The browser receives finished markup, then React **hydrates** it: it attaches event handlers to the existing HTML instead of re-rendering. You can see it in the exported file, which has the full content plus `__EXPO_ROUTER_HYDRATE__=true`.

**SSR pitfalls to know:**
- Code that runs during render must not touch `window` or `document`, because there is no browser at build time. NativeWind's color scheme is read on the client.
- The server-rendered HTML and the first client render must match, or hydration warns. That's why the theme is applied by a tiny inline script in `+html.tsx` that sets the `dark` class *before* React loads. That way dark-mode visitors get no white flash, and React's output still matches.
- In SDK 58, a custom `+html.tsx` must render `headNodes` and `bodyNodes` from `useServerDocumentContext()`. Those are the injected CSS and JS tags. Without them the page ships with no styles and never hydrates. I hit this during the build; it's a good debugging story.

## 5. Build and deploy flow

1. `npx expo export -p web` runs Metro, which bundles the JS, compiles Tailwind to CSS and pre-renders HTML into `dist/`.
2. `eas deploy --prod` uploads `dist/` to EAS Hosting and points the production URL at it.
3. Deployments are immutable, so rolling back means re-pointing the alias at an older deployment.

In CI (`.github/workflows/ci.yml`):
- **test job** (every PR and push): `npm ci`, typecheck, web export, install Chromium, Playwright, upload the HTML report as an artifact.
- **deploy job**: only on push to `main`, only if `test` passed (`needs: test`), authenticated with the `EXPO_TOKEN` secret, runs `eas deploy --prod --non-interactive`. If the secret is missing it skips instead of failing.

## 6. Tests

Playwright runs against the **production build** (`npx expo serve` on `dist/`), not the dev server, so it tests exactly what gets deployed. `playwright.config.ts` defines two projects, Desktop Chrome and Pixel 7, so each test runs at both sizes.

Selectors: `getByRole("heading", { level: 1 })` for semantics, and `getByTestId` for structure. React Native's `testID` becomes `data-testid` on web, so the same IDs would work with native test tools like Maestro or Detox.

The four tests:
1. **Content**: hero, every section, projects in the right order with at most one metric each, no horizontal overflow (a real mobile layout check).
2. **Contact links**: correct `mailto:` and LinkedIn `href`s.
3. **Theme toggle**: clicking flips the `dark` class on `<html>` and back.
4. **Confidentiality**: the rendered page text contains no confidential names and no em dashes.

**Likely question:** "Why E2E and not unit tests here?" The risk in this app is integration: the build pipeline, static rendering, hydration and styling. Unit tests would not have caught the missing `headNodes` bug; the E2E suite did.
