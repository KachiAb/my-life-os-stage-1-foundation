import Link from "next/link";

import { siteConfig } from "@/config/site";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold tracking-[0.14em] outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {siteConfig.name}
    </Link>
  );
}
