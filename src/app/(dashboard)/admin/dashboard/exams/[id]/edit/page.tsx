import { notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";
import { db } from "@/lib/db";
import { EXAM_STATUSES } from "@/lib/exam-record";
import { io } from "next/cache";

async function EditExamPage({ params }: { params: Promise<{ id: string }> }) {
  await io();
  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) notFound();

  const exam = await db.collection("exam").findOne({ _id: new ObjectId(id) });
  if (!exam) notFound();

  return (
    <AdminRecordForm
      title="Update Exam"
      description="Edit the examination details and schedule."
      cancelHref="/admin/dashboard/exams"
      submitEndpoint={`/api/admin/exams/${id}`}
      submitMethod="PATCH"
      initialValues={{
        name: String(exam.name ?? ""),
        subject: String(exam.subject ?? ""),
        class: String(exam.class ?? ""),
        date: String(exam.date ?? ""),
        startTime: String(exam.startTime ?? ""),
        endTime: String(exam.endTime ?? ""),
        status: String(exam.status ?? "Scheduled"),
      }}
      sectionLabel="Examination management"
      detailsTitle="Exam details"
      detailsDescription="Update the exam, subject, class, date, time, or status."
      saveLabel="Save changes"
      successMessage="Exam updated successfully"
      errorMessage="Unable to update exam"
      fields={[
        { name: "name", label: "Exam name", placeholder: "Mid-Term 2026" },
        { name: "subject", label: "Subject", placeholder: "Mathematics" },
        { name: "class", label: "Class", placeholder: "Grade 8" },
        { name: "date", label: "Exam date", type: "date" },
        { name: "startTime", label: "Start time", type: "time" },
        { name: "endTime", label: "End time", type: "time" },
        { name: "status", label: "Status", options: [...EXAM_STATUSES] },
      ]}
    />
  );
}

export default function EditExamPageWrapper({ params }: { params: Promise<{ id: string }> }) {
  return <EditExamPage params={params} />;
}
