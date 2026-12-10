import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function NoticesPage() {
  return (
    <AdminManagementTable
      title="Notices"
      description="Publish announcements for the school community."
      createLabel="Create notice"
      columns={[
        { key: "title", label: "Title" },
        { key: "audience", label: "Audience" },
        { key: "date", label: "Published" },
        { key: "status", label: "Status" },
      ]}
      rows={[
        { title: "Mid-Term Schedule", audience: "All students", date: "2026-12-08", status: "Published" },
        { title: "Parent Meeting", audience: "Parents", date: "2026-12-10", status: "Draft" },
      ]}
    />
  );
}