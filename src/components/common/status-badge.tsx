import {
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type StatusTone = "success" | "warning" | "danger" | "neutral";

const tones: Record<StatusTone, { icon: LucideIcon; className: string }> = {
  success: { icon: CircleCheckIcon, className: "text-success" },
  warning: { icon: CircleAlertIcon, className: "text-warning" },
  danger: { icon: CircleAlertIcon, className: "text-destructive" },
  neutral: { icon: CircleDashedIcon, className: "text-muted-foreground" },
};

type StatusBadgeProps = { tone: StatusTone; children: ReactNode };

export function StatusBadge({ tone, children }: StatusBadgeProps) {
  const { icon: Icon, className } = tones[tone];
  return (
    <Badge variant="outline" className={cn("gap-1.5", className)}>
      <Icon aria-hidden />
      {children}
    </Badge>
  );
}
