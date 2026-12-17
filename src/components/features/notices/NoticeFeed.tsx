import { Megaphone } from "lucide-react";
import { io } from "next/cache";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";
import { isValidDateOnly } from "@/lib/date-only";

type Audience = "Students" | "Teachers" | "Parents";

export async function NoticeFeed({ audience }: { audience: Audience }) {
  await io();
  const notices = await db.collection("notices")
    .find({ status: "Published", audience: { $in: ["Everyone", audience] } })
    .sort({ publishedAt: -1, createdAt: -1 })
    .toArray();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Notices</h1>
        <p className="mt-1 text-muted-foreground">Announcements from your school.</p>
      </div>
      {notices.length ? (
        <div className="grid gap-4">
          {notices.map((notice) => {
            const noticeDate = notice.date;
            const validNoticeDate =
              typeof noticeDate === "string" && isValidDateOnly(noticeDate);
            const publishedAt = notice.publishedAt ?? notice.createdAt;
            const date = validNoticeDate
              ? new Date(`${noticeDate}T00:00:00+06:00`).toLocaleDateString("en-BD", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "Asia/Dhaka",
                })
              : publishedAt instanceof Date
                ? publishedAt.toLocaleDateString("en-BD", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "Asia/Dhaka",
                })
                : String(publishedAt ?? "").slice(0, 10);

            return (
              <Card key={String(notice._id)} className="gap-0 rounded-2xl shadow-sm">
                <CardHeader className="flex-row items-start gap-3 border-b bg-muted/20">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Megaphone className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <CardTitle className="text-base">{String(notice.title ?? "")}</CardTitle>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {date} · {String(notice.audience ?? "Everyone")}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="py-5">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                    {String(notice.content ?? "")}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="rounded-2xl">
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
            <Megaphone className="size-7 text-muted-foreground" />
            <p className="font-medium">No notices yet</p>
            <p className="text-sm text-muted-foreground">
              Published announcements for your account will appear here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
