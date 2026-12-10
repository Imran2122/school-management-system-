import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";

export default function SettingsPage() {
  return (
    <AdminRecordForm
      title="School Settings"
      description="Configure basic school information."
      cancelHref="/admin/dashboard"
      fields={[
        { name: "schoolName", label: "School name", placeholder: "School Management Academy" },
        { name: "email", label: "School email", type: "email", placeholder: "office@school.edu" },
        { name: "phone", label: "Phone", placeholder: "+880..." },
        { name: "address", label: "Address", placeholder: "School address" },
        { name: "academicYear", label: "Academic year", placeholder: "2026" },
        { name: "timezone", label: "Timezone", placeholder: "Asia/Dhaka" },
      ]}
    />
  );
}