"use client";

import { ErrorPanel } from "@/components/common/error-panel";

import "./globals.css";

/** Replaces the root layout when the layout itself fails. */
export default function GlobalError(props: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en" className="dark antialiased">
      <body>
        <title>Something went wrong</title>
        <ErrorPanel {...props} />
      </body>
    </html>
  );
}
