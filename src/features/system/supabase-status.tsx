import { connection } from "next/server";

import { StatusBadge, type StatusTone } from "@/components/common/status-badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { checkSupabase, type SupabaseHealth } from "./check-supabase";

const badges: Record<
  SupabaseHealth["state"],
  { tone: StatusTone; label: string }
> = {
  connected: { tone: "success", label: "Connected" },
  "not-configured": { tone: "neutral", label: "Not configured" },
  misconfigured: { tone: "warning", label: "Needs attention" },
  unreachable: { tone: "danger", label: "Unreachable" },
};

export async function SupabaseStatus() {
  await connection(); // Check on every visit, never at build time.
  const { state, detail } = await checkSupabase();
  const { tone, label } = badges[state];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Supabase</CardTitle>
        <CardDescription>Database and authentication</CardDescription>
        <CardAction>
          <StatusBadge tone={tone}>{label}</StatusBadge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm wrap-anywhere">{detail}</p>
      </CardContent>
    </Card>
  );
}

export function SupabaseStatusSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Checking Supabase</span>
      <Skeleton className="h-36 rounded-xl" />
    </div>
  );
}
