import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function FeesPage() {
  return (
    <AdminManagementTable
      title="Fees"
      description="Monitor tuition and other fee balances."
      columns={[
        { key: "student", label: "Student" },
        { key: "class", label: "Class" },
        { key: "total", label: "Total" },
        { key: "paid", label: "Paid" },
        { key: "balance", label: "Balance" },
      ]}
      rows={[
        { student: "Ariana Khan", class: "Grade 8 - A", total: "$1,200", paid: "$1,200", balance: "$0" },
        { student: "Noah Rahman", class: "Grade 7 - B", total: "$1,100", paid: "$800", balance: "$300" },
      ]}
    />
  );
}