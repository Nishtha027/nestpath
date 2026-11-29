"use client";

import { Suspense } from "react";
import { PageHeader } from "@/app/ui/PageHeader";
import { Loading } from "@/app/ui/Loading";
import { Questions } from "./Questions";

// /questions?q=...&open=... (the voice assistant links here with both).
export default function QuestionsPage() {
  return (
    <section className="flex flex-col gap-5">
      <PageHeader title="Questions">Everyday baby questions, answered from official guidance.</PageHeader>
      {/* The question comes from ?q= in the address, known only in the browser. */}
      <Suspense fallback={<Loading />}>
        <Questions />
      </Suspense>
    </section>
  );
}
