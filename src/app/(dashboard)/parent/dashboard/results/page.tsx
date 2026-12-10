import { ParentDataNotice } from "@/components/features/parent/ParentDataNotice";

export default function ParentResultsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Children Results</h1><p className="mt-1 text-muted-foreground">Latest examination results.</p></div>
      <ParentDataNotice
        title="Results unavailable"
        description="Published results will appear here when student records are linked to your parent account."
      />
    </div>
  );
}