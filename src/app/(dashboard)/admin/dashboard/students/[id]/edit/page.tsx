import { Suspense } from "react";
import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";

async function EditStudent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <AdminRecordForm
      title={`Edit Student ${id}`}
      description="Update the selected student record."
      cancelHref={`/admin/dashboard/students/${id}`}
      fields={[
        { name: "name", label: "Full name", placeholder: "Student name" },
        { name: "class", label: "Class", placeholder: "Grade 8 - A" },
        { name: "guardian", label: "Guardian", placeholder: "Guardian name" },
        { name: "phone", label: "Guardian phone", placeholder: "+880..." },
      ]}
    />
  );
}

export default function EditStudentPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-6">Loading student editor...</div>}>
      <EditStudent params={params} />
    </Suspense>
  );
}