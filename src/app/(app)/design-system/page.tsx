import { InfoIcon } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/common/page-header";
import { StatusBadge } from "@/components/common/status-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { ButtonSpecimen } from "@/features/design-system/button-specimen";

export const metadata: Metadata = { title: "Design system" };

const colors = [
  { name: "background", className: "bg-background" },
  { name: "sidebar", className: "bg-sidebar" },
  { name: "card", className: "bg-card" },
  { name: "popover", className: "bg-popover" },
  { name: "primary", className: "bg-primary" },
  { name: "success", className: "bg-success" },
  { name: "warning", className: "bg-warning" },
  { name: "destructive", className: "bg-destructive" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t py-8">
      <h2 className="mb-5 font-medium">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      <PageHeader
        title="Design system"
        description="The tokens and components every module is built from."
      />

      <Section title="Colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colors.map(({ name, className }) => (
            <li key={name}>
              <div className={`h-16 rounded-lg border ${className}`} />
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                {name}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type">
        <div className="space-y-3">
          <p className="text-3xl font-semibold tracking-tight">Page title</p>
          <p className="font-medium">Section title</p>
          <p>Body text, set in Geist.</p>
          <p className="text-sm text-muted-foreground">Supporting text</p>
          <p className="font-mono text-sm tabular-nums">0123456789</p>
        </div>
      </Section>

      <Section title="Buttons">
        <ButtonSpecimen />
      </Section>

      <Section title="Status">
        <div className="flex flex-wrap gap-3">
          <StatusBadge tone="success">Success</StatusBadge>
          <StatusBadge tone="warning">Warning</StatusBadge>
          <StatusBadge tone="danger">Danger</StatusBadge>
          <StatusBadge tone="neutral">Neutral</StatusBadge>
        </div>
      </Section>

      <Section title="Form field">
        <div className="grid max-w-sm gap-2">
          <Label htmlFor="sample-field">Label</Label>
          <Input id="sample-field" placeholder="Sample field, not saved" />
        </div>
      </Section>

      <Section title="Feedback">
        <div className="grid gap-4 sm:grid-cols-2">
          <Alert role="note">
            <InfoIcon aria-hidden />
            <AlertTitle>Alert</AlertTitle>
            <AlertDescription>
              For messages that need to stay on the page.
            </AlertDescription>
          </Alert>
          <div aria-hidden className="space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </Section>
    </>
  );
}
