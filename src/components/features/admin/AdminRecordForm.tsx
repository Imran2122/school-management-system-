"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, ClipboardList, LoaderCircle, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

export type AdminFormField = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  options?: string[];
  multiline?: boolean;
};

type Props = {
  title: string;
  description: string;
  fields: AdminFormField[];
  cancelHref: string;
  submitEndpoint?: string;
  submitMethod?: "POST" | "PATCH";
  initialValues?: Record<string, string>;
  sectionLabel?: string;
  detailsTitle?: string;
  detailsDescription?: string;
  saveLabel?: string;
  successMessage?: string;
  errorMessage?: string;
  clearOnSuccess?: boolean;
};

export function AdminRecordForm({
  title,
  description,
  fields,
  cancelHref,
  submitEndpoint,
  submitMethod = "POST",
  initialValues,
  sectionLabel = "Student management",
  detailsTitle = "Student details",
  detailsDescription = "Enter the student’s personal information and login details.",
  saveLabel = "Save student",
  successMessage = "Student created successfully",
  errorMessage = "Unable to save student",
  clearOnSuccess = false,
}: Props) {
  const [values, setValues] = useState<Record<string, string>>(initialValues ?? {});
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fields.some((field) => !values[field.name]?.trim())) {
      toast.error("Please complete all fields");
      return;
    }
    if (!submitEndpoint) {
      toast.success(`${title} saved`);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(submitEndpoint, {
        method: submitMethod,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) {
        toast.error(result.error ?? errorMessage);
        return;
      }
      toast.success(successMessage);
      if (clearOnSuccess) {
        setValues({});
      } else {
        router.push(cancelHref);
      }
      router.refresh();
    } catch {
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href={cancelHref}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to list
      </Link>
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
          <ClipboardList className="size-5" />
        </div>
        <div className="pt-0.5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {sectionLabel}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <Card className="gap-0 overflow-hidden rounded-2xl shadow-sm">
        <CardHeader className="border-b bg-muted/20 px-5 py-5 sm:px-7">
          <CardTitle className="text-base">{detailsTitle}</CardTitle>
          <CardDescription>{detailsDescription}</CardDescription>
        </CardHeader>
        <form onSubmit={submit} aria-busy={submitting}>
          <CardContent className="grid gap-x-6 gap-y-5 p-5 sm:grid-cols-2 sm:p-7">
            {fields.map((field) => (
              <div key={field.name} className="grid gap-2">
                <Label htmlFor={field.name} className="text-sm font-semibold">
                  {field.label}
                  <span className="ml-1 text-destructive" aria-hidden="true">*</span>
                </Label>
                {field.multiline ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    placeholder={field.placeholder}
                    required
                    rows={6}
                    value={values[field.name] ?? ""}
                    className="w-full resize-y rounded-xl border border-input bg-background px-3 py-2.5 text-sm shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                    onChange={(event) =>
                      setValues((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  />
                ) : field.options ? (
                  <select
                    id={field.name}
                    name={field.name}
                    required
                    value={values[field.name] ?? ""}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm shadow-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                    onChange={(event) =>
                      setValues((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  >
                    <option value="" disabled>Select {field.label.toLowerCase()}</option>
                    {field.options.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    required
                    value={values[field.name] ?? ""}
                    className="h-11 rounded-xl bg-background px-3 shadow-sm"
                    onChange={(event) =>
                      setValues((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  />
                )}
              </div>
            ))}
          </CardContent>
          <CardFooter className="flex-col items-stretch justify-between gap-4 border-t px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <p className="text-xs text-muted-foreground">
              <span className="mr-1 text-destructive">*</span>
              All fields are required
            </p>
            <div className="flex justify-end gap-3">
            <Link
              href={cancelHref}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-accent"
            >
              Cancel
            </Link>
            <Button type="submit" size="lg" className="h-10 rounded-xl px-5" disabled={submitting}>
              {submitting ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
              {submitting ? "Saving..." : saveLabel}
            </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
