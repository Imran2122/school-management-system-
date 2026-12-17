import { Suspense } from "react";
import { NoticeFeed } from "@/components/features/notices/NoticeFeed";

export default function TeacherNoticesPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-muted" />}>
      <NoticeFeed audience="Teachers" />
    </Suspense>
  );
}
