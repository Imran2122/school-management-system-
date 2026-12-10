import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function RoutinePage() {
  return (
    <AdminManagementTable
      title="Routine"
      description="Review and manage class schedules."
      createLabel="Add schedule"
      columns={[
        { key: "day", label: "Day" },
        { key: "time", label: "Time" },
        { key: "class", label: "Class" },
        { key: "subject", label: "Subject" },
        { key: "room", label: "Room" },
      ]}
      rows={[
        { day: "Sunday", time: "09:00 - 09:45", class: "Grade 8 - A", subject: "Mathematics", room: "Room 201" },
        { day: "Sunday", time: "10:00 - 10:45", class: "Grade 7 - B", subject: "Science", room: "Lab 1" },
      ]}
    />
  );
}