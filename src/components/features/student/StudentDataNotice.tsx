import { Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StudentDataNotice({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card className="rounded-2xl border-violet-200/70 bg-violet-50/50 shadow-none dark:border-violet-500/20 dark:bg-violet-500/[0.06]">
      <CardHeader className="flex-row items-start gap-3 pb-2">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
          <Info className="size-4" />
        </span>
        <div>
          <CardTitle className="text-sm">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pl-[3.75rem]">
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
