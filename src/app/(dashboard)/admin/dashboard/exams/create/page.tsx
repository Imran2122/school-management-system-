import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";
import { EXAM_STATUSES } from "@/lib/exam-record";

export default function CreateExamPage() {
  return (
    <AdminRecordForm
      title="Schedule Exam"
      description="Add an examination to the school schedule."
      cancelHref="/admin/dashboard/exams"
      submitEndpoint="/api/admin/exams"
      sectionLabel="Examination management"
      detailsTitle="Exam details"
      detailsDescription="Enter the exam, subject, class, date, time, and current status."
      saveLabel="Schedule exam"
      successMessage="Exam scheduled successfully"
      errorMessage="Unable to schedule exam"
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
