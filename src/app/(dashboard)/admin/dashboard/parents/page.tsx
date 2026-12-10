import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function ParentsPage() {
  return (
    <AdminManagementTable
      title="Parents"
      description="View parent and guardian accounts."
      columns={[
        { key: "id", label: "Parent ID" },
        { key: "name", label: "Name" },
        { key: "phone", label: "Phone" },
        { key: "children", label: "Children" },
        { key: "status", label: "Status" },
      ]}
      rows={[
        { id: "PAR-501", name: "Rafi Khan", phone: "+880 1700 000001", children: "Ariana Khan", status: "Active" },
        { id: "PAR-502", name: "Sadia Rahman", phone: "+880 1700 000002", children: "Noah Rahman", status: "Active" },
      ]}
    />
  );
}