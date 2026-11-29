"use client";

import { useCurrentChild } from "@/lib/app-state";
import { PageHeader } from "@/app/ui/PageHeader";
import { Guide } from "./Guide";

export default function GuidePage() {
  const child = useCurrentChild();
  return (
    <section className="flex flex-col gap-5">
      <PageHeader title="Guide">
        What to expect and what helps at {child.name ? `${child.name}'s` : "your baby's"} age, stage by stage up to 2 years.
      </PageHeader>
      <Guide key={child.id} child={child} />
    </section>
  );
}
