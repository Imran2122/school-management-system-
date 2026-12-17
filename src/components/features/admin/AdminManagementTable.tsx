"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Pencil, Plus, Search, Trash2, UsersRound, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export type AdminTableColumn = {
  key: string;
  label: string;
};

export type AdminTableRow = Record<string, string>;

export type AdminTableEditField = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
};

function getStatusStyle(status: string) {
  const normalizedStatus = status.toLowerCase();
  if (["leave", "draft", "scheduled", "pending", "late"].includes(normalizedStatus)) {
    return {
      badge: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
      dot: "bg-amber-500",
    };
  }
  if (["absent", "cancelled", "rejected"].includes(normalizedStatus)) {
    return {
      badge: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
      dot: "bg-rose-500",
    };
  }

  return {
    badge: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  };
}

type Props = {
  title: string;
  description: string;
  columns: AdminTableColumn[];
  rows: AdminTableRow[];
  createHref?: string;
  createLabel?: string;
  detailHrefPrefix?: string;
  deleteEndpoint?: string;
  editHrefPrefix?: string;
  updateEndpoint?: string;
  updateFields?: AdminTableEditField[];
  deleteEntityLabel?: string;
  deleteHelpText?: string;
};

export function AdminManagementTable({
  title,
  description,
  columns,
  rows,
  createHref,
  createLabel = "Add new",
  detailHrefPrefix,
  deleteEndpoint,
  editHrefPrefix,
  updateEndpoint,
  updateFields = [],
  deleteEntityLabel = "record",
  deleteHelpText = "This action cannot be undone.",
}: Props) {
  const [query, setQuery] = useState("");
  const [recordToDelete, setRecordToDelete] = useState<AdminTableRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState<AdminTableRow | null>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [savingEdit, setSavingEdit] = useState(false);
  const router = useRouter();
  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return rows;
    return rows.filter((row) =>
      Object.values(row).some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }, [query, rows]);

  async function deleteRecord() {
    if (!deleteEndpoint || !recordToDelete?.deleteId) return;

    setDeleting(true);
    try {
      const response = await fetch(
        `${deleteEndpoint}/${encodeURIComponent(recordToDelete.deleteId)}`,
        { method: "DELETE" },
      );
      const result = await response.json();
      if (!response.ok) {
        toast.error(result.error ?? `Unable to delete ${deleteEntityLabel}`);
        return;
      }

      toast.success(`${recordToDelete.name || recordToDelete.exam || deleteEntityLabel} deleted`);
      setRecordToDelete(null);
      router.refresh();
    } catch {
      toast.error(`Unable to delete ${deleteEntityLabel}`);
    } finally {
      setDeleting(false);
    }
  }

  function openEditModal(row: AdminTableRow) {
    setRecordToEdit(row);
    setEditValues(
      Object.fromEntries(updateFields.map((field) => [field.key, row[field.key] ?? ""])),
    );
  }

  async function updateRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!updateEndpoint || !recordToEdit?.deleteId) return;

    setSavingEdit(true);
    try {
      const response = await fetch(
        `${updateEndpoint}/${encodeURIComponent(recordToEdit.deleteId)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editValues),
        },
      );
      const result = await response.json();
      if (!response.ok) {
        toast.error(result.error ?? `Unable to update ${deleteEntityLabel}`);
        return;
      }

      toast.success(`${recordToEdit.name || deleteEntityLabel} updated`);
      setRecordToEdit(null);
      router.refresh();
    } catch {
      toast.error(`Unable to update ${deleteEntityLabel}`);
    } finally {
      setSavingEdit(false);
    }
  }

  const selectedRecordName =
    recordToDelete?.name || recordToDelete?.exam || recordToDelete?.title || deleteEntityLabel;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 rounded-2xl border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <UsersRound className="size-5" />
          </div>
          <div className="pt-0.5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              School management
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <div className="rounded-xl bg-muted/60 px-4 py-2 text-center">
            <p className="text-xl font-bold leading-6">{rows.length}</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Total
            </p>
          </div>
          {createHref && (
            <Link
              href={createHref}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow"
            >
              <Plus className="size-4" />
              {createLabel}
            </Link>
          )}
        </div>
      </div>

      <Card className="gap-0 overflow-hidden rounded-2xl shadow-sm">
        <CardHeader className="gap-4 border-b bg-muted/20 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle>{title} list</CardTitle>
            <p className="text-xs text-muted-foreground">
              {filteredRows.length === rows.length
                ? `${rows.length} records`
                : `Showing ${filteredRows.length} of ${rows.length} records`}
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
              className="h-10 rounded-xl bg-background pl-9 shadow-sm"
            />
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          {filteredRows.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-5 py-16 text-center text-muted-foreground">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                <Search className="size-5 opacity-60" />
              </div>
              <span className="font-medium text-foreground">No records found</span>
              <span className="text-xs">Try another search or add a new record.</span>
            </div>
          ) : (
            <>
              <div className="divide-y md:hidden">
                {filteredRows.map((row, rowIndex) => (
                  <article key={row.deleteId ?? row.id ?? rowIndex} className="space-y-4 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary ring-4 ring-primary/5">
                          {(row.name || row.exam || row.title)?.trim().charAt(0).toUpperCase() || "?"}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{row.name || row.exam || row.title || "Record"}</p>
                          {columns.some((column) => column.key === "id") && (
                            detailHrefPrefix ? (
                              <Link
                                href={`${detailHrefPrefix}/${encodeURIComponent(row.id)}`}
                                className="text-xs font-medium text-primary hover:underline"
                              >
                                {row.id}
                              </Link>
                            ) : (
                              <p className="text-xs text-muted-foreground">{row.id}</p>
                            )
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {row.status && (
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${getStatusStyle(row.status).badge}`}>
                            <span className={`size-1.5 rounded-full ${getStatusStyle(row.status).dot}`} />
                            {row.status}
                          </span>
                        )}
                        {updateEndpoint && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={`Edit ${row.name || row.title || deleteEntityLabel}`}
                            className="text-muted-foreground hover:bg-primary/10 hover:text-primary"
                            onClick={() => openEditModal(row)}
                          >
                            <Pencil className="size-4" />
                          </Button>
                        )}
                        {editHrefPrefix && (
                          <Link
                            href={`${editHrefPrefix}/${encodeURIComponent(row.deleteId)}/edit`}
                            aria-label={`Edit ${row.exam || row.name || deleteEntityLabel}`}
                            className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                          >
                            <Pencil className="size-4" />
                          </Link>
                        )}
                        {deleteEndpoint && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={`Delete ${row.exam || row.name || deleteEntityLabel}`}
                            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => setRecordToDelete(row)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-muted/30 p-3">
                      {columns
                        .filter((column) => !["id", "name", "exam", "title", "status"].includes(column.key))
                        .map((column) => (
                          <div key={column.key} className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                              {column.label}
                            </p>
                            <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs font-medium">
                              {column.key === "email" && <Mail className="size-3.5 shrink-0 text-muted-foreground" />}
                              <span className="truncate">{row[column.key] || "—"}</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </article>
                ))}
              </div>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[820px] border-collapse text-sm">
                  <thead className="bg-muted/30">
                    <tr className="text-left">
                      {columns.map((column) => (
                        <th key={column.key} className="whitespace-nowrap px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                          {column.label}
                        </th>
                      ))}
                      {(editHrefPrefix || updateEndpoint || deleteEndpoint) && (
                        <th className="px-5 py-3.5 text-right text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                          Actions
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.map((row, rowIndex) => (
                      <tr
                        key={row.deleteId ?? row.id ?? rowIndex}
                        className="border-t transition-colors hover:bg-muted/20"
                      >
                        {columns.map((column) => (
                          <td key={column.key} className="px-5 py-4">
                            {column.key === "name" ? (
                              <div className="flex items-center gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary ring-4 ring-primary/5">
                                  {row.name.trim().charAt(0).toUpperCase() || "?"}
                                </span>
                                <span className="font-semibold text-foreground">{row.name}</span>
                              </div>
                            ) : column.key === "status" ? (
                              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(row[column.key]).badge}`}>
                                <span className={`size-1.5 rounded-full ${getStatusStyle(row[column.key]).dot}`} />
                                {row[column.key]}
                              </span>
                            ) : detailHrefPrefix && column.key === "id" ? (
                              <Link
                                href={`${detailHrefPrefix}/${encodeURIComponent(row.id)}`}
                                className="font-medium text-primary hover:underline"
                              >
                                {row[column.key]}
                              </Link>
                            ) : (
                              <span className="text-muted-foreground">{row[column.key] || "—"}</span>
                            )}
                          </td>
                        ))}
                        {(editHrefPrefix || updateEndpoint || deleteEndpoint) && (
                          <td className="px-5 py-4 text-right">
                            <div className="flex justify-end gap-1">
                              {updateEndpoint && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  aria-label={`Edit ${row.name || row.title || deleteEntityLabel}`}
                                  title={`Edit ${deleteEntityLabel}`}
                                  className="text-muted-foreground hover:bg-primary/10 hover:text-primary"
                                  onClick={() => openEditModal(row)}
                                >
                                  <Pencil className="size-4" />
                                </Button>
                              )}
                              {editHrefPrefix && (
                                <Link
                                  href={`${editHrefPrefix}/${encodeURIComponent(row.deleteId)}/edit`}
                                  aria-label={`Edit ${row.exam || row.name || deleteEntityLabel}`}
                                  title={`Edit ${deleteEntityLabel}`}
                                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                                >
                                  <Pencil className="size-4" />
                                </Link>
                              )}
                              {deleteEndpoint && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  aria-label={`Delete ${row.exam || row.name || deleteEntityLabel}`}
                                  title={`Delete ${deleteEntityLabel}`}
                                  className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                  onClick={() => setRecordToDelete(row)}
                                >
                                  <Trash2 className="size-4" />
                                </Button>
                              )}
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </CardContent>
      </Card>
      {recordToEdit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !savingEdit) setRecordToEdit(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-student-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border bg-background shadow-2xl"
          >
            <div className="flex items-start justify-between border-b px-6 py-5">
              <div>
                <h2 id="edit-student-title" className="text-lg font-semibold">Update student</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Edit {recordToEdit.name || "student"} information.
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close update form"
                disabled={savingEdit}
                onClick={() => setRecordToEdit(null)}
              >
                <X className="size-4" />
              </Button>
            </div>
            <form onSubmit={updateRecord}>
              <div className="grid gap-5 p-6 sm:grid-cols-2">
                {updateFields.map((field) => (
                  <label key={field.key} htmlFor={`edit-${field.key}`} className="grid gap-2">
                    <span className="text-sm font-semibold">
                      {field.label}
                      {field.required && <span className="ml-1 text-destructive">*</span>}
                    </span>
                    <Input
                      id={`edit-${field.key}`}
                      name={field.key}
                      type={field.type ?? "text"}
                      required={field.required}
                      value={editValues[field.key] ?? ""}
                      className="h-11 rounded-xl bg-background px-3"
                      onChange={(event) =>
                        setEditValues((current) => ({
                          ...current,
                          [field.key]: event.target.value,
                        }))
                      }
                    />
                  </label>
                ))}
              </div>
              <div className="flex justify-end gap-3 border-t bg-muted/20 px-6 py-4">
                <Button
                  type="button"
                  variant="outline"
                  disabled={savingEdit}
                  onClick={() => setRecordToEdit(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={savingEdit}>
                  {savingEdit ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      {recordToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deleting) setRecordToDelete(null);
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-record-title"
            aria-describedby="delete-record-description"
            className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Trash2 className="size-5" />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close confirmation"
                disabled={deleting}
                onClick={() => setRecordToDelete(null)}
              >
                <X className="size-4" />
              </Button>
            </div>
            <h2 id="delete-record-title" className="text-lg font-semibold">
              Delete {deleteEntityLabel}?
            </h2>
            <p id="delete-record-description" className="mt-2 text-sm leading-6 text-muted-foreground">
              This will permanently delete{" "}
              <span className="font-medium text-foreground">{selectedRecordName}</span>.{" "}
              {deleteHelpText}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button type="button" variant="outline" disabled={deleting} onClick={() => setRecordToDelete(null)}>
                Cancel
              </Button>
              <Button type="button" variant="destructive" disabled={deleting} onClick={deleteRecord}>
                <Trash2 className="size-4" />
                {deleting ? "Deleting..." : `Delete ${deleteEntityLabel}`}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
