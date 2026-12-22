"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

type ErrorPanelProps = { error: unknown; retry: () => void };

function getDigest(error: unknown): string | null {
  return error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
    ? error.digest
    : null;
}

export function ErrorPanel({ error, retry }: ErrorPanelProps) {
  const digest = getDigest(error);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto max-w-md px-6 py-20 text-center">
      <h1 className="text-xl font-semibold">This page could not load</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Something failed while preparing it. Try again, and check the server log
        if it keeps happening.
      </p>
      {digest ? (
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Reference: {digest}
        </p>
      ) : null}
      <Button className="mt-6" onClick={retry}>
        Try again
      </Button>
    </div>
  );
}
