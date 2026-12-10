import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function ReportsPage() {
  return (
    <AdminManagementTable
      title="Reports"
      description="Generate and review school reports."
      createLabel="Generate report"
      columns={[
        { key: "report", label: "Report" },
        { key: "period", label: "Period" },
        { key: "generated", label: "Generated" },
        { key: "status", label: "Status" },
      ]}
      rows={[
        { report: "Attendance Summary", period: "December 2026", generated: "2026-12-10", status: "Ready" },
        { report: "Fee Collection", period: "December 2026", generated: "2026-12-10", status: "Ready" },
      ]}
    />
  );
}