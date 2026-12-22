import type { ReactNode } from "react";

import { Brand } from "@/components/layout/brand";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 overflow-y-auto border-r bg-sidebar px-3 py-4 lg:flex">
        <Brand />
        <SidebarNav />
      </aside>

      <header className="sticky top-0 z-40 flex items-center gap-1 border-b bg-background/90 px-2 pt-[env(safe-area-inset-top)] backdrop-blur lg:hidden">
        <MobileNav />
        <Brand />
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl px-4 py-8 outline-none sm:px-6 lg:px-10 lg:py-12"
      >
        {children}
      </main>
    </div>
  );
}
