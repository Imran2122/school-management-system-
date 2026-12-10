import { ParentDataNotice } from "@/components/features/parent/ParentDataNotice";

export default function ParentFeesPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Children Fees</h1><p className="mt-1 text-muted-foreground">Fee balances and payment status.</p></div>
      <ParentDataNotice
        title="Fee records unavailable"
        description="Fee balances will appear here once a student is linked to your account and fee records are added."
      />
    </div>
  );
}