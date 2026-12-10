"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export type AdminTableColumn = {
  key: string;
  label: string;
};

export type AdminTableRow = Record<string, string>;

type Props = {
  title: string;
  description: string;
  columns: AdminTableColumn[];
  rows: AdminTableRow[];
  createHref?: string;
  createLabel?: string;
  detailHrefPrefix?: string;
};

export function AdminManagementTable({
  title,
  description,
  columns,
  rows,
  createHref,
  createLabel = "Add new",
  detailHrefPrefix,
}: Props) {
  const [query, setQuery] = useState("");
  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return rows;
    return rows.filter((row) =>
      Object.values(row).some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }, [query, rows]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-1 text-muted-foreground">{description}</p>
        </div>
        {createHref && (
          <Link
            href={createHref}
            className="inline-flex h-8 items-center justify-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/80"
          >
            {createLabel}
          </Link>
        )}
      </div>

      <Card>
        <CardHeader className="gap-4">
          <CardTitle className="text-base">{title} list</CardTitle>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
              className="pl-9"
            />
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto px-0">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-y bg-muted/40 text-left">
                {columns.map((column) => (
                  <th key={column.key} className="px-5 py-3 font-medium text-muted-foreground">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, rowIndex) => (
                <tr key={row.id ?? rowIndex} className="border-b last:border-0">
                  {columns.map((column) => (
                    <td key={column.key} className="px-5 py-3">
                      {detailHrefPrefix && column.key === "id" ? (
                        <Link href={`${detailHrefPrefix}/${row.id}`} className="font-medium text-primary hover:underline">
                          {row[column.key]}
                        </Link>
                      ) : (
                        row[column.key]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="px-5 py-10 text-center text-muted-foreground">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
