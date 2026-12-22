import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/common/page-header";
import { RefreshButton } from "@/features/system/refresh-button";
import {
  SupabaseStatus,
  SupabaseStatusSkeleton,
} from "@/features/system/supabase-status";

export const metadata: Metadata = { title: "System status" };

export default function SystemPage() {
  return (
    <>
      <PageHeader
        title="System status"
        description="Live checks of the services this app depends on."
        actions={<RefreshButton />}
      />
      <Suspense fallback={<SupabaseStatusSkeleton />}>
        <SupabaseStatus />
      </Suspense>
    </>
  );
}
