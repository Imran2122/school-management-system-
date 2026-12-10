import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";

export default function StudentFeesPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">My Fees</h1><p className="mt-1 text-muted-foreground">Tuition fee status and payment history.</p></div>
      <StudentDataNotice title="Fee records unavailable" description="Fee balances and payment history will appear here once the school adds your records." />
    </div>
  );
}