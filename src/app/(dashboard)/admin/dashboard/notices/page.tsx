import { Suspense } from "react";
import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";
import { db } from "@/lib/db";
import { io } from "next/cache";

export default function NoticesPage() {
  return (
    <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-muted" />}>
      <NoticeList />
    </Suspense>
  );
}

async function NoticeList() {
  await io();
  const notices = await db.collection("notices").find({}).sort({ updatedAt: -1 }).toArray();
  const rows = notices.map((notice) => {
    const noticeDate = notice.date ?? notice.publishedAt ?? notice.updatedAt ?? notice.createdAt;
    return {
      deleteId: String(notice._id),
      title: String(notice.title ?? ""),
      audience: String(notice.audience ?? "Everyone"),
      date: noticeDate instanceof Date
        ? noticeDate.toISOString().slice(0, 10)
        : String(noticeDate ?? "").slice(0, 10),
      status: String(notice.status ?? "Draft"),
    };
  });

  return (
    <AdminManagementTable
      title="Notices"
      description="Publish announcements for the school community."
      createHref="/admin/dashboard/notices/create"
      createLabel="Create notice"
      editHrefPrefix="/admin/dashboard/notices"
      deleteEndpoint="/api/admin/notices"
      deleteEntityLabel="notice"
      deleteHelpText="This notice will no longer be visible to its audience."
      columns={[
        { key: "title", label: "Title" },
        { key: "audience", label: "Audience" },
        { key: "date", label: "Notice date" },
        { key: "status", label: "Status" },
      ]}
      rows={rows}
    />
  );
}
