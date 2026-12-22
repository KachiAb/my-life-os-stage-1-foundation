import { LayersIcon } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <PageHeader title="Home" description={siteConfig.description} />
      <EmptyState
        icon={LayersIcon}
        title="No modules yet"
        description="The foundation is in place. Each module appears here and in the sidebar once it is built and working."
        action={
          <Button asChild variant="outline">
            <Link href="/system">Check system status</Link>
          </Button>
        }
      />
    </>
  );
}
