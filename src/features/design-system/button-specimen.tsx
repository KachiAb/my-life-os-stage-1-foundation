"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
] as const;

/** Buttons report their own press, so none of them looks functional but is not. */
export function ButtonSpecimen() {
  const [last, setLast] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => (
          <Button
            key={variant}
            variant={variant}
            className="capitalize"
            onClick={() => setLast(variant)}
          >
            {variant}
          </Button>
        ))}
        <Button disabled>Disabled</Button>
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
        {last
          ? `Last pressed: ${last}`
          : "Samples only. Pressing one shows its name here."}
      </p>
    </div>
  );
}
