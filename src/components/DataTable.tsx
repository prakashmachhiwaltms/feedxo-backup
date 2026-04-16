import { EmptyState } from "./EmptyState";
import { LucideIcon, Table as TableIcon } from "lucide-react";

interface DataTableProps {
  columns: string[];
  emptyIcon?: LucideIcon;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable({
  columns,
  emptyIcon = TableIcon,
  emptyTitle = "No data found",
  emptyDescription = "No records found matching your criteria.",
}: DataTableProps) {
  return (
    <div className="table-container">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {columns.map((col) => (
                <th
                  key={col}
                  className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={columns.length}>
                <EmptyState
                  icon={emptyIcon}
                  title={emptyTitle}
                  description={emptyDescription}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
