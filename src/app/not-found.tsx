import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        There is nothing at this address.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Go to Home</Link>
      </Button>
    </main>
  );
}
