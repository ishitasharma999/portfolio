import { ScrollViewStyleReset, useServerDocumentContext } from "expo-router/html";
import type { PropsWithChildren } from "react";

// Web only. With "output": "static", Expo Router renders every route to HTML at build time
// and wraps it in this document. It never runs on iOS or Android.
// headNodes and bodyNodes are the CSS and JS tags Expo injects; they must be rendered here
// or the page ships without styles or JavaScript.
export default function Root({ children }: PropsWithChildren) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();

  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>Ishita Sharma | Full-Stack Developer</title>
        <meta
          name="description"
          content="Full-stack developer in Chandigarh, India. React, Node.js and TypeScript."
        />
        <ScrollViewStyleReset />
        {/* Apply the OS theme before first paint so dark-mode visitors do not see a white flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}

const themeScript = `
try {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.documentElement.classList.add("dark");
  }
} catch (e) {}
`;
