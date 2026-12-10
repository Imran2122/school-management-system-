import { ParentDataNotice } from "@/components/features/parent/ParentDataNotice";

export default function ParentChildrenPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">My Children</h1><p className="mt-1 text-muted-foreground">Children linked to your account.</p></div>
      <ParentDataNotice
        title="No student records linked"
        description="Student profiles linked to your parent account will be listed here. Contact the school administrator to link your children."
      />
    </div>
  );
}