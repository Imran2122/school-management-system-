import { notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";
import { db } from "@/lib/db";
import { io } from "next/cache";
import { getDhakaDateOnly, isValidDateOnly } from "@/lib/date-only";
import { NOTICE_AUDIENCES, NOTICE_STATUSES } from "@/lib/notice-record";

async function EditNoticePage({ params }: { params: Promise<{ id: string }> }) {
  await io();
  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) notFound();

  const notice = await db.collection("notices").findOne({ _id: new ObjectId(id) });
  if (!notice) notFound();

  const noticeDate = typeof notice.date === "string" && isValidDateOnly(notice.date)
    ? notice.date
    : notice.createdAt instanceof Date
      ? getDhakaDateOnly(notice.createdAt)
      : notice.publishedAt instanceof Date
        ? getDhakaDateOnly(notice.publishedAt)
        : "";

  return (
    <AdminRecordForm
      title="Update Notice"
      description="Edit the announcement details or change its publication status."
      cancelHref="/admin/dashboard/notices"
      submitEndpoint={`/api/admin/notices/${id}`}
      submitMethod="PATCH"
      initialValues={{
        title: String(notice.title ?? ""),
        date: noticeDate,
        audience: String(notice.audience ?? "Everyone"),
        status: String(notice.status ?? "Draft"),
        content: String(notice.content ?? ""),
      }}
      sectionLabel="Communication"
      detailsTitle="Notice details"
      detailsDescription="Update the notice date, message, audience, or publication status."
      saveLabel="Save changes"
      successMessage="Notice updated successfully"
      errorMessage="Unable to update notice"
      fields={[
        { name: "title", label: "Title", placeholder: "e.g. Mid-Term examination schedule" },
        { name: "date", label: "Notice date", type: "date" },
        { name: "audience", label: "Audience", options: [...NOTICE_AUDIENCES] },
        { name: "status", label: "Status", options: [...NOTICE_STATUSES] },
        { name: "content", label: "Message", multiline: true },
      ]}
    />
  );
}

export default function EditNoticePageWrapper({ params }: { params: Promise<{ id: string }> }) {
  return <EditNoticePage params={params} />;
}
