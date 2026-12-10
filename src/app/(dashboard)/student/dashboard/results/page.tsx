import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";

export default function StudentResultsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">My Results</h1><p className="mt-1 text-muted-foreground">Latest published examination results.</p></div>
      <StudentDataNotice title="No results published" description="Published examination results will appear here when the school adds them to your account." />
    </div>
  );
}