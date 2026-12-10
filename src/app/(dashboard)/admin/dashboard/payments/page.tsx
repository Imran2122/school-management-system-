import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function PaymentsPage() {
  return (
    <AdminManagementTable
      title="Payments"
      description="Review recent fee payments."
      columns={[
        { key: "receipt", label: "Receipt" },
        { key: "student", label: "Student" },
        { key: "amount", label: "Amount" },
        { key: "method", label: "Method" },
        { key: "date", label: "Date" },
      ]}
      rows={[
        { receipt: "REC-2401", student: "Ariana Khan", amount: "$300", method: "Bank transfer", date: "2026-12-09" },
        { receipt: "REC-2402", student: "Noah Rahman", amount: "$400", method: "Card", date: "2026-12-08" },
      ]}
    />
  );
}